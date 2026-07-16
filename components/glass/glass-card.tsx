"use client";

import * as React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  /** Slightly stronger frost + tighter hover response, for floating chrome-like cards. */
  elevated?: boolean;
  /** Disable hover lift / press feedback for purely decorative surfaces. */
  interactive?: boolean;
}

/**
 * The base Liquid Glass surface: layered translucency, a soft top specular
 * highlight, an ambient outer shadow, and a spring-based hover lift. This is
 * the single surface every card-like element in the app should render on.
 */
export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, elevated = false, interactive = true, children, ...props }, ref) => {
    const reduceMotion = useReducedMotion();

    return (
      <motion.div
        ref={ref}
        data-slot="glass-card"
        className={cn(
          "surface-card glass-specular relative rounded-2xl",
          elevated && "shadow-[var(--shadow-glass-3)]",
          className
        )}
        whileHover={
          interactive && !reduceMotion
            ? { y: -4, scale: 1.006, boxShadow: "var(--shadow-glass-4)" }
            : undefined
        }
        whileTap={interactive && !reduceMotion ? { y: -1, scale: 0.995 } : undefined}
        transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.6 }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
GlassCard.displayName = "GlassCard";
