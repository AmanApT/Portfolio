/** What a sort does, one visible change at a time: each step is the row as it stands, and how many comparisons it took. */
export interface SortStep {
  row: number[];
  /** The places it has just touched. */
  at: number[];
  compared: number;
}
export type SortName = "quick" | "merge" | "bubble";

export function sortSteps(name: SortName, start: readonly number[]): SortStep[] {
  const row = [...start];
  const steps: SortStep[] = [];
  let compared = 0;
  const less = (a: number, b: number) => {
    compared += 1;
    return a < b;
  };
  const show = (...at: number[]) => steps.push({ row: [...row], at, compared });
  const swap = (i: number, j: number) => {
    if (i === j) return;
    [row[i], row[j]] = [row[j], row[i]];
    show(i, j);
  };

  const quick = (from: number, to: number) => {
    if (from >= to) return;
    swap(Math.floor((from + to) / 2), to);
    let edge = from;
    for (let i = from; i < to; i++) if (less(row[i], row[to])) swap(i, edge++);
    swap(edge, to);
    quick(from, edge - 1);
    quick(edge + 1, to);
  };
  const merge = (from: number, to: number) => {
    if (from >= to) return;
    const middle = Math.floor((from + to) / 2);
    merge(from, middle);
    merge(middle + 1, to);
    const left = row.slice(from, middle + 1);
    const right = row.slice(middle + 1, to + 1);
    for (let i = from; i <= to; i++) {
      // Two bars can't share a place while it runs, so the rest is laid out behind.
      const takeRight = right.length > 0 && (left.length === 0 || less(right[0], left[0]));
      row[i] = (takeRight ? right : left).shift()!;
      [...left, ...right].forEach((v, n) => (row[i + 1 + n] = v));
      show(i);
    }
  };
  const bubble = () => {
    for (let end = row.length - 1; end > 0; end--) {
      let moved = false;
      for (let i = 0; i < end; i++) {
        if (!less(row[i + 1], row[i])) continue;
        swap(i, i + 1);
        moved = true;
      }
      if (!moved) return;
    }
  };

  if (name === "quick") quick(0, row.length - 1);
  else if (name === "merge") merge(0, row.length - 1);
  else bubble();
  steps.push({ row: [...row], at: [], compared });
  return steps;
}
