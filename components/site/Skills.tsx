import { STACK } from "@/data/site";
import { cn } from "@/lib/utils";
import { PANEL_PADDING, SITE_H2, SITE_SECTION, SITE_WIDTH, SitePanel } from "./SiteParts";
import TechStack from "./TechStack";

/** What Aman works with, layer by layer. */
export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className={cn(SITE_WIDTH, SITE_SECTION)}>
      <SitePanel className={cn(PANEL_PADDING, "relative")}>
        {/* Where the first screen's links to a layer land: the top of the panel. */}
        {STACK.map(({ key }) => (
          <span key={key} id={`stack-${key}`} className="absolute top-0" />
        ))}
        <h2 id="skills-heading" className={SITE_H2}>
          My stack, as a stack
        </h2>
        <p className="mb-7 mt-3 text-lead text-ink-2 lg:mb-2">Open it at any layer.</p>
        <TechStack />
      </SitePanel>
    </section>
  );
}
