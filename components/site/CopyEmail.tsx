"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { SITE } from "@/data/site";

/** The address in full, to copy, for whoever has no mail app to open. */
export default function CopyEmail() {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
    } catch {
      // Not allowed to: the address is there to select.
    }
  };

  return (
    <div className="flex items-center gap-1 text-body text-white/75">
      <span className="select-all">{SITE.email}</span>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy the email address"
        className="grid h-10 w-10 place-items-center rounded-md transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-white"
      >
        {copied ? <Check className="h-4 w-4" strokeWidth={1.75} /> : <Copy className="h-4 w-4" strokeWidth={1.75} />}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}
