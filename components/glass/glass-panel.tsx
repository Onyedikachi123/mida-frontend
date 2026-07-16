"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type GlassPanelTag = "div" | "aside" | "header" | "nav";

const TAG_COMPONENT: Record<GlassPanelTag, typeof motion.div> = {
  div: motion.div,
  aside: motion.aside,
  header: motion.header,
  nav: motion.nav,
};

interface GlassPanelProps extends HTMLMotionProps<"div"> {
  /** Renders as the floating app chrome frost (sidebar/topbar/palette). */
  as?: GlassPanelTag;
}

/**
 * Strong-frost floating chrome surface — sidebar, topbar, command palette,
 * toolbars, drawers. Higher blur + saturation than GlassCard so it reads as
 * a distinct, suspended layer above page content rather than page furniture.
 */
export const GlassPanel = React.forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ className, as = "div", children, ...props }, ref) => {
    const MotionTag = TAG_COMPONENT[as];
    return (
      <MotionTag
        ref={ref}
        data-slot="glass-panel"
        className={cn("glass-panel glass-specular relative", className)}
        {...props}
      >
        {children}
      </MotionTag>
    );
  }
);
GlassPanel.displayName = "GlassPanel";
