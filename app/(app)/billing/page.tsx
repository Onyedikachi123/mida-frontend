"use client";

import { toast } from "sonner";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PricingTable } from "@/features/marketing/components/pricing-table";
import { getInvoices, PLANS } from "@/lib/mock/billing";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Invoice } from "@/lib/types";

const STATUS_STYLE: Record<Invoice["status"], string> = {
  paid: "bg-success/10 text-success",
  pending: "bg-warning/10 text-warning",
  failed: "bg-destructive/10 text-destructive",
};

export default function BillingPage() {
  const invoices = getInvoices();
  const currentPlan = PLANS.find((p) => p.id === "studio")!;

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <PageHeader
        eyebrow="Billing"
        title="Plan & billing"
        description="Manage your subscription and payment history."
      />

      <SectionCard title="Current plan">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="font-heading text-lg font-semibold">{currentPlan.name}</span>
              <Badge>Active</Badge>
            </div>
            <p className="text-sm text-muted-foreground">{currentPlan.imageCredits} · billed annually</p>
          </div>
          <Button variant="outline" onClick={() => toast.message("Redirecting to plan management…")}>
            Manage payment method
          </Button>
        </div>
      </SectionCard>

      <SectionCard title="Change plan" description="Upgrades apply immediately; downgrades apply at renewal.">
        <PricingTable compact />
      </SectionCard>

      <SectionCard title="Invoice history" contentClassName="p-0">
        <div className="divide-y divide-border/60">
          {invoices.map((invoice) => (
            <div key={invoice.id} className="flex items-center gap-4 p-4">
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-sm font-medium text-foreground">{invoice.plan}</span>
                <span className="text-xs text-muted-foreground">{formatDate(invoice.date)}</span>
              </div>
              <span className="font-mono text-sm text-foreground">{formatCurrency(invoice.amount)}</span>
              <Badge className={STATUS_STYLE[invoice.status]}>{invoice.status}</Badge>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => toast.success("Downloading invoice", { description: invoice.id })}
              >
                <Download />
              </Button>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
