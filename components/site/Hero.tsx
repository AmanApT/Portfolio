import { Github, Linkedin } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { HERO_TECH, SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import ByHand from "./ByHand";
import QueueDemo from "./QueueDemo";
import { SITE_LINK, SITE_WIDTH, SitePanel, Stack } from "./SiteParts";

/** What Aman is, in the first words; then a distributed system to break. The words are plain HTML, with no entrance to wait for. */
export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className={cn(SITE_WIDTH, "pt-3")}>
      <SitePanel className="p-3">
        <div className="grid gap-x-12 gap-y-6 px-4 pb-8 pt-8 sm:px-8 sm:pb-10 sm:pt-11 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <div>
            <ByHand />
            <h1 id="hero-heading" className="text-display text-ink lg:text-[3.875rem]">
              Senior software engineer. <span className="block text-brand-500">Distributed systems and AI agents.</span>
            </h1>
          </div>

          <div>
            <p className="max-w-[56ch] text-lead text-ink-2">
              I’m Aman Pathak. I build backend services and LLM agents at Nuvoretail, and I founded{" "}
              <a href="#credhill" className={SITE_LINK}>
                CredHill
              </a>
              , a GST billing product I built end to end.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href="#experience" className={buttonVariants({ size: "lg", className: "max-sm:w-full" })}>
                See my work
              </a>
              <a href={SITE.github} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline", size: "lg", className: "max-sm:flex-1" })}>
                <Github strokeWidth={1.75} aria-hidden="true" />
                GitHub
              </a>
              <a href={SITE.linkedin} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline", size: "lg", className: "max-sm:flex-1" })}>
                <Linkedin strokeWidth={1.75} aria-hidden="true" />
                LinkedIn
              </a>
            </div>
            <Stack
              items={HERO_TECH.map(([tool, layer]) => (
                <a key={tool} href={`#stack-${layer}`} className="rounded-sm underline-offset-[3px] hover:text-brand-600 hover:underline">
                  {tool}
                </a>
              ))}
              className="mt-5"
            />
          </div>
        </div>

        <div className="rounded-xl bg-soft-2 p-3 pb-4 pt-5 sm:p-7">
          <QueueDemo />
        </div>
      </SitePanel>
    </section>
  );
}
