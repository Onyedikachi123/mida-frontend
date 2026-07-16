import type { Metadata } from "next";
import { PricingTable } from "@/features/marketing/components/pricing-table";

export const metadata: Metadata = {
  title: "Pricing",
};

export default function PricingPage() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 flex max-w-2xl flex-col items-center gap-3 text-center">
          <span className="text-xs font-medium tracking-wider text-primary-dark uppercase">Pricing</span>
          <h1 className="font-heading text-4xl font-semibold tracking-tight">
            Priced for the shoots you actually deliver
          </h1>
          <p className="text-muted-foreground">
            Every plan includes AI culling and retouching. Upgrade as your monthly volume grows.
          </p>
        </div>
        <PricingTable />
      </div>
    </section>
  );
}
