import type { HTMLAttributes, ReactNode } from "react";
import { Check } from "lucide-react";
import type { Row } from "@/data/site";
import { cn } from "@/lib/utils";

// What the pages are put together from: CredHill's website parts
// (CredHill-TS/components/landing/SiteParts.tsx), cut down to what is used here.

/** The page's column, 1200px at its widest: the header's bar and every panel share its edges. */
export const SITE_WIDTH = "mx-auto w-full max-w-[77rem] px-4";

/** A section's room above it. */
export const SITE_SECTION = "pt-[4.75rem] lg:pt-[6.5rem]";

export const SITE_H2 = "text-balance text-headline text-ink";

export const SITE_LINK = "rounded-sm font-medium text-brand-600 underline-offset-[3px] hover:underline";

/** A big white panel on the canvas. `split`: words in one half and a well in the other, a narrow edge around both. */
export function SitePanel({ split = false, className, ...props }: HTMLAttributes<HTMLDivElement> & { split?: boolean }) {
  return <div className={cn("rounded-3xl bg-white shadow-md", split && "grid gap-3 p-3", className)} {...props} />;
}

/** A panel's room around its words, when words are all it holds. */
export const PANEL_PADDING = "px-5 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-[3.75rem]";

/** The words' own room in a split panel. */
export const PANEL_WORDS = "min-w-0 px-4 pb-6 pt-8 sm:pb-11 sm:pl-10 sm:pr-8 sm:pt-12";

/** The other half: a soft well that shows the thing instead of telling it. */
export function SiteWell({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("grid min-w-0 grid-cols-[minmax(0,1fr)] content-center gap-4 rounded-xl bg-soft-2 p-2 pb-3.5 sm:px-[1.875rem] sm:py-9", className)}
      {...props}
    />
  );
}

export function TickList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-3 text-body text-ink", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check className="mt-px h-[1.125rem] w-[1.125rem] shrink-0 text-good" strokeWidth={1.75} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** When, what and how it went, a line over each: the earlier roles. */
export function Rows({ rows, className }: { rows: readonly Row[]; className?: string }) {
  return (
    <ul className={cn("border-b border-line-strong", className)}>
      {rows.map(({ when, title, where, href, text }) => (
        <li key={title} className="grid gap-x-10 gap-y-1.5 border-t border-line-strong py-[1.375rem] md:grid-cols-[10rem_minmax(0,1fr)_minmax(0,1.6fr)]">
          <p className="text-body tabular-nums text-ink-2">{when}</p>
          <div>
            <h3 className="text-section text-ink">{title}</h3>
            {where && (
              <p className="text-body text-ink-2">
                {href ? (
                  <a href={href} target="_blank" rel="noreferrer" className={SITE_LINK}>
                    {where}
                  </a>
                ) : (
                  where
                )}
              </p>
            )}
          </div>
          <p className="max-w-[62ch] text-body leading-6 text-ink-2">{text}</p>
        </li>
      ))}
    </ul>
  );
}

/** What something is made with. */
export function Stack({ items, className }: { items: readonly ReactNode[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-[1.125rem] gap-y-1.5 text-caption leading-5 text-ink-2", className)}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
