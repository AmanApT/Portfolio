import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { projectBySlug } from "@/data/projects";
import { cn } from "@/lib/utils";
import ArcadeDemo from "./demos/ArcadeDemo";
import FootprintDemo from "./demos/FootprintDemo";
import ScribbleDemo from "./demos/ScribbleDemo";
import { PANEL_WORDS, SITE_H2, SITE_SECTION, SITE_WIDTH, SitePanel, SiteWell, Stack } from "./SiteParts";

/** A project's name, what it is and where to find it. `tryIt`: what the demo beside it is waiting for. */
function About({ slug, tryIt, className }: { slug: string; tryIt: ReactNode; className?: string }) {
  const { name, summary, stack, live, source } = projectBySlug(slug)!;
  return (
    <div className={cn("flex flex-col", className)}>
      <h3 className="text-title text-ink">
        <Link href={`/project/${slug}`} className="rounded-sm underline-offset-4 hover:text-brand-600 hover:underline">
          {name}
        </Link>
      </h3>
      <p className="mt-1.5 text-lead text-ink-2">{summary}</p>
      <p className="mt-3 text-body text-ink-2">{tryIt}</p>
      <div className="mb-6 mt-5 flex flex-wrap gap-2.5">
        {live && (
          <a href={live.href} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline" })}>
            {live.label}
            <ArrowUpRight strokeWidth={1.75} aria-hidden="true" />
          </a>
        )}
        {source && (
          <a href={source} target="_blank" rel="noreferrer" aria-label={`${name}’s code on GitHub`} className={buttonVariants({ variant: live ? "ghost" : "outline" })}>
            <Github strokeWidth={1.75} aria-hidden="true" />
            Code
          </a>
        )}
      </div>
      <Stack items={stack} className="border-t border-line pt-3.5" />
    </div>
  );
}

/** Everything but CredHill, which has a section to itself: each one small enough to use right here. */
export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className={cn(SITE_WIDTH, SITE_SECTION)}>
      <h2 id="projects-heading" className={SITE_H2}>
        Other things I’ve built
      </h2>
      <p className="mb-7 mt-3 text-lead text-ink-2">No screenshots. Here’s a small piece of each, and it works.</p>

      <div className="grid gap-5 lg:grid-cols-2">
        <SitePanel split className="lg:col-span-2 lg:grid-cols-[0.8fr_1.2fr]">
          <About slug="arcadeX" tryIt="Submit a game as its seller, approve it as an admin, buy it as a player. Then play it." className={cn(PANEL_WORDS, "justify-center")} />
          <SiteWell className="sm:px-5 sm:py-5">
            <ArcadeDemo />
          </SiteWell>
        </SitePanel>
        <SitePanel className="flex flex-col p-3">
          <div className="rounded-xl bg-soft-2 p-2 sm:p-4">
            <ScribbleDemo />
          </div>
          <About slug="scribble" tryIt="Write in the document, draw on the canvas. Nothing is saved." className="flex-1 px-3 pb-4 pt-6 sm:px-5 [&>ul]:mt-auto" />
        </SitePanel>
        <SitePanel className="flex flex-col p-3">
          <div className="rounded-xl bg-soft-2 p-2 sm:p-4">
            <FootprintDemo />
          </div>
          <About slug="reclaimGreen" tryIt="Move a slider and the forest grows. These are rough averages; the project uses a trained model." className="flex-1 px-3 pb-4 pt-6 sm:px-5 [&>ul]:mt-auto" />
        </SitePanel>
      </div>
    </section>
  );
}
