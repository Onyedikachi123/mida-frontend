"use client";

import Link from "next/link";
import { useState } from "react";
import { Aperture, Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const LINKS = [
  { label: "Product", href: "/#product" },
  { label: "Workflow", href: "/#workflow" },
  { label: "Pricing", href: "/pricing" },
];

export function MarketingNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="glass-surface sticky top-0 z-50">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Aperture className="size-4.5" />
          </div>
          <span className="font-heading text-base font-semibold tracking-tight">Mida.ai</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-2 md:flex">
          <Link href="/sign-in" className={buttonVariants({ variant: "ghost" })}>
            Sign in
          </Link>
          <Link href="/sign-up" className={buttonVariants({ className: "glow-ring" })}>
            Start free trial
          </Link>
        </div>

        <button className="ml-auto md:hidden" onClick={() => setOpen((v) => !v)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/60 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-medium text-foreground/80">
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <Link href="/sign-in" className={buttonVariants({ variant: "outline" })}>
                Sign in
              </Link>
              <Link href="/sign-up" className={buttonVariants()}>
                Start free trial
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
