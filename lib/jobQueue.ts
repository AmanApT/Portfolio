// The job queue in the home page's first screen (components/site/QueueDemo.tsx),
// played by the rules a real one follows:
//  - Kafka keeps a job until its worker commits it, so a worker that stops
//    half way leaves the job there, and the next owner gets it again.
//  - A partition has one owner. When a worker goes quiet, the group waits out
//    its heartbeat, then shares its partitions among the others.
//  - A finished job leaves a key in Redis, so one delivered again after it was
//    finished is skipped, not done twice.
// Nothing here is random: the server and the browser draw the same first frame.

export const PARTITIONS = 6;
export const WORKERS = 3;
export const BURST = 40;
const PER_SECOND = 3;
/** With this many waiting, the API holds new jobs back. */
const ROOM = 96;
const TRAVEL = 0.45;
const COMMIT = 0.12;
const HEARTBEAT = 1.6;
const JOINING = 0.7;

interface Job {
  id: number;
  tries: number;
}
interface Worker {
  alive: boolean;
  /** What it is on: the job stays at the head of its partition until the commit is over. */
  on: { partition: number; job: Job; phase: "work" | "commit"; left: number } | null;
  turn: number;
}
export type Move =
  | { kind: "sent"; partition: number }
  | { kind: "taken"; partition: number; worker: number }
  | { kind: "finished"; worker: number; skipped: boolean };

export interface Queue {
  partitions: { jobs: Job[]; owner: number | null }[];
  workers: Worker[];
  travelling: { job: Job; partition: number; left: number }[];
  /** Redis: the key of every finished job. */
  finished: Set<number>;
  sent: number;
  again: number;
  skipped: number;
  twice: number;
  due: number;
  burst: number;
  sharingIn: number | null;
  note: string;
}

