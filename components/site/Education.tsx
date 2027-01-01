import type { ReactNode } from "react";
import { COURSEWORK, DEGREE } from "@/data/site";
import { cn } from "@/lib/utils";
import SortDemo from "./demos/SortDemo";
import { SITE_H2, SITE_SECTION, SITE_WIDTH } from "./SiteParts";

/** One result: the picture that shows it to scale, then what it was for. */
function Result({ rank, title, note, children, className }: { rank: string; title: string; note: string; children: ReactNode; className?: string }) {
  return (
    <li className={cn("flex flex-col justify-between gap-7 rounded-3xl bg-white p-6 shadow-md sm:p-7", className)}>
      {children}
      <div>
        <p className="text-figure text-ink">{rank}</p>
        <h3 className="mt-1 text-section text-ink">{title}</h3>
        <p className="text-body text-ink-2">{note}</p>
      </div>
    </li>
  );
}

const Podium = () => (
  <div aria-hidden="true" className="flex h-28 items-end gap-1.5 text-center text-section">
    <span className="h-[58%] flex-1 rounded-t-lg bg-soft-2 pt-2 text-ink-3">2</span>
    <span className="h-full flex-1 rounded-t-lg bg-brand-500 pt-2 text-ink">1</span>
    <span className="h-[40%] flex-1 rounded-t-lg bg-soft-2 pt-2 text-ink-3">3</span>
  </div>
);

/** Thirty in orange; how many came after isn't known, so they fade away. */
const Thirty = () => (
  <div aria-hidden="true" className="grid h-28 grid-cols-10 content-between [mask-image:linear-gradient(black_58%,transparent)]">
    {Array.from({ length: 50 }, (_, i) => (
      <span key={i} className={cn("h-3.5 w-3.5 rounded-full", i < 30 ? "bg-brand-500" : "bg-line-strong")} />
    ))}
  </div>
);

const Ninth = () => (
  <div aria-hidden="true" className="flex h-28 items-end gap-1.5 [mask-image:linear-gradient(90deg,black_75%,transparent)]">
    {Array.from({ length: 12 }, (_, i) => (
      <span key={i} className={cn("flex-1 rounded-t-[4px]", i === 8 ? "bg-brand-500" : "bg-line-strong")} style={{ height: `${100 - i * 6}%` }} />
    ))}
  </div>
);

/** Where Aman studied and how he placed, every result drawn to scale. */
export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className={cn(SITE_WIDTH, SITE_SECTION)}>
      <h2 id="education-heading" className={SITE_H2}>
        Education, drawn to scale
      </h2>

      <ul className="mt-7 grid gap-5 md:grid-cols-6">
        <Result rank="Top 5%" title="Data structures and algorithms, NPTEL" note="With the Elite Silver badge. Forty bars make the class, and orange is the top 5%." className="md:col-span-6 lg:col-span-4">
          <SortDemo />
        </Result>

        <li className="flex flex-col justify-between gap-7 rounded-3xl bg-ink p-6 text-white shadow-md sm:p-7 md:col-span-6 lg:col-span-2">
          <div>
            <div aria-hidden="true" className="flex gap-1.5">
              {Array.from({ length: 10 }, (_, i) => (
                <span key={i} className="h-11 flex-1 overflow-hidden rounded-[4px] bg-white/15">
                  <span className="block h-full bg-brand-500" style={{ width: `${Math.min(1, Math.max(0, DEGREE.gpa - i)) * 100}%` }} />
                </span>
              ))}
            </div>
            <p className="mt-4 text-figure">{DEGREE.gpa} out of 10</p>
            <h3 className="mt-1 text-section">{DEGREE.title}</h3>
            <p className="text-body text-white/75">{DEGREE.where}</p>
            <p className="text-body text-white/75">{DEGREE.when}</p>
          </div>
          <ul aria-label="Coursework" className="flex flex-wrap gap-2 text-caption">
            {COURSEWORK.map((course) => (
              <li key={course} className="rounded-full bg-white/10 px-3 py-1.5">
                {course}
              </li>
            ))}
          </ul>
        </li>

        <Result rank="First" title="Inter-college web development contest" note="2022" className="md:col-span-2">
          <Podium />
        </Result>
        <Result rank="Top 30" title="International hackathon, lablab.ai" note="2023" className="md:col-span-2">
          <Thirty />
        </Result>
        <Result rank="Ninth in the state" title="International reasoning olympiad" note="2018" className="md:col-span-2">
          <Ninth />
        </Result>
      </ul>
    </section>
  );
}
