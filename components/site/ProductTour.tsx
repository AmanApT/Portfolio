"use client";

import { useState } from "react";
import Image from "next/image";
import { Segmented } from "@/components/ds/Tabs";
import { cn } from "@/lib/utils";

/** The app's own screens (public/product, 2304 x 1440), each with what it shows for someone who can't see it. */
const SCREENS = [
  {
    key: "dashboard",
    label: "Dashboard",
    alt: "CredHill's dashboard: this month's invoices, payments received, revenue and tax, then stock value and the items running low",
  },
  {
    key: "invoices",
    label: "Invoices",
    alt: "The list of invoices in CredHill: what is outstanding by age, then each invoice with its client, due date, amount, GST and payment status",
  },
  {
    key: "document",
    label: "Invoice page",
    alt: "An invoice's own page in CredHill: the invoice as it prints, with the balance due, the payments received and its details beside it",
  },
  {
    key: "editor",
    label: "Editor",
    alt: "CredHill's invoice editor: the form with Draft it with AI on top, and the invoice as it will print beside it",
  },
] as const;
type Screen = (typeof SCREENS)[number]["key"];

/**
 * CredHill's picture tour, as on its own landing: one screen of the app
 * at a time, picked by its tab. The first is in the server's HTML and loads
 * once it is near the window, as it is well below the first screen. The other
 * three are fetched when someone reaches for the tabs, so a picture is there
 * by the time it is asked for, and nobody else pays for them.
 *
 * On a phone a whole screen would be too small to read: it shows the part
 * beside the sidebar, larger.
 */
export default function ProductTour() {
  const [shown, setShown] = useState<Screen>("dashboard");
  const [wanted, setWanted] = useState(false);
  const screens = SCREENS.filter((s) => wanted || s.key === shown);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] justify-items-center gap-7">
      <div className="max-w-full" onPointerEnter={() => setWanted(true)} onFocus={() => setWanted(true)}>
        <Segmented
          as="tabs"
          label="Screens of the app"
          options={SCREENS}
          value={shown}
          onChange={(key) => {
            setWanted(true);
            setShown(key);
          }}
          className="bg-white max-sm:[&>button]:px-2.5"
        />
      </div>

      <div
        role="tabpanel"
        aria-label={SCREENS.find((s) => s.key === shown)!.label}
        className="w-full rounded-2xl bg-white p-1 shadow-xl sm:p-[7px]"
      >
        <div className="relative overflow-hidden rounded-xl bg-canvas">
          {screens.map(({ key, alt }) => (
            <Image
              key={key}
              src={`/product/${key}.webp`}
              alt={alt}
              width={2304}
              height={1440}
              sizes="(min-width: 1232px) 1186px, (min-width: 640px) 96vw, 160vw"
              loading={wanted ? "eager" : "lazy"}
              className={cn(
                "h-auto w-full max-sm:ml-[-43%] max-sm:w-[235%] max-sm:max-w-none",
                key === shown ? "tab-in" : "invisible absolute inset-x-0 top-0"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
