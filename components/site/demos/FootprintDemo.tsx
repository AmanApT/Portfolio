"use client";

import { useState, type CSSProperties } from "react";

/** Three of the questions Reclaim Green asks, and a rough average for each, in tonnes of CO₂ a year. */
const ASKS = [
  // ₹8 a unit, 0.71 kg a unit from India's grid
  { key: "power", label: "Electricity bill", max: 8000, step: 250, start: 2000, tonnes: (v: number) => ((v / 8) * 0.71 * 12) / 1000, say: (v: number) => `₹${v.toLocaleString("en-IN")} a month` },
  { key: "car", label: "By car", max: 20000, step: 500, start: 4000, tonnes: (v: number) => (v * 0.17) / 1000, say: (v: number) => `${v.toLocaleString("en-IN")} km a year` },
  { key: "flights", label: "Short flights", max: 10, step: 1, start: 2, tonnes: (v: number) => v * 0.2, say: (v: number) => `${v} a year` },
];
/** What a grown tree takes in over a year. */
const TREE = 0.022;
const EACH = 5;
const MOST = Math.ceil(ASKS.reduce((sum, a) => sum + a.tonnes(a.max), 0) / TREE / EACH);

/** Reclaim Green in small: how a year is lived, and the forest it would take to make up for it. */
export default function FootprintDemo() {
  const [values, setValues] = useState(() => ASKS.map((a) => a.start));
  const tonnes = ASKS.reduce((sum, a, i) => sum + a.tonnes(values[i]), 0);
  const trees = Math.round(tonnes / TREE);
  const shown = Math.ceil(trees / EACH);

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white">
      <div className="flex items-end justify-between gap-4 px-4 pt-4">
        <p>
          <span className="block text-figure tabular-nums text-ink">{tonnes.toFixed(1)} tonnes</span>
          <span className="block text-caption text-ink-3">of CO₂ a year</span>
        </p>
        <p className="text-right">
          <span className="block text-figure tabular-nums text-good">{trees}</span>
          <span className="block text-caption text-ink-3">trees to take it in</span>
        </p>
      </div>
      <svg viewBox="0 0 400 100" role="img" aria-label={`A forest of ${trees} trees`} className="mt-2 block w-full">
        {Array.from({ length: MOST }, (_, i) => {
          // Three rows, the back one first, and each tree a little out of line.
          const row = i % 3;
          const x = 10 + ((i * 0.618034) % 1) * 380;
          const size = (0.72 + row * 0.16) * (0.85 + ((i * 7) % 10) / 33);
          const on = i < shown;
          return (
            <g key={i} transform={`translate(${x} ${72 + row * 12}) scale(${size})`}>
              <g
                className="origin-bottom transition-[transform,opacity] duration-300 motion-reduce:transition-none"
                style={{ transform: on ? "none" : "scaleY(0)", opacity: on ? 1 : 0, transformBox: "fill-box" }}
              >
                <rect x="-1.5" y="-10" width="3" height="10" fill="var(--ink-2)" />
                <path d="M0 -44 L11 -22 H6 L14 -8 H-14 L-6 -22 H-11 Z" fill="var(--good)" opacity={0.55 + row * 0.2} />
              </g>
            </g>
          );
        })}
      </svg>
      <div className="grid gap-3.5 border-t border-line px-4 py-4">
        {ASKS.map(({ key, label, max, step, say }, i) => (
          <label key={key} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 text-body">
            <span className="text-ink">{label}</span>
            <span className="tabular-nums text-ink-2">{say(values[i])}</span>
            <input
              type="range"
              min={0}
              max={max}
              step={step}
              value={values[i]}
              aria-valuetext={say(values[i])}
              onChange={(e) => setValues((now) => now.map((v, at) => (at === i ? +e.target.value : v)))}
              className="ds-range col-span-2"
              style={{ "--at": `${(values[i] / max) * 100}%` } as CSSProperties}
            />
          </label>
        ))}
      </div>
    </div>
  );
}
