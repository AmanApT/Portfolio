import { EARLIER_ROLES, NUVORETAIL } from "@/data/site";
import { cn } from "@/lib/utils";
import { PANEL_PADDING, Rows, SITE_H2, SITE_LINK, SITE_SECTION, SITE_WIDTH, SitePanel, Stack } from "./SiteParts";

/** The systems built in the job now: how each works, and what came of it. Then the jobs before it. */
export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className={cn(SITE_WIDTH, SITE_SECTION)}>
      <SitePanel className={PANEL_PADDING}>
        <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <h2 id="experience-heading" className={SITE_H2}>
            Systems I’ve built at Nuvoretail
          </h2>
          <p className="text-lead text-ink-2">
            Senior software engineer at{" "}
            <a href="https://www.nuvoretail.com" target="_blank" rel="noreferrer" className={SITE_LINK}>
              Nuvoretail
            </a>{" "}
            since April 2025, from the services to the screens.
          </p>
        </div>

        <ul className="mt-9">
          {NUVORETAIL.map(({ name, how, stack, result, note }) => (
            <li key={name} className="grid gap-x-10 gap-y-3 border-t border-line py-6 last:pb-0 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.7fr)_minmax(0,0.75fr)]">
              <h3 className="text-lead font-medium text-ink">{name}</h3>
              <div>
                <p className="max-w-[62ch] text-body leading-6 text-ink-2">{how}</p>
                <Stack items={stack} className="mt-2.5 text-ink-3" />
              </div>
              {result && (
                <p>
                  <span className="block text-title text-ink">{result}</span>
                  <span className="mt-0.5 block text-caption text-ink-3">{note}</span>
                </p>
              )}
            </li>
          ))}
        </ul>
      </SitePanel>

      <h2 className="mb-5 mt-14 text-title text-ink">Before that</h2>
      <Rows rows={EARLIER_ROLES} />
    </section>
  );
}
