import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Colour here is only ever a state, and a word always says it too. */
const TINT = {
  good: "bg-good-bg text-good",
  warn: "bg-warn-bg text-warn",
  bad: "bg-bad-bg text-bad",
  off: "bg-soft-2 text-ink-2",
};

export function StatusPill({ tone, children, className }: { tone: keyof typeof TINT; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-caption font-medium",
        tone !== "off" && "before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-current before:content-['']",
        TINT[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
