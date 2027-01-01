"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

/** Points as shares of the pad's width and height, so a drawing keeps its place when the pad changes size. */
type Stroke = { ink: boolean; points: [number, number][]; corners?: boolean };

/** A box drawn by hand: each side a little off. */
const box = (x: number, y: number, w: number, h: number): Stroke => ({
  ink: true,
  corners: true,
  points: [[x, y + 0.01], [x + w * 0.5, y - 0.008], [x + w, y + 0.008], [x + w + 0.006, y + h * 0.5], [x + w - 0.004, y + h], [x + w * 0.5, y + h + 0.012], [x + 0.004, y + h - 0.006], [x - 0.006, y + h * 0.5], [x + 0.002, y - 0.002]],
});
const START: Stroke[] = [
  box(0.1, 0.16, 0.3, 0.2),
  box(0.58, 0.16, 0.3, 0.2),
  box(0.34, 0.62, 0.32, 0.2),
  { ink: false, points: [[0.42, 0.27], [0.48, 0.25], [0.56, 0.262]] },
  { ink: false, points: [[0.53, 0.23], [0.565, 0.262], [0.528, 0.295]] },
  { ink: false, points: [[0.73, 0.39], [0.72, 0.49], [0.6, 0.59]] },
  { ink: false, points: [[0.606, 0.53], [0.595, 0.595], [0.65, 0.588]] },
];
const WORDS: [string, number, number][] = [["Idea", 0.25, 0.27], ["Sketch", 0.73, 0.27], ["Ship it", 0.5, 0.73]];

/** Scribble in small: the document on one side, a canvas to draw on at the other. Nothing is kept. */
export default function ScribbleDemo() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const strokes = useRef<Stroke[]>(START);
  const words = useRef(true);
  const drawing = useRef(false);
  const [orange, setOrange] = useState(true);

  const draw = useCallback(() => {
    const surface = canvas.current;
    const ctx = surface?.getContext("2d");
    if (!surface || !ctx) return;
    const { width, height } = surface.getBoundingClientRect();
    const scale = devicePixelRatio || 1;
    surface.width = Math.round(width * scale);
    surface.height = Math.round(height * scale);
    ctx.scale(scale, scale);
    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue("--ink").trim();
    const brand = css.getPropertyValue("--brand-500").trim();
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.lineWidth = 2.25;
    for (const { ink: dark, points, corners } of strokes.current) {
      const at = points.map(([x, y]) => [x * width, y * height]);
      ctx.strokeStyle = dark ? ink : brand;
      ctx.beginPath();
      ctx.moveTo(at[0][0], at[0][1]);
      for (let i = 1; i < at.length; i++) {
        // Through the middles, so a quick line stays round; a box keeps its corners.
        if (corners || i === at.length - 1 || points.length < 4) ctx.lineTo(at[i][0], at[i][1]);
        else ctx.quadraticCurveTo(at[i][0], at[i][1], (at[i][0] + at[i + 1][0]) / 2, (at[i][1] + at[i + 1][1]) / 2);
      }
      ctx.stroke();
    }
    if (words.current) {
      ctx.fillStyle = ink;
      ctx.font = "italic 500 15px Figtree, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      WORDS.forEach(([word, x, y]) => ctx.fillText(word, x * width, y * height));
    }
  }, []);

  useEffect(() => {
    const surface = canvas.current;
    if (!surface) return;
    const size = new ResizeObserver(draw);
    size.observe(surface);
    document.fonts.ready.then(draw);
    return () => size.disconnect();
  }, [draw]);

  const point = (e: React.PointerEvent): [number, number] => {
    const r = e.currentTarget.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
  };
  const end = () => {
    drawing.current = false;
  };

  return (
    <div className="grid sm:grid-cols-[0.8fr_1.2fr] overflow-hidden rounded-xl border border-line bg-white">
      <label className="flex flex-col border-line bg-white max-sm:border-b sm:border-r">
        <span className="border-b border-line bg-soft px-3.5 py-3 text-caption text-ink-3">Document</span>
        <textarea
          aria-label="Notes: type anything"
          spellCheck={false}
          defaultValue={"The plan\n\n1. Write it here\n2. Draw it there\n3. Keep both in one file"}
          className="min-h-40 flex-1 resize-none sm:min-h-52 px-3.5 py-3 text-body leading-6 text-ink outline-none focus-visible:bg-brand-50/50"
        />
      </label>
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center justify-between gap-2 border-b border-line bg-soft py-1 pl-3.5 pr-1">
          <span className="text-caption text-ink-3">Draw here</span>
          <span className="flex items-center gap-1">
            {[true, false].map((o) => (
              <button
                key={String(o)}
                type="button"
                aria-label={o ? "Orange pen" : "Black pen"}
                aria-pressed={orange === o}
                onClick={() => setOrange(o)}
                className={`grid h-8 w-8 place-items-center rounded-md ${orange === o ? "bg-white shadow-md" : ""}`}
              >
                <span className={`h-3.5 w-3.5 rounded-full ${o ? "bg-brand-500" : "bg-ink"}`} />
              </button>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                strokes.current = [];
                words.current = false;
                draw();
              }}
            >
              Clear
            </Button>
          </span>
        </div>
        <canvas
          ref={canvas}
          role="img"
          aria-label="A canvas to draw on. It starts with three boxes: idea, sketch, ship it"
          className="min-h-52 w-full flex-1 cursor-crosshair touch-none"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drawing.current = true;
            strokes.current = [...strokes.current, { ink: !orange, points: [point(e), point(e)] }];
            draw();
          }}
          onPointerMove={(e) => {
            if (!drawing.current) return;
            strokes.current[strokes.current.length - 1].points.push(point(e));
            draw();
          }}
          onPointerUp={end}
          onPointerCancel={end}
        />
      </div>
    </div>
  );
}
