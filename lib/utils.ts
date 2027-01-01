import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * tailwind-merge, told of the design system's own text sizes
 * (tailwind.config.ts): without them it reads `text-section` as a colour, and
 * dropped it for the `text-ink` beside it.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["figure", "title", "section", "body", "caption", "label", "display", "headline", "lead"] },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
