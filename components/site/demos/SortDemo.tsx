"use client";

import { useEffect, useRef, useState } from "react";
import { Chip } from "@/components/ds/Tabs";
import { sortSteps, type SortName, type SortStep } from "@/lib/sorts";

const SORTS: { key: SortName; label: string }[] = [
  { key: "quick", label: "Quicksort" },
  { key: "merge", label: "Merge sort" },
  { key: "bubble", label: "Bubble sort" },
];
/** Forty of them, so the top 5% is two. */
const CLASS = Array.from({ length: 40 }, (_, i) => i + 1);
const TOP = 38;
const STEP_MS = 14;

const shuffled = () => {
  const row = [...CLASS];
  for (let i = row.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [row[i], row[j]] = [row[j], row[i]];
  }
  return row;
};

/** The top 5% of a class, found by sorting it: three ways, at the same speed for each step. */
export default function SortDemo() {
  const [shown, setShown] = useState<SortStep>({ row: CLASS, at: [], compared: 0 });
  const [sort, setSort] = useState<SortName | null>(null);
  const [done, setDone] = useState(true);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const run = (name: SortName) => {
    cancelAnimationFrame(frame.current);
    const steps = sortSteps(name, shuffled());
    setSort(name);
    const last = steps.length - 1;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(steps[last]);
      return setDone(true);
    }
    setDone(false);
    let begun = 0;
    const tick = (now: number) => {
      begun ||= now;
      const at = Math.min(last, Math.floor((now - begun) / STEP_MS));
      setShown(steps[at]);
      if (at === last) return setDone(true);
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  const name = SORTS.find((s) => s.key === sort)?.label;
  return (
    <div>
      <div role="img" aria-label="Forty bars in order of height, the two tallest in orange" className="flex h-36 items-end gap-[3px] sm:gap-1">
        {shown.row.map((v, i) => (
          <span
            key={i}
            className={`flex-1 rounded-t-[3px] ${v > TOP ? "bg-brand-500" : shown.at.includes(i) ? "bg-ink" : "bg-line-strong"}`}
            style={{ height: `${12 + v * 2.2}%` }}
          />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
        {SORTS.map(({ key, label }) => (
          <Chip key={key} onClick={() => run(key)} className={sort === key ? "border-transparent bg-brand-50 text-brand-600 hover:bg-brand-50 hover:text-brand-600" : undefined}>
            {label}
          </Chip>
        ))}
        <p className="text-caption tabular-nums text-ink-3 sm:ml-auto">{name ? `${shown.compared} comparisons` : "Shuffle and sort the class"}</p>
        <span role="status" className="sr-only">
          {name && done ? `${name} finished after ${shown.compared} comparisons` : ""}
        </span>
      </div>
    </div>
  );
}
