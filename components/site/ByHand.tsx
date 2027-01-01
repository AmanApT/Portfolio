"use client";

import { useEffect, useState } from "react";
import { Github } from "lucide-react";
import { JOINED_GITHUB } from "@/data/site";
import { SITE_LINK } from "./SiteParts";

const LINE = "I wrote code before ChatGPT could.";
/** Typed as a person types: a slip in the middle, seen, taken back and put right. */
const SLIP = "I wrote cdoe";
const KEPT = "I wrote c";
const FRAMES = [
  ...Array.from(SLIP, (_, i) => SLIP.slice(0, i + 1)),
  ...Array.from({ length: SLIP.length - KEPT.length }, (_, i) => SLIP.slice(0, SLIP.length - i - 1)),
  ...Array.from({ length: LINE.length - KEPT.length }, (_, i) => LINE.slice(0, KEPT.length + i + 1)),
];
const SEEN_AT = SLIP.length - 1;

const days = Math.round((Date.parse(JOINED_GITHUB.chatgpt) - Date.parse(JOINED_GITHUB.date)) / 86_400_000);

/** Coding since before the AI tools, and the profile that says so. The whole line is in the page for a reader that can't see it typed. */
export default function ByHand() {
  const [at, setAt] = useState(-1);
  const done = at >= FRAMES.length - 1;

  useEffect(() => {
    if (done) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setAt(FRAMES.length - 1);
    // Uneven, as fingers are; a pause to begin with, and one on seeing the slip.
    const wait = at < 0 ? 500 : at === SEEN_AT ? 420 : 48 + ((at * 37) % 55);
    const timer = setTimeout(() => setAt(at + 1), wait);
    return () => clearTimeout(timer);
  }, [at, done]);

  return (
    <div className="mb-6">
      <p className="grid text-title text-ink">
        <span className="sr-only">{LINE}</span>
        {/* Keeps the line's room, so nothing below moves as it is typed. */}
        <span aria-hidden="true" className="invisible col-start-1 row-start-1">
          {LINE}
        </span>
        <span aria-hidden="true" data-typed="" className="col-start-1 row-start-1">
          {FRAMES[at] ?? ""}
          <span className={done ? "caret caret-rest" : "caret"} />
        </span>
      </p>
      <p className="mt-1.5 flex items-start gap-2 text-body text-ink-2">
        <Github className="mt-0.5 h-4 w-4 shrink-0 text-ink-3" strokeWidth={1.75} aria-hidden="true" />
        <span>
          <a href={JOINED_GITHUB.href} target="_blank" rel="noreferrer" className={SITE_LINK}>
            I joined GitHub
          </a>{" "}
          {days} days before ChatGPT came out.
        </span>
      </p>
    </div>
  );
}
