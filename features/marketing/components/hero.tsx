"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PhotoThumb } from "@/components/common/photo-thumb";
import { STUDIO_NAMES } from "@/lib/mock/constants";

const PREVIEW_SEEDS = ["hero-1", "hero-2", "hero-3", "hero-4", "hero-5", "hero-6"];

export function Hero() {
  return (
    <section className="mesh-bg bg-surface-warm relative overflow-hidden border-b border-border/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-28 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6"
        >
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary-dark">
            <Sparkles className="size-3.5" />
            AI Photography Operating System
          </span>
          <h1 className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Cull, retouch, and deliver{" "}
            <span className="text-gradient">thousands of frames</span> before your coffee&apos;s cold.
          </h1>
          <p className="max-w-lg text-lg text-muted-foreground">
            Mida.ai scores every frame, learns your editing style, and hands clients a finished
            gallery — so your studio ships in hours, not weeks.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/sign-up" className={buttonVariants({ size: "lg", className: "glow-ring h-11 px-6 text-sm" })}>
              Start free trial
              <ArrowRight data-icon="inline-end" />
            </Link>
            <Link
              href="/pricing"
              className={buttonVariants({ size: "lg", variant: "outline", className: "h-11 px-6 text-sm" })}
            >
              See pricing
            </Link>
          </div>
          <div className="flex flex-col gap-2 pt-4">
            <span className="text-xs font-medium text-muted-foreground">
              Trusted by working studios
            </span>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {STUDIO_NAMES.slice(0, 4).map((name) => (
                <span key={name} className="font-heading text-sm text-foreground/60">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          <div className="surface-card grain-overlay overflow-hidden rounded-2xl">
            <div className="flex items-center gap-1.5 border-b border-border/60 px-4 py-3">
              <span className="size-2.5 rounded-full bg-destructive/60" />
              <span className="size-2.5 rounded-full bg-amber-500/60" />
              <span className="size-2.5 rounded-full bg-emerald-500/60" />
              <span className="ml-3 text-xs text-muted-foreground">AI Culling — Reyes × Halloran Wedding</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 p-3">
              {PREVIEW_SEEDS.map((seed, i) => (
                <div key={seed} className="relative aspect-4/5 overflow-hidden rounded-lg">
                  <PhotoThumb seed={seed} alt="Sample culled photo" width={360} height={450} />
                  <span className="absolute top-1.5 left-1.5 rounded-full bg-black/60 px-1.5 py-0.5 text-[10px] font-medium text-white">
                    {92 - i * 4}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="glass-surface absolute -bottom-6 -left-6 flex items-center gap-3 rounded-xl px-4 py-3 shadow-lg"
          >
            <div className="flex size-9 items-center justify-center rounded-lg bg-primary/15 text-primary-dark">
              <Star className="size-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-foreground">2,140 photos culled</span>
              <span className="text-xs text-muted-foreground">in 4m 12s</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
