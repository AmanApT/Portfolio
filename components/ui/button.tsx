import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * CredHill's button. One `default` (orange) to a screen: the thing it is for.
 * What stands beside it is `outline`, `ghost` or `dark`.
 */
const buttonVariants = cva(
  // `btn-motion` (globals.css): a small press on click, off under reduced motion.
  "btn-motion inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-body font-medium transition-[background-color,border-color,color,box-shadow,filter,transform,opacity] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "btn-primary text-white",
        outline: "border border-line-strong bg-white text-ink hover:bg-soft",
        ghost: "text-ink-2 hover:bg-soft-2 hover:text-ink",
        dark: "bg-ink text-white hover:bg-ink-hover",
      },
      size: {
        default: "h-10 px-4",
        sm: "h-8 gap-1.5 rounded-md px-3 text-caption font-medium",
        lg: "h-12 px-6 text-section",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
