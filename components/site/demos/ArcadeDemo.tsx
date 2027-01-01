"use client";

import { useEffect, useRef, useState } from "react";
import { Lock } from "lucide-react";
import { StatusPill } from "@/components/ds/Status";
import { Segmented } from "@/components/ds/Tabs";
import { Button } from "@/components/ui/button";

const ROLES = [
  { key: "seller", label: "Seller" },
  { key: "admin", label: "Admin" },
  { key: "player", label: "Player" },
] as const;
type Role = (typeof ROLES)[number]["key"];
type Stage = "draft" | "pending" | "approved" | "owned";

/** Who may do what, and what has to have happened first: ArcadeX's own rules, by role. */
const STEPS: { role: Role; does: string; from: Stage; to: Stage; said: string; refused: string }[] = [
  { role: "seller", does: "Submit", from: "draft", to: "pending", said: "Submitted. An admin has to approve it before anyone sees it.", refused: "Only a seller can submit a game." },
  { role: "admin", does: "Approve", from: "pending", to: "approved", said: "Approved. It’s in the store now.", refused: "Only an admin can approve a game." },
  { role: "player", does: "Buy", from: "approved", to: "owned", said: "Bought. Go and play it.", refused: "Only a player can buy a game." },
];
const ORDER: Stage[] = ["draft", "pending", "approved", "owned"];
const PILL: Record<Stage, { tone: "off" | "warn" | "good"; word: string }> = {
  draft: { tone: "off", word: "Draft" },
  pending: { tone: "warn", word: "Pending" },
  approved: { tone: "good", word: "In the store" },
  owned: { tone: "good", word: "Yours" },
};

/** ArcadeX in small: take a game from its seller to a player, one role at a time, then play it. */
export default function ArcadeDemo() {
  const [role, setRole] = useState<Role>("seller");
  const [stage, setStage] = useState<Stage>("draft");
  const [said, setSaid] = useState("You’re the seller. Your game is ready to submit.");

  const press = (step: (typeof STEPS)[number]) => {
    if (step.role !== role) return setSaid(step.refused);
    if (stage !== step.from) return setSaid(ORDER.indexOf(stage) < ORDER.indexOf(step.from) ? "Not yet: the step before it comes first." : "That’s done already.");
    setStage(step.to);
    setSaid(step.said);
  };

  return (
    <div className="grid gap-3">
      <Runner owned={stage === "owned"} />
      <div className="rounded-xl bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <p className="text-section text-ink">Night Samurai</p>
            <StatusPill tone={PILL[stage].tone}>{PILL[stage].word}</StatusPill>
          </div>
          <Segmented as="radio" size="sm" label="Who you are" options={ROLES} value={role} onChange={(next) => {
            setRole(next);
            setSaid(`You’re ${next === "admin" ? "an admin" : `a ${next}`} now.`);
          }} />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {STEPS.map((step) => {
            const mine = step.role === role;
            const ready = mine && stage === step.from;
            return (
              <Button key={step.does} variant={ready ? "dark" : "outline"} className={ready ? "px-1 sm:px-2" : "px-1 text-ink-3 sm:px-2"} onClick={() => press(step)}>
                {!mine && <Lock strokeWidth={1.75} aria-hidden="true" className="max-sm:hidden" />}
                <span className="truncate">{step.does}</span>
              </Button>
            );
          })}
        </div>
        <p role="status" className="mt-3 min-h-10 text-body text-ink-2 sm:min-h-5">
          {said}
        </p>
      </div>
    </div>
  );
}

const W = 560;
const H = 250;
const GROUND = 206;
const HERO_X = 84;

