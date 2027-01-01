"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { StatusPill } from "@/components/ds/Status";
import { Button } from "@/components/ui/button";
import { BURST, createQueue, look, sendBurst, startWorker, step, stopWorker, type Move, type Queue } from "@/lib/jobQueue";
import { cn } from "@/lib/utils";

type Point = { x: number; y: number };
type Line = { a: Point; b: Point; across: boolean };
type Dot = { move: Move; age: number };
const TRIP = 0.45;
/** More ticks than any lane has room for: the number beside them has the rest. */
const TICKS = 24;

const CARD = "relative z-10 min-w-0 rounded-lg border border-line bg-white";

/** From the edge of one box to the facing edge of the next: across on a wide screen, down on a phone. */
function between(box: DOMRect, from: Element | null, to: Element | null): Line | null {
  if (!from || !to) return null;
  const f = from.getBoundingClientRect();
  const t = to.getBoundingClientRect();
  const across = t.left >= f.right;
  return across
    ? { across, a: { x: f.right - box.left, y: f.top + f.height / 2 - box.top }, b: { x: t.left - box.left, y: t.top + t.height / 2 - box.top } }
    : { across, a: { x: f.left + f.width / 2 - box.left, y: f.bottom - box.top }, b: { x: t.left + t.width / 2 - box.left, y: t.top - box.top } };
}

const bend = ({ a, b, across }: Line): [Point, Point] => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  return across ? [{ x: mx, y: a.y }, { x: mx, y: b.y }] : [{ x: a.x, y: my }, { x: b.x, y: my }];
};

function along(line: Line, t: number): Point {
  const [c, d] = bend(line);
  const u = 1 - t;
  const at = (k: "x" | "y") => u * u * u * line.a[k] + 3 * u * u * t * c[k] + 3 * u * t * t * d[k] + t * t * t * line.b[k];
  return { x: at("x"), y: at("y") };
}

/**
 * A job queue to break: an API, Kafka, three workers and Redis, played by the
 * rules in lib/jobQueue.ts. The boxes are HTML; the lines between them, and the
 * jobs on their way, are drawn on a canvas behind. It rests while it is out of
 * sight, and starts paused for someone who has asked for less movement.
 */
