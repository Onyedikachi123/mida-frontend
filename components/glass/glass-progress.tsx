"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassProgressProps extends React.ComponentProps<"div"> {
  value: number;
  max?: number;
}

/** A glass-track progress bar with an animated, softly glowing fill. */
export function GlassProgress({ value, max = 100, className, ...props }: GlassProgressProps) {
  const reduceMotion = useReducedMotion();
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div
      data-slot="glass-progress"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn(
        "relative h-1.5 w-full overflow-hidden rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-md",
        className
      )}
      {...props}
    >
      <motion.div
        className="h-full rounded-full bg-primary shadow-[0_0_12px_1px_color-mix(in_oklch,var(--primary),transparent_40%)]"
        initial={reduceMotion ? { width: `${pct}%` } : { width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ type: "spring", stiffness: 120, damping: 22 }}
      />
    </div>
  );
}
