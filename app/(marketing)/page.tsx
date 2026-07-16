import type { Metadata } from "next";
import { Hero } from "@/features/marketing/components/hero";
import { FeatureGrid } from "@/features/marketing/components/feature-grid";
import { WorkflowSteps } from "@/features/marketing/components/workflow-steps";
import { Testimonials } from "@/features/marketing/components/testimonials";
import { CtaBand } from "@/features/marketing/components/cta-band";

export const metadata: Metadata = {
  title: "Mida.ai — AI Photography Studio",
};

export default function LandingPage() {
  return (
    <>
      <Hero />
      <FeatureGrid />
      <WorkflowSteps />
      <Testimonials />
      <CtaBand />
    </>
  );
}
