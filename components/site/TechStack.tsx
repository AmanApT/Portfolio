"use client";

import { useEffect, useRef, useState } from "react";
import { STACK } from "@/data/site";
import { cn } from "@/lib/utils";

// The slabs are drawn at the usual two-to-one slant: half as deep as they are wide.
const HALF_W = 236;
const HALF_D = HALF_W / 2;
const THICK = 18;
const STEP = 27;
/** How far the slabs over the open one rise: enough to see all of its face. */
const LIFT = HALF_D * 2 + 2;
const W = 520;
const CX = W / 2;
const TOP = HALF_D + 14;
const H = TOP + STEP * (STACK.length - 1) + LIFT + HALF_D + THICK + 14;

const FACE = `M0 ${-HALF_D} L${HALF_W} 0 L0 ${HALF_D} L${-HALF_W} 0 Z`;
const LEFT = `M${-HALF_W} 0 L0 ${HALF_D} V${HALF_D + THICK} L${-HALF_W} ${THICK} Z`;
const RIGHT = `M${HALF_W} 0 L0 ${HALF_D} V${HALF_D + THICK} L${HALF_W} ${THICK} Z`;

/** A tech stack as a stack: open it at a layer, and that layer's tools are written on its slab. */
export default function TechStack() {
  const [open, setOpen] = useState(STACK.findIndex((l) => l.key === "queues"));
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const layer = STACK[open];

  // A tool's name in the page's first screen links to its layer: #stack-queues.
  useEffect(() => {
    const follow = () => {
      const at = STACK.findIndex((l) => location.hash === `#stack-${l.key}`);
      if (at >= 0) setOpen(at);
    };
    follow();
    addEventListener("hashchange", follow);
    return () => removeEventListener("hashchange", follow);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const by = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!by) return;
    e.preventDefault();
    const next = (i + by + STACK.length) % STACK.length;
    setOpen(next);
    tabs.current[next]?.focus();
  };

  // The stack stands in the middle whichever way it is open; with its top slab chosen there is nothing to lift.
  const centre = open === 0 ? -LIFT / 2 : 0;

  return (
    <div className="grid items-center gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="mx-auto block w-full max-w-[34rem] select-none">
        <g className="transition-transform duration-500 ease-house motion-reduce:transition-none" style={{ transform: `translateY(${centre}px)` }}>
          {STACK.map((_, n) => STACK.length - 1 - n).map((i) => {
            const on = i === open;
            const y = TOP + i * STEP + (i >= open ? LIFT : 0);
            return (
              <g
                key={STACK[i].key}
                data-slab={STACK[i].key}
                onClick={() => setOpen(i)}
                className="group cursor-pointer transition-transform duration-500 ease-house motion-reduce:transition-none"
                style={{ transform: `translate(${CX}px, ${y}px)` }}
              >
                <path d={LEFT} className={cn("transition-colors duration-300", on ? "fill-brand-600" : "fill-line group-hover:fill-brand-200")} />
                <path d={RIGHT} className={cn("transition-colors duration-300", on ? "fill-brand-700" : "fill-line-strong group-hover:fill-brand-300")} />
                <path d={FACE} className={cn("stroke-line-strong transition-colors duration-300", on ? "fill-brand-500 stroke-brand-500" : "fill-white group-hover:fill-brand-50")} />
                {/* Written along the slab, in its own slant: two to a row. */}
                <g
                  transform="matrix(1 0.5 -1 0.5 0 0)"
                  className={cn("fill-ink font-semibold transition-opacity motion-reduce:transition-none", on ? "opacity-100 delay-200 duration-300" : "opacity-0 duration-100")}
                >
                  {STACK[i].tools.slice(0, 8).map((tool, t, all) => {
                    const rows = Math.ceil(all.length / 2);
                    // Fewer names, larger letters.
                    const size = rows < 3 ? 20 : rows < 4 ? 18 : 15;
                    return (
                      <text key={tool} fontSize={size} x={-HALF_D + 16 + (t % 2) * (HALF_D - 2)} y={(Math.floor(t / 2) - (rows - 1) / 2) * (rows < 4 ? 62 : 46) + size / 3}>
                        {tool}
                      </text>
                    );
                  })}
                </g>
              </g>
            );
          })}
        </g>
      </svg>

      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-[auto_minmax(0,1fr)]">
        <div role="tablist" aria-label="Layers of the stack" aria-orientation="vertical" className="flex flex-wrap content-start gap-1 sm:w-[10.25rem] sm:flex-col">
          {STACK.map(({ key, name }, i) => (
            <button
              key={key}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`layer-${key}`}
              aria-selected={i === open}
              aria-controls="layer-tools"
              tabIndex={i === open ? 0 : -1}
              data-chosen={i === open ? "" : undefined}
              onClick={() => setOpen(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "flex h-10 items-center gap-2 whitespace-nowrap rounded-lg px-3.5 text-left text-body font-medium transition-colors",
                i === open ? "bg-ink text-white before:h-[7px] before:w-[7px] before:rounded-full before:bg-brand-300 before:content-['']" : "text-ink-2 hover:bg-soft-2 hover:text-ink"
              )}
            >
              {name}
            </button>
          ))}
        </div>

        {/* Tall enough for the longest layer, so nothing under it moves. */}
        <div id="layer-tools" role="tabpanel" aria-labelledby={`layer-${layer.key}`} className="sm:min-h-[19rem]">
          <div key={layer.key} className="tab-in">
            <p className="text-lead text-ink">{layer.does}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {layer.tools.map((tool) => (
                <li key={tool} className="rounded-full border border-line-strong bg-white px-3 py-1.5 text-body font-medium text-ink">
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
