"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { PLANS } from "@/lib/mock/billing";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PricingTable({ compact = false }: { compact?: boolean }) {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="flex flex-col gap-8">
      <div className="mx-auto flex items-center gap-3 rounded-full border border-border bg-muted/40 p-1">
        <button
          onClick={() => setAnnual(false)}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
            !annual ? "bg-background text-foreground shadow-sm" : "text-muted-foreground",
          )}
        >
          Monthly
        </button>
        <button
          onClick={() => setAnnual(true)}
          className={cn(
            "flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
            annual ? "bg-background text-foreground shadow-sm" : "text-muted-foreground",
          )}
        >
          Annual
          <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary-dark">
            Save 20%
          </span>
        </button>
      </div>

      <div className={cn("grid gap-4", compact ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-4")}>
        {PLANS.map((plan) => {
          const price = annual ? plan.annualPrice : plan.monthlyPrice;
          const featured = plan.id === "professional";
          return (
            <div
              key={plan.id}
              className={cn(
                "surface-card relative flex flex-col gap-5 rounded-2xl p-6",
                featured && "ring-2 ring-primary",
              )}
            >
              {featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold text-primary-foreground">
                  Most popular
                </span>
              )}
              <div className="flex flex-col gap-1">
                <span className="font-heading text-base font-semibold">{plan.name}</span>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-heading text-3xl font-semibold tracking-tight">
                  ${price}
                </span>
                {price > 0 && <span className="text-sm text-muted-foreground">/mo</span>}
              </div>
              <span className="text-xs font-medium text-primary-dark">{plan.imageCredits}</span>
              <ul className="flex flex-1 flex-col gap-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-primary-dark" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/sign-up"
                className={buttonVariants({
                  variant: featured ? "default" : "outline",
                  className: featured ? "glow-ring" : "",
                })}
              >
                {plan.id === "free" ? "Start free trial" : `Choose ${plan.name}`}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
