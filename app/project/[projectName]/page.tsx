import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import ProductTour from "@/components/site/ProductTour";
import SayItDemo from "@/components/site/SayItDemo";
import { PANEL_WORDS, SITE_LINK, SITE_SECTION, SITE_WIDTH, SitePanel, SiteWell, Stack, TickList } from "@/components/site/SiteParts";
import { buttonVariants } from "@/components/ui/button";
import { PROJECTS, projectBySlug } from "@/data/projects";
import { cn } from "@/lib/utils";

interface Props {
  params: Promise<{ projectName: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => PROJECTS.map(({ slug }) => ({ projectName: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projectBySlug((await params).projectName);
  if (!project) return {};
  const url = `/project/${project.slug}`;
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title: project.name, description: project.summary, url },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = projectBySlug((await params).projectName);
  if (!project) notFound();
  const { slug, name, summary, about, image, does, stack, live, source } = project;
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];

  return (
    <div className={cn(SITE_WIDTH, "pt-3")}>
      <SitePanel split className="lg:grid-cols-[0.9fr_1.1fr]">
        <div className={cn(PANEL_WORDS, "grid content-center justify-items-start gap-[1.125rem]")}>
          <nav aria-label="Breadcrumb" className="text-body text-ink-3">
            <Link href="/#projects" className={SITE_LINK}>
              Projects
            </Link>{" "}
            / <span aria-current="page">{name}</span>
          </nav>
          <h1 className="text-headline text-ink">{name}</h1>
          <p className="text-lead text-ink">{summary}</p>
          <p className="max-w-[60ch] text-body leading-6 text-ink-2">{about}</p>
          <div className="mt-1 flex flex-wrap gap-3 max-sm:w-full">
            {live && (
              <a href={live.href} target="_blank" rel="noreferrer" className={buttonVariants({ size: "lg", className: "max-sm:w-full" })}>
                {live.label}
                <ArrowUpRight strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}
            {source && (
              <a href={source} target="_blank" rel="noreferrer" className={buttonVariants({ variant: live ? "outline" : "default", size: "lg", className: "max-sm:w-full" })}>
                <Github strokeWidth={1.75} aria-hidden="true" />
                Read the code
              </a>
            )}
          </div>
        </div>

        <SiteWell>
          {image ? (
            <Image
              src={image.src}
              alt={image.alt}
              width={1600}
              height={800}
              priority
              sizes="(min-width: 1232px) 590px, (min-width: 1024px) 50vw, 92vw"
              className="h-auto w-full rounded-xl shadow-lg"
            />
          ) : (
            <>
              <SayItDemo />
              <p className="px-2 text-body text-ink-2 sm:px-0">Try it: one sentence, and the draft it becomes.</p>
            </>
          )}
        </SiteWell>
      </SitePanel>

      <section aria-labelledby="does-heading" className={cn(SITE_SECTION, "grid gap-x-14 gap-y-7 md:grid-cols-[1.3fr_0.7fr]")}>
        <div>
          <h2 id="does-heading" className="mb-5 text-title text-ink">
            What it does
          </h2>
          <TickList items={does} className="text-section font-normal" />
        </div>
        <div>
          <h2 className="mb-5 text-title text-ink">Made with</h2>
          <Stack items={stack} className="text-body" />
        </div>
      </section>

      {slug === "credhill" && (
        <section aria-label="Screens of the app" className={SITE_SECTION}>
          <ProductTour />
        </section>
      )}

      <Link
        href={`/project/${next.slug}`}
        className="group mt-[4.75rem] flex items-center justify-between gap-5 border-y border-line-strong py-[1.375rem] text-ink"
      >
        <span>
          <span className="block text-body text-ink-2">Next project</span>
          <span className="block text-title">{next.name}</span>
        </span>
        <ArrowRight className="h-5 w-5 shrink-0 text-ink-3 transition-colors group-hover:text-brand-600" strokeWidth={1.75} aria-hidden="true" />
      </Link>
    </div>
  );
}
