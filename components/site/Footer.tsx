import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { NAV, SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import CopyEmail from "./CopyEmail";
import { SITE_LINK, SITE_SECTION, SITE_WIDTH } from "./SiteParts";

const LINK = "rounded-sm transition-colors hover:text-brand-600";

/** The end of every page: how to reach Aman, then the site's links on the canvas. */
export default function Footer() {
  return (
    <footer className={cn(SITE_WIDTH, SITE_SECTION, "pb-10")}>
      <section id="contact" aria-labelledby="contact-heading" className="grid justify-items-center gap-4 rounded-3xl bg-ink px-6 py-14 text-center text-white sm:py-[4.75rem]">
        <h2 id="contact-heading" className="text-balance text-headline">
          Have a system to build?
        </h2>
        <p className="max-w-[48ch] text-balance text-lead text-white/75">
          Write to me about a backend, an AI agent, or a queue that keeps falling over.
        </p>
        <a href={`mailto:${SITE.email}`} className={buttonVariants({ size: "lg", className: "mt-1 focus-visible:ring-offset-ink" })}>
          Write to me
        </a>
        <CopyEmail />
      </section>

      <div className="grid gap-5 px-2 pt-12">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-line-strong pb-6">
          <span className="text-section font-semibold text-ink">{SITE.name}</span>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-[1.375rem] gap-y-3 text-body text-ink-2">
            {NAV.map(({ label, href }) => (
              <Link key={href} href={href} className={LINK}>
                {label}
              </Link>
            ))}
            <a href={SITE.github} target="_blank" rel="noreferrer" className={LINK}>
              GitHub
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer" className={LINK}>
              LinkedIn
            </a>
            <a href={SITE.twitter} target="_blank" rel="noreferrer" className={LINK}>
              Twitter
            </a>
          </nav>
        </div>
        <p className="text-caption text-ink-2">
          © {new Date().getFullYear()} Aman Pathak, New Delhi. Set in the design system of{" "}
          <a href={SITE.credhill} target="_blank" rel="noreferrer" className={SITE_LINK}>
            CredHill
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
