"use client";

import { motion } from "framer-motion";
import { FolderInput, Sparkles, Wand2, Send } from "lucide-react";

const STEPS = [
  {
    icon: FolderInput,
    title: "Import",
    description: "Drop in RAW or JPEG files from the card — Mida.ai reads EXIF and flags duplicates instantly.",
  },
  {
    icon: Sparkles,
    title: "Cull",
    description: "AI scores sharpness, closed eyes, and composition, ranking every frame in the shoot.",
  },
  {
    icon: Wand2,
    title: "Edit",
    description: "Apply your learned preset, retouch portraits, and run batch actions across the picks.",
  },
  {
    icon: Send,
    title: "Deliver",
    description: "Export in bulk and send a branded gallery clients can favorite from any device.",
  },
];

export function WorkflowSteps() {
  return (
    <section id="workflow" className="border-b border-border/60 bg-muted/20 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 flex max-w-2xl flex-col items-center gap-3 text-center">
          <span className="text-xs font-medium tracking-wider text-primary-dark uppercase">The workflow</span>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Four steps between shoot and delivery
          </h2>
        </div>
        <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute top-6 right-0 left-0 hidden h-px bg-border lg:block" />
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="relative flex flex-col gap-3"
            >
              <div className="relative z-10 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
                <step.icon className="size-5" />
              </div>
              <h3 className="font-heading text-base font-semibold">
                <span className="mr-1.5 text-primary-dark">0{i + 1}</span>
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
