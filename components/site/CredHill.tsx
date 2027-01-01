import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CREDHILL_FEATURES, SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import ProductTour from "./ProductTour";
import { SITE_H2, SITE_SECTION, SITE_WIDTH } from "./SiteParts";

/** Aman's own product, in its own screens. */
export default function CredHill() {
  return (
    <section id="credhill" aria-labelledby="credhill-heading" className={cn(SITE_WIDTH, SITE_SECTION)}>
      <div className="mb-6 grid justify-items-center gap-4 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element -- an SVG of half a kilobyte */}
        <img src="/brand/credhill-icon.svg" alt="" width={48} height={48} />
        <h2 id="credhill-heading" className={SITE_H2}>
          CredHill, the company I founded
        </h2>
        <p className="max-w-[41rem] text-balance text-lead text-ink-2">
          GST invoicing and billing for Indian freelancers and small businesses. I started it in 2024, built it end to end, and launched it in 2026.
        </p>
      </div>

      <ProductTour />

      <ul className="mt-11 grid gap-x-10 border-b border-line-strong md:grid-cols-3">
        {CREDHILL_FEATURES.map(({ icon: Icon, title, text }) => (
          <li key={title} className="border-t border-line-strong pb-[1.875rem] pt-[1.375rem]">
            <Icon className="h-5 w-5 text-brand-600" strokeWidth={1.75} aria-hidden="true" />
            <h3 className="mt-3 text-lead font-medium text-ink">{title}</h3>
            <p className="mt-1.5 text-body text-ink-2">{text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <a href={SITE.credhill} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "dark", size: "lg", className: "max-sm:w-full" })}>
          Visit credhill.in
          <ArrowUpRight strokeWidth={1.75} aria-hidden="true" />
        </a>
        <Link href="/project/credhill" className={buttonVariants({ variant: "outline", size: "lg", className: "max-sm:w-full" })}>
          Try the AI draft
        </Link>
      </div>
    </section>
  );
}
