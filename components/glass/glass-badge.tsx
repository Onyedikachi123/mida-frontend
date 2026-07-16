"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassBadgeProps extends React.ComponentProps<"span"> {
  tone?: "neutral" | "primary" | "success" | "warning" | "info" | "destructive";
}

const TONE_CLASS: Record<NonNullable<GlassBadgeProps["tone"]>, string> = {
  neutral: "text-foreground",
  primary: "text-primary-dark",
  success: "text-success",
  warning: "text-warning",
  info: "text-info",
  destructive: "text-destructive",
};

/** A frosted glass pill badge — for status chips that should float above content rather than sit as a flat fill. */
export function GlassBadge({ className, tone = "neutral", children, ...props }: GlassBadgeProps) {
  return (
    <motion.span
      data-slot="glass-badge"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className={cn(
        "glass-specular relative inline-flex h-5.5 w-fit shrink-0 items-center gap-1 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-2.5 text-xs font-medium whitespace-nowrap shadow-[var(--shadow-glass-1)] backdrop-blur-lg",
        TONE_CLASS[tone],
        className
      )}
      {...props}
    >
      {children}
    </motion.span>
  );
}
