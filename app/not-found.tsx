import Link from "next/link";
import { SITE_WIDTH, SitePanel } from "@/components/site/SiteParts";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className={cn(SITE_WIDTH, "pt-3")}>
      <SitePanel className="grid justify-items-center gap-4 px-6 py-[6.5rem] text-center">
        <h1 className="text-headline text-ink">There’s no page here</h1>
        <p className="max-w-[48ch] text-lead text-ink-2">The address may have changed, or have a letter missing.</p>
        <Link href="/" className={buttonVariants({ size: "lg" })}>
          Go to the home page
        </Link>
      </SitePanel>
    </div>
  );
}
