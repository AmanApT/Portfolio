"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { StatusPill } from "@/components/ds/Status";
import { Chip } from "@/components/ds/Tabs";

/** What is said, and what it is drafted into. */
const EXAMPLES = [
  {
    label: "In English",
    said: "Bill Meridian Traders for 12 packaging boxes at ₹15,500 each",
    client: "Meridian Traders",
    item: "Packaging Boxes",
    quantity: 12,
    rate: 15500,
  },
  {
    label: "In Hinglish",
    said: "Kaveri Agro ko 5 pallet wrap rolls, 850 rupaye each",
    client: "Kaveri Agro Foods LLP",
    item: "Pallet Wrap Rolls",
    quantity: 5,
    rate: 850,
  },
  {
    label: "By the hour",
    said: "Invoice Acme Corp for 10 hours consulting at ₹2,000/hr, 18% GST",
    client: "Acme Corp",
    item: "Consulting (hours)",
    quantity: 10,
    rate: 2000,
  },
];
const GST = 18;

/** The two narrow columns: closer together on a phone, where all four just fit. */
const FIGURE = "text-right tabular-nums max-sm:px-2";

/**
 * CredHill's AI Autofill, as its own landing shows it (app/project/[projectName]/page.tsx): a
 * sale in one sentence over the draft it becomes, said three ways. The first
 * is in the server's HTML; picking another only changes what is shown.
 */
export default function SayItDemo() {
  const [at, setAt] = useState(0);
  const { said, client, item, quantity, rate } = EXAMPLES[at];
  const total = Math.round((quantity * rate * (100 + GST)) / 100);

  return (
    <>
      <div role="group" aria-label="Examples" className="flex flex-wrap gap-2">
        {EXAMPLES.map(({ label }, i) => (
          <Chip
            key={label}
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            className={i === at ? "border-transparent bg-brand-50 text-brand-600 hover:bg-brand-50 hover:text-brand-600" : undefined}
          >
            {label}
          </Chip>
        ))}
      </div>

      <div aria-live="polite" className="grid gap-4">
        <div className="relative min-h-[5.25rem] rounded-xl border border-line-strong bg-white py-4 pl-[1.125rem] pr-[3.75rem] text-lead text-ink">
          {`“${said}”`}
          <span aria-hidden="true" className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-md bg-brand-500 text-white">
            <Sparkles className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.75} />
          </span>
        </div>

        <div className="overflow-hidden rounded-xl bg-white">
          {/* A new example's draft comes in afresh. */}
          <div key={at} className="tab-in">
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
              <div>
                <span className="block text-caption text-ink-3">Billed to</span>
                <span className="text-body font-medium text-ink">{client}</span>
              </div>
              <StatusPill tone="good">Matched</StatusPill>
            </div>
            <div className="overflow-x-auto">
              <table className="ds-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th className={FIGURE}>Qty</th>
                    <th className={FIGURE}>GST</th>
                    <th className="text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{item}</td>
                    <td className={FIGURE}>{quantity}</td>
                    <td className={FIGURE}>{`${GST}%`}</td>
                    <td className="text-right font-medium tabular-nums">{`₹${total.toLocaleString("en-IN")}`}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="border-t border-line px-5 pb-3.5 pt-2.5 text-caption text-ink-3">Drafted — review before saving</p>
          </div>
        </div>
      </div>
    </>
  );
}