/** The game itself: one button, jump the bamboo. Drawn in the colours of ArcadeX's own home page. */
function Runner({ owned }: { owned: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const jump = useRef<() => void>(() => {});
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    const surface = canvas.current;
    const ctx = surface?.getContext("2d");
    if (!surface || !ctx) return;
    surface.width = W * 2;
    surface.height = H * 2;
    ctx.setTransform(2, 0, 0, 2, 0, 0);

    let y = 0;
    let speed = 0;
    let passed = 0;
    let travelled = 0;
    let stalks = [{ x: 620, h: 40 }, { x: 900, h: 56 }];

    const draw = () => {
      const sky = ctx.createRadialGradient(300, 150, 10, 300, 150, 330);
      sky.addColorStop(0, "#ee1c25");
      sky.addColorStop(0.45, "#8f1016");
      sky.addColorStop(1, "#0c0203");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#0a0203";
      // hills, slower than the ground
      ctx.beginPath();
      ctx.moveTo(0, GROUND);
      for (let x = 0; x <= W; x += 20) ctx.lineTo(x, GROUND - 22 - 14 * Math.sin((x + travelled * 0.25) / 70) - 8 * Math.sin((x + travelled * 0.25) / 31));
      ctx.lineTo(W, GROUND);
      ctx.globalAlpha = 0.45;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillRect(0, GROUND, W, H - GROUND);
      // grass
      ctx.beginPath();
      for (let i = 0; i < 82; i++) {
        const x = (((i * 7 - travelled) % 574) + 574) % 574 - 7;
        ctx.moveTo(x, GROUND + 1);
        ctx.lineTo(x + 2.5, GROUND - 5 - ((i * 13) % 7));
        ctx.lineTo(x + 5, GROUND + 1);
      }
      ctx.fill();
      stalks.forEach(({ x, h }) => {
        ctx.fillRect(x, GROUND - h, 9, h);
        ctx.fillRect(x - 2, GROUND - h * 0.66, 13, 2.5);
        ctx.fillRect(x - 2, GROUND - h * 0.33, 13, 2.5);
        ctx.beginPath();
        ctx.moveTo(x + 8, GROUND - h + 6);
        ctx.quadraticCurveTo(x + 20, GROUND - h - 2, x + 25, GROUND - h + 9);
        ctx.quadraticCurveTo(x + 16, GROUND - h + 8, x + 8, GROUND - h + 9);
        ctx.fill();
      });
      // the samurai: hat, robe, legs, two swords
      const foot = GROUND - y;
      const stride = y > 0 ? 7 : Math.sin(travelled / 11) * 8;
      ctx.beginPath();
      ctx.moveTo(HERO_X - 15, foot - 45);
      ctx.lineTo(HERO_X + 1, foot - 56);
      ctx.lineTo(HERO_X + 17, foot - 45);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(HERO_X + 1, foot - 42, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(HERO_X - 7, foot - 37);
      ctx.lineTo(HERO_X + 9, foot - 37);
      ctx.lineTo(HERO_X + 11, foot - 13);
      ctx.lineTo(HERO_X - 13, foot - 11);
      ctx.fill();
      ctx.strokeStyle = "#0a0203";
      ctx.lineCap = "round";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(HERO_X - 2, foot - 14);
      ctx.lineTo(HERO_X - 2 - stride, foot - 2);
      ctx.moveTo(HERO_X + 3, foot - 14);
      ctx.lineTo(HERO_X + 3 + stride, foot - 2);
      ctx.stroke();
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(HERO_X + 8, foot - 27);
      ctx.lineTo(HERO_X - 27, foot - 16);
      ctx.moveTo(HERO_X + 8, foot - 23);
      ctx.lineTo(HERO_X - 23, foot - 9);
      ctx.stroke();
    };
    draw();
    if (!playing) return;

    jump.current = () => {
      if (y === 0) speed = 540;
    };
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min(0.033, (now - last) / 1000) : 0;
      last = now;
      const pace = Math.min(430, 230 + passed * 8);
      travelled += pace * dt;
      speed -= 1500 * dt;
      y = Math.max(0, y + speed * dt);
      if (y === 0) speed = Math.max(0, speed);
      stalks.forEach((s) => (s.x -= pace * dt));
      if (stalks[0].x < -20) {
        const far = stalks[stalks.length - 1].x;
        passed += 1;
        setScore(passed);
        // Uneven, but always room to land and jump again, however fast it gets.
        stalks = [...stalks.slice(1), { x: Math.max(W + 20, far + pace * 0.95 + ((passed * 97) % 170)), h: 34 + ((passed * 53) % 30) }];
      }
      draw();
      const hit = stalks.some((s) => s.x < HERO_X + 9 && s.x + 9 > HERO_X - 9 && y < s.h - 4);
      if (hit) return setPlaying(false);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      jump.current = () => {};
    };
  }, [playing]);

  const play = () => {
    setScore(0);
    setPlaying(true);
    canvas.current?.focus({ preventScroll: true });
  };

  return (
    <div className="relative overflow-hidden rounded-xl bg-ink">
      <canvas
        ref={canvas}
        tabIndex={playing ? 0 : -1}
        role="img"
        aria-label={playing ? "Night Samurai, running. Space jumps." : "Night Samurai: a samurai in bamboo, under a red sky"}
        onPointerDown={() => jump.current()}
        onKeyDown={(e) => {
          if (!playing || (e.key !== " " && e.key !== "ArrowUp")) return;
          e.preventDefault();
          jump.current();
        }}
        className="block aspect-[560/250] w-full touch-manipulation select-none outline-none"
      />
      {score !== null && <p className="absolute right-4 top-3 text-title tabular-nums text-white">{score}</p>}
      {!playing && (
        <div className="absolute inset-0 grid place-items-center">
          {owned ? (
            <div className="grid justify-items-center gap-2">
              <Button size="lg" variant="outline" className="border-transparent" onClick={play}>
                {score === null ? "Play" : "Play again"}
              </Button>
              <p className="text-body text-white">{score === null ? "Tap or press Space to jump" : `You cleared ${score}`}</p>
            </div>
          ) : (
            <p className="flex items-center gap-2 rounded-full bg-ink/70 px-4 py-2 text-body font-medium text-white">
              <Lock className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Get it to a player to unlock it
            </p>
          )}
        </div>
      )}
    </div>
  );
}