const count = (q: Queue) => q.partitions.reduce((n, p) => n + p.jobs.length, 0);
const partitionOf = (id: number) => ((id * 2654435761) >>> 8) % PARTITIONS;
/** About two jobs a second each: two workers keep up with the API, one falls behind. */
const workTime = (id: number) => 0.28 + ((id * 37) % 15) / 100;
const list = (names: (string | number)[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`);

export function createQueue(): Queue {
  const q: Queue = {
    partitions: Array.from({ length: PARTITIONS }, (_, i) => ({ jobs: [], owner: Math.floor((i * WORKERS) / PARTITIONS) })),
    workers: Array.from({ length: WORKERS }, () => ({ alive: true, on: null, turn: 0 })),
    travelling: [],
    finished: new Set(),
    sent: 0,
    again: 0,
    skipped: 0,
    twice: 0,
    due: 0,
    burst: 14,
    sharingIn: null,
    note: "All three workers are up. Stop one and see what happens.",
  };
  for (let i = 0; i < 40; i++) step(q, 0.05);
  return q;
}

export function sendBurst(q: Queue) {
  q.burst += BURST;
  q.note = `${BURST} more jobs are on their way.`;
}

export function stopWorker(q: Queue, w: number) {
  const worker = q.workers[w];
  if (!worker.alive) return;
  const half = worker.on?.phase === "work";
  worker.alive = false;
  worker.on = null;
  q.sharingIn = HEARTBEAT;
  q.note = half ? `Worker ${w + 1} stopped half way through a job. Kafka still has it.` : `Worker ${w + 1} stopped. Kafka is waiting for its heartbeat.`;
}

export function startWorker(q: Queue, w: number) {
  if (q.workers[w].alive) return;
  q.workers[w].alive = true;
  q.sharingIn = JOINING;
  q.note = `Worker ${w + 1} is back and joining the group.`;
}

/** Shares the partitions out again, moving as few as it can. */
function share(q: Queue) {
  const before = q.partitions.map((p) => p.owner);
  const alive = q.workers.flatMap((w, i) => (w.alive ? [i] : []));
  if (alive.length === 0) {
    q.partitions.forEach((p) => (p.owner = null));
    q.note = "No worker is left. The jobs wait in Kafka until one starts.";
    return;
  }
  const owned = (w: number) => q.partitions.flatMap((p, i) => (p.owner === w ? [i] : []));
  const byLoad = () => [...alive].sort((a, b) => owned(a).length - owned(b).length);
  q.partitions.forEach((p) => {
    if (p.owner === null || !q.workers[p.owner].alive) p.owner = null;
  });
  q.partitions.forEach((p) => {
    if (p.owner === null) p.owner = byLoad()[0];
  });
  for (;;) {
    const order = byLoad();
    const least = order[0];
    const most = order[order.length - 1];
    if (owned(most).length - owned(least).length < 2) break;
    // Never the one it is working on: that job is still its own.
    const moving = owned(most).filter((i) => q.workers[most].on?.partition !== i).pop();
    if (moving === undefined) break;
    q.partitions[moving].owner = least;
  }
  const moved = q.partitions.flatMap((p, i) => (p.owner !== before[i] ? [i] : []));
  if (moved.length === 0) return;
  const to = [...new Set(moved.map((i) => q.partitions[i].owner! + 1))].sort();
  q.note = `Partition${moved.length > 1 ? "s" : ""} ${list(moved)} moved to worker${to.length > 1 ? "s" : ""} ${list(to)}.`;
}

/** Moves everything on by `dt` seconds, and says what set off, for the picture. */
export function step(q: Queue, dt: number): Move[] {
  const moves: Move[] = [];

  // The API sends, unless there is no room.
  q.due += dt * (q.burst > 0 ? 30 : PER_SECOND);
  while (q.due >= 1) {
    q.due -= 1;
    if (isHeld(q)) continue;
    if (q.burst > 0) q.burst -= 1;
    const job = { id: ++q.sent, tries: 0 };
    const partition = partitionOf(job.id);
    q.travelling.push({ job, partition, left: TRAVEL });
    moves.push({ kind: "sent", partition });
  }
  q.travelling.forEach((t) => (t.left -= dt));
  q.travelling.filter((t) => t.left <= 0).forEach((t) => q.partitions[t.partition].jobs.push(t.job));
  q.travelling = q.travelling.filter((t) => t.left > 0);

  if (q.sharingIn !== null) {
    q.sharingIn -= dt;
    if (q.sharingIn <= 0) {
      q.sharingIn = null;
      share(q);
    }
  }

  q.workers.forEach((worker, w) => {
    if (!worker.alive) return;
    if (worker.on) {
      worker.on.left -= dt;
      if (worker.on.left > 0) return;
      const { phase, job, partition } = worker.on;
      if (phase === "work") {
        if (q.finished.has(job.id)) q.twice += 1;
        q.finished.add(job.id);
        worker.on = { partition, job, phase: "commit", left: COMMIT };
        moves.push({ kind: "finished", worker: w, skipped: false });
        return;
      }
      q.partitions[partition].jobs.shift();
      worker.on = null;
    }
    // The next of its partitions with something in it, each in turn.
    for (let i = 1; i <= PARTITIONS; i++) {
      const at = (worker.turn + i) % PARTITIONS;
      const { owner, jobs } = q.partitions[at];
      if (owner !== w || jobs.length === 0) continue;
      const job = jobs[0];
      worker.turn = at;
      job.tries += 1;
      if (job.tries > 1) q.again += 1;
      moves.push({ kind: "taken", partition: at, worker: w });
      if (q.finished.has(job.id)) {
        q.skipped += 1;
        worker.on = { partition: at, job, phase: "commit", left: COMMIT };
        q.note = `Job ${job.id} came again, but Redis says it's done. Skipped.`;
        moves.push({ kind: "finished", worker: w, skipped: true });
      } else {
        worker.on = { partition: at, job, phase: "work", left: workTime(job.id) };
      }
      break;
    }
  });
  return moves;
}

export const isHeld = (q: Queue) => count(q) + q.travelling.length >= ROOM;

/** What the page shows of it. `lost` is worked out, not assumed: sent, and now neither finished nor anywhere. */
export function look(q: Queue) {
  const unfinished = q.partitions.reduce((n, p) => n + p.jobs.filter((j) => !q.finished.has(j.id)).length, 0);
  return {
    partitions: q.partitions.map((p) => ({ waiting: p.jobs.length, owner: p.owner, orphan: p.owner === null || !q.workers[p.owner].alive })),
    workers: q.workers.map((w, i) => ({ alive: w.alive, busy: w.on !== null, owns: q.partitions.flatMap((p, at) => (p.owner === i ? [at] : [])) })),
    held: isHeld(q),
    sharing: q.sharingIn !== null,
    waiting: count(q),
    finished: q.finished.size,
    again: q.again,
    twice: q.twice,
    lost: q.sent - q.finished.size - q.travelling.length - unfinished,
    note: q.note,
  };
}
