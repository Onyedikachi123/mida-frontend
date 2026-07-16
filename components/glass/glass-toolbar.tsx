"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

/** A floating, pill-shaped glass toolbar — for contextual actions (culling, editor, tables). */
export const GlassToolbar = React.forwardRef<HTMLDivElement, HTMLMotionProps<"div">>(
  ({ className, children, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        data-slot="glass-toolbar"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 34 }}
        className={cn(
          "glass-panel glass-specular relative flex items-center gap-2 rounded-2xl px-3 py-2",
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
GlassToolbar.displayName = "GlassToolbar";
