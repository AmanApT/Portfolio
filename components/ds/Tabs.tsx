"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SegmentOption<K extends string = string> {
  key: K;
  label: React.ReactNode;
  /** What it holds; null or undefined when not known: never a 0 for "not known". */
  count?: number | string | null;
  /** "alert": a count other than 0 shows in red, for a tab that holds what needs chasing (Overdue). */
  tone?: "alert";
  /** A small mark beside the label that isn't a count ("1 overdue"). */
  badge?: React.ReactNode;
}

/** Where an arrow key goes from the `i`th of `n` choices in a row, round and round; null for any other key. */
function arrowTo(key: string, i: number, n: number): number | null {
  const step = key === "ArrowRight" || key === "ArrowDown" ? 1 : key === "ArrowLeft" || key === "ArrowUp" ? -1 : 0;
  return step ? (i + step + n) % n : null;
}

/**
 * One of a few: a page's tabs, a list's status filter, daily or weekly. The
 * chosen one is black with a dot in the accent, so the accent itself is left
 * for the page's main button. Scrolls sideways rather than wrapping when the
 * screen is narrower than its choices.
 *
 * `as` says what it is to a screen reader: "tabs" switches what is shown under
 * it, "filter" (the default) narrows a list, "radio" is an answer in a form.
 * Arrow keys move through tabs and answers, choosing as they go.
 */
export function Segmented<K extends string>({
  options,
  value,
  onChange,
  label,
  as = "filter",
  size = "default",
  className,
}: {
  options: readonly SegmentOption<K>[];
  value: K;
  onChange: (key: K) => void;
  /** What is being chosen, for a screen reader. */
  label?: string;
  as?: "tabs" | "filter" | "radio";
  size?: "default" | "sm";
  className?: string;
}) {
  const small = size === "sm";
  // Narrower than its choices, it scrolls: bring the chosen one into sight (the page isn't scrolled with it).
  // Again when a count or a mark arrives and pushes the row along.
  const box = React.useRef<HTMLDivElement>(null);
  const marks = options.map((o) => `${o.count ?? ""}${o.badge ? "+" : ""}`).join();
  React.useEffect(() => {
    const el = box.current;
    const chosen = el?.querySelector<HTMLElement>("[data-chosen]");
    if (!el || !chosen || el.scrollWidth <= el.clientWidth) return;
    el.scrollLeft = chosen.offsetLeft - el.offsetLeft - (el.clientWidth - chosen.offsetWidth) / 2;
  }, [value, marks]);
  return (
    <div
      ref={box}
      data-segmented=""
      role={as === "tabs" ? "tablist" : as === "radio" ? "radiogroup" : "group"}
      aria-label={label}
      className={cn(
        "no-scrollbar inline-flex w-fit max-w-full overflow-x-auto bg-soft-2",
        small ? "rounded-md p-[3px]" : "rounded-lg p-1",
        className
      )}
    >
      {options.map((o, i) => {
        const active = o.key === value;
        const alert = o.tone === "alert" && o.count !== 0 && o.count !== "0";
        const said =
          as === "tabs" ? { role: "tab", "aria-selected": active } : as === "radio" ? { role: "radio", "aria-checked": active } : { "aria-pressed": active };
        return (
          <button
            key={o.key}
            type="button"
            {...said}
            data-chosen={active ? "" : undefined}
            onClick={() => onChange(o.key)}
            onKeyDown={(e) => {
              const next = as === "filter" ? null : arrowTo(e.key, i, options.length);
              if (next === null) return;
              e.preventDefault();
              onChange(options[next].key);
              (box.current?.children[next] as HTMLElement | undefined)?.focus();
            }}
            className={cn(
              "inline-flex shrink-0 items-center whitespace-nowrap font-medium transition-colors duration-150",
              small ? "h-[1.625rem] gap-1.5 rounded-[7px] px-2.5 text-caption" : "h-[calc(var(--h-10)-0.5rem)] gap-[7px] rounded-md px-3.5 text-body",
              active
                ? "bg-ink text-white before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-brand-300 before:content-['']"
                : "text-ink-2 hover:text-ink"
            )}
          >
            {o.label}
            {o.count !== null && o.count !== undefined && (
              <span className={cn("text-label tabular-nums", active ? "text-white/70" : alert ? "font-medium text-bad" : "text-ink-3")}>
                {o.count}
              </span>
            )}
            {o.badge}
          </button>
        );
      })}
    </div>
  );
}

/** One chip: `pressed` makes it a toggle; left out, it is a suggestion to press. */
export function Chip({ pressed, className, children, ...props }: React.ComponentProps<"button"> & { pressed?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-body font-medium transition-colors duration-150",
        pressed ? "border-transparent bg-brand-50 text-brand-600" : "border-line-strong bg-white text-ink-2 hover:bg-soft hover:text-ink",
        className
      )}
      {...props}
    >
      {pressed && <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
      {children}
    </button>
  );
}
