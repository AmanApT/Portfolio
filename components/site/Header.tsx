"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { NAV, SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import { Mark } from "./Mark";
import { SITE_WIDTH } from "./SiteParts";

const LINK = "items-center whitespace-nowrap rounded-lg px-3 text-body font-medium text-ink-2 transition-colors hover:bg-soft-2 hover:text-ink";

/** A white bar floating over the page. On a phone its links drop below it. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPress = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [open]);

  return (
    <header ref={bar} className={cn(SITE_WIDTH, "sticky top-2.5 z-50 mt-3")}>
      <div className="relative flex h-16 items-center gap-1.5 rounded-xl border border-line bg-white/90 px-3 shadow-sm backdrop-blur-md sm:pl-4">
        <Link href="/" className="mr-auto flex shrink-0 items-center gap-2.5 rounded-lg md:mr-[1.125rem]">
          <Mark />
          <span>
            <span className="block text-section font-semibold leading-5 text-ink">{SITE.name}</span>
            <span className="block text-label text-ink-3 max-sm:hidden">{SITE.role}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center gap-1 md:flex">
          {NAV.map(({ label, href }) => (
            <Link key={href} href={href} className={cn(LINK, "inline-flex h-10")}>
              {label}
            </Link>
          ))}
        </nav>

        <Link href="/#contact" className={buttonVariants({ variant: "dark" })}>
          Get in touch
        </Link>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "md:hidden")}
        >
          {open ? <X strokeWidth={1.75} /> : <Menu strokeWidth={1.75} />}
        </button>

        {open && (
          <nav id="site-menu" aria-label="Menu" className="tab-in absolute inset-x-0 top-[calc(100%+0.5rem)] grid gap-1 rounded-xl border border-line bg-white p-2 shadow-lg md:hidden">
            {NAV.map(({ label, href }) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className={cn(LINK, "flex h-11")}>
                {label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
