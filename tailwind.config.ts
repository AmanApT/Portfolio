import type { Config } from "tailwindcss";

// CredHill's design system (CredHill-TS/docs/DESIGN-SYSTEM.md), cut down to what
// a website needs. The values live in app/globals.css; these are their names.

/** A colour kept as a hex in app/globals.css. An opacity, where one is asked for, is mixed in. */
const mixed = (name: string) =>
  (({ opacityValue }: { opacityValue?: string | number }) =>
    opacityValue === undefined || String(opacityValue).startsWith("var(")
      ? `var(--${name})`
      : `color-mix(in srgb, var(--${name}) calc(${opacityValue} * 100%), transparent)`) as unknown as string;

const room = Object.fromEntries(["3", "3.5", "4", "5", "6", "7", "8"].map((n) => [n, `var(--s-${n.replace(".", "-")})`]));
const control = { 9: "var(--h-9)", 10: "var(--h-10)" };

export default {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "var(--canvas)",
        soft: { DEFAULT: mixed("soft"), 2: mixed("soft-2") },
        line: { DEFAULT: mixed("line"), strong: mixed("line-strong") },
        ink: { DEFAULT: mixed("ink"), 2: mixed("ink-2"), 3: mixed("ink-3"), hover: mixed("ink-hover") },
        good: { DEFAULT: mixed("good"), bg: mixed("good-bg") },
        warn: { DEFAULT: mixed("warn"), bg: mixed("warn-bg") },
        bad: { DEFAULT: mixed("bad"), bg: mixed("bad-bg") },
        brand: Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800].map((step) => [step, mixed(`brand-${step}`)])),
      },
      padding: room,
      margin: room,
      gap: room,
      space: room,
      height: control,
      minHeight: control,
      width: control,
      fontSize: {
        figure: ["1.75rem", { lineHeight: "2.125rem", letterSpacing: "-0.015em", fontWeight: "500" }],
        title: ["1.5rem", { lineHeight: "1.875rem", letterSpacing: "-0.01em", fontWeight: "500" }],
        section: ["1rem", { lineHeight: "1.5rem", fontWeight: "500" }],
        body: ["0.875rem", { lineHeight: "1.25rem" }],
        caption: ["0.8125rem", { lineHeight: "1.125rem" }],
        label: ["0.75rem", { lineHeight: "1rem" }],
        display: ["clamp(2.625rem, 5.6vw, 4.375rem)", { lineHeight: "1.03", letterSpacing: "-0.04em", fontWeight: "500" }],
        headline: ["clamp(1.875rem, 3.7vw, 2.875rem)", { lineHeight: "1.08", letterSpacing: "-0.03em", fontWeight: "500" }],
        lead: ["1.0625rem", { lineHeight: "1.6875rem" }],
      },
      fontFamily: {
        sans: ["Figtree", '"Figtree Fallback"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        house: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      // sm a tick, md a small control, lg a control, xl a card, 2xl a window, 3xl a panel of the page.
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "14px",
        xl: "20px",
        "2xl": "28px",
        "3xl": "32px",
      },
      // A card has a line, not a shadow; what floats has one soft shadow.
      boxShadow: {
        sm: "0 1px 2px rgb(28 27 25 / 0.05)",
        md: "0 1px 3px rgb(28 27 25 / 0.07)",
        lg: "0 1px 2px rgb(28 27 25 / 0.04), 0 18px 44px -14px rgb(28 27 25 / 0.28)",
        xl: "0 1px 2px rgb(28 27 25 / 0.04), 0 24px 56px -18px rgb(28 27 25 / 0.34)",
      },
    },
  },
  plugins: [],
} satisfies Config;
