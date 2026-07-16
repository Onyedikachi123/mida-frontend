"use client";

import * as React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const glassButtonVariants = cva(
  "group/glass-button relative inline-flex shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full text-sm font-medium whitespace-nowrap outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-[var(--shadow-glass-2)] before:absolute before:inset-0 before:bg-gradient-to-b before:from-white/25 before:to-transparent before:opacity-80",
        glass:
          "border border-[var(--glass-border)] bg-[var(--glass-bg)] text-foreground shadow-[var(--shadow-glass-2)] backdrop-blur-xl before:absolute before:inset-0 before:bg-gradient-to-b before:from-white/15 before:to-transparent",
      },
      size: {
        default: "h-9 px-4",
        sm: "h-7 px-3 text-xs",
        lg: "h-11 px-6 text-[0.95rem]",
        icon: "size-9",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  }
);

interface GlassButtonProps
  extends Omit<HTMLMotionProps<"button">, "children">,
    VariantProps<typeof glassButtonVariants> {
  children?: React.ReactNode;
}

/**
 * Standalone floating CTA button with real spring press feedback and a
 * hover-driven specular sweep — used for marketing/hero CTAs and other
 * surfaces that render outside Base UI's render-prop composition, where a
 * motion wrapper is safe to apply directly to the interactive element.
 */
export const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    const reduceMotion = useReducedMotion();

    return (
      <motion.button
        ref={ref}
        data-slot="glass-button"
        className={cn(glassButtonVariants({ variant, size }), className)}
        whileHover={reduceMotion ? undefined : { scale: 1.03, y: -1 }}
        whileTap={reduceMotion ? undefined : { scale: 0.96, y: 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
        {...props}
      >
        <span className="relative z-10 inline-flex items-center gap-1.5">{children}</span>
      </motion.button>
    );
  }
);
GlassButton.displayName = "GlassButton";
