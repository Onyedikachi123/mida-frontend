import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="mesh-bg py-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Your next shoot could be delivered by tonight.
        </h2>
        <p className="max-w-xl text-muted-foreground">
          Start with 500 free images — no card required. Import a real shoot and see your first
          culled gallery in minutes.
        </p>
        <Link href="/sign-up" className={buttonVariants({ size: "lg", className: "glow-ring h-11 px-6 text-sm" })}>
          Start free trial
          <ArrowRight data-icon="inline-end" />
        </Link>
      </div>
    </section>
  );
}