export default function QueueDemo() {
  const [queue] = useState<Queue>(createQueue);
  const [seen, setSeen] = useState(() => look(queue));
  const [running, setRunning] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const dots = useRef<Dot[]>([]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setRunning(false);
  }, []);

  useEffect(() => {
    const box = stage.current;
    const ctx = canvas.current?.getContext("2d");
    if (!box || !canvas.current || !ctx) return;
    const surface = canvas.current;
    const css = getComputedStyle(document.documentElement);
    const colour = (name: string) => css.getPropertyValue(name).trim();
    const INK = { line: colour("--line-strong"), job: colour("--brand-500"), done: colour("--good"), broken: colour("--bad") };
    const part = (name: string) => box.querySelector(`[data-node="${name}"]`);

    const draw = () => {
      const size = box.getBoundingClientRect();
      const scale = devicePixelRatio || 1;
      const [w, h] = [Math.round(size.width * scale), Math.round(size.height * scale)];
      if (surface.width !== w || surface.height !== h) {
        surface.width = w;
        surface.height = h;
      }
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, size.width, size.height);

      const api = part("api");
      const redis = part("redis");
      const lanes = queue.partitions.map((_, i) => part(`p${i}`));
      const workers = queue.workers.map((_, i) => part(`w${i}`));
      const toLane = lanes.map((lane) => between(size, api, lane));
      const toWorker = queue.partitions.map((p, i) => (p.owner === null ? null : between(size, lanes[i], workers[p.owner])));
      const toRedis = workers.map((worker) => between(size, worker, redis));

      const stroke = (line: Line | null, broken = false) => {
        if (!line) return;
        const [c, d] = bend(line);
        ctx.beginPath();
        ctx.moveTo(line.a.x, line.a.y);
        ctx.bezierCurveTo(c.x, c.y, d.x, d.y, line.b.x, line.b.y);
        ctx.setLineDash(broken ? [3, 4] : []);
        ctx.strokeStyle = broken ? INK.broken : INK.line;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      };
      toLane.forEach((line) => stroke(line));
      toWorker.forEach((line, i) => stroke(line, !queue.workers[queue.partitions[i].owner!]?.alive));
      toRedis.forEach((line, i) => queue.workers[i].alive && stroke(line));

      for (const { move, age } of dots.current) {
        const line =
          move.kind === "sent" ? toLane[move.partition] : move.kind === "taken" ? between(size, lanes[move.partition], workers[move.worker]) : toRedis[move.worker];
        if (!line) continue;
        const at = along(line, Math.min(1, age / TRIP));
        ctx.beginPath();
        ctx.arc(at.x, at.y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = move.kind === "finished" ? INK.done : INK.job;
        ctx.fill();
      }
    };

    let frame = 0;
    let last = 0;
    let shown = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      dots.current.forEach((d) => (d.age += dt));
      dots.current = dots.current.filter((d) => d.age < TRIP);
      dots.current.push(...step(queue, dt).map((move) => ({ move, age: 0 })));
      draw();
      if (now - shown > 90) {
        shown = now;
        setSeen(look(queue));
      }
      frame = requestAnimationFrame(tick);
    };
    const rest = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };

    const sight = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && running && !frame) frame = requestAnimationFrame(tick);
      if (!entry.isIntersecting) rest();
    });
    sight.observe(box);
    const size = new ResizeObserver(draw);
    size.observe(box);
    return () => {
      rest();
      sight.disconnect();
      size.disconnect();
    };
  }, [queue, running]);

  /** What a button did shows at once, and sets a paused queue going again. */
  const act = (change: () => void) => {
    change();
    setSeen(look(queue));
    setRunning(true);
  };

  const figures = [
    { label: "Waiting", value: seen.waiting },
    { label: "Finished", value: seen.finished },
    { label: "Delivered again", value: seen.again },
    { label: "Done twice", value: seen.twice },
    { label: "Lost", value: seen.lost },
  ];

  return (
    <div>
      <div className="flex items-start justify-between gap-4 px-1">
        <div>
          <h2 className="text-section text-ink">Break this job queue</h2>
          <p className="text-body text-ink-2">Stop a worker while it’s busy. The others pick up its jobs, and none gets lost.</p>
        </div>
        <Button
          variant="outline"
          size="icon"
          className="shrink-0"
          aria-label={running ? "Pause the queue" : "Run the queue"}
          onClick={() => setRunning(!running)}
        >
          {running ? <Pause strokeWidth={1.75} /> : <Play strokeWidth={1.75} />}
        </Button>
      </div>

      <div ref={stage} className="relative mt-4 grid items-center gap-7 lg:grid-cols-[9.5rem_minmax(0,1.1fr)_minmax(0,1fr)_8.5rem] lg:gap-14">
        <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />

        <div data-node="api" className={cn(CARD, "flex items-center justify-between gap-3 px-4 py-3 lg:block lg:py-4")}>
          <div>
            <p className="text-section text-ink">API</p>
            <p className="text-caption text-ink-3">{seen.held ? "Holding new jobs" : "NestJS"}</p>
          </div>
          <Button variant="outline" size="sm" className="lg:mt-3.5 lg:w-full" onClick={() => act(() => sendBurst(queue))}>
            Send {BURST} jobs
          </Button>
        </div>

        <div className={cn(CARD, "overflow-hidden")}>
          <div className="flex items-baseline justify-between gap-3 border-b border-line bg-soft px-4 py-2.5">
            <p className="text-section text-ink">Kafka</p>
            <p className="text-caption text-ink-3">Waiting, by partition</p>
          </div>
          <ul className="grid grid-cols-6 lg:grid-cols-1">
            {seen.partitions.map(({ waiting, orphan }, i) => (
              <li
                key={i}
                data-node={`p${i}`}
                className="flex flex-col items-center gap-1.5 border-l border-line px-1 py-2.5 first:border-l-0 lg:h-9 lg:flex-row lg:gap-3 lg:border-l-0 lg:border-t lg:px-4 lg:py-0 lg:first:border-t-0"
              >
                <span className="text-caption tabular-nums text-ink-3">P{i}</span>
                {/* The next to go is nearest the workers: at the right, or at the foot on a phone. */}
                <span
                  aria-hidden="true"
                  className="flex h-16 w-full flex-col-reverse items-center gap-[3px] overflow-hidden lg:h-3.5 lg:w-auto lg:flex-1 lg:flex-row-reverse"
                >
                  {Array.from({ length: Math.min(waiting, TICKS) }, (_, n) => (
                    <span
                      key={n}
                      className={cn("h-[5px] w-5 shrink-0 rounded-[2px] lg:h-3.5 lg:w-[7px]", orphan ? "bg-bad/50" : n === 0 ? "bg-brand-500" : "bg-brand-200")}
                    />
                  ))}
                </span>
                <span className="w-5 text-center text-caption tabular-nums text-ink lg:text-right">{waiting}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="grid grid-cols-3 gap-2 lg:grid-cols-1 lg:gap-2.5" aria-label="Workers">
          {seen.workers.map(({ alive, owns }, i) => (
            <li
              key={i}
              data-node={`w${i}`}
              className={cn(CARD, "flex flex-col items-center gap-2 px-2 py-3 text-center lg:flex-row lg:gap-3 lg:px-4 lg:text-left", !alive && "border-dashed border-line-strong bg-soft")}
            >
              <div className="min-w-0 lg:flex-1">
                <p className="whitespace-nowrap text-body font-medium text-ink">Worker {i + 1}</p>
                <p className="whitespace-nowrap text-caption tabular-nums text-ink-3">{!alive ? "Silent" : owns.length ? owns.map((p) => `P${p}`).join(" ") : "Joining"}</p>
              </div>
              <StatusPill tone={alive ? "good" : "bad"}>{alive ? "Up" : "Down"}</StatusPill>
              <Button
                variant="outline"
                size="sm"
                className="w-full lg:w-[4.25rem]"
                aria-label={`${alive ? "Stop" : "Start"} worker ${i + 1}`}
                onClick={() => act(() => (alive ? stopWorker(queue, i) : startWorker(queue, i)))}
              >
                {alive ? "Stop" : "Start"}
              </Button>
            </li>
          ))}
        </ul>

        <div data-node="redis" className={cn(CARD, "flex items-baseline justify-between gap-3 px-4 py-3 lg:block lg:py-4")}>
          <p className="text-section text-ink">Redis</p>
          <p className="text-caption text-ink-3">One key for each finished job</p>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-line bg-white px-4 py-3.5">
        <p role="status" className="min-h-10 text-body text-ink sm:min-h-5">
          {seen.note}
        </p>
        <dl className="mt-3 grid grid-cols-3 gap-x-4 gap-y-3 border-t border-line pt-3 sm:grid-cols-5">
          {figures.map(({ label, value }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="text-caption text-ink-3">{label}</dt>
              <dd className="text-title tabular-nums text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-3 px-1 text-caption text-ink-3">A simulation in your browser, by Kafka’s own rules: a job stays in its partition until a worker commits it.</p>
    </div>
  );
}
