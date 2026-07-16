"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { LifeBuoy, Loader2, MessageCircle, Search } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { mockDelay } from "@/lib/mock/delay";

const FAQS = [
  {
    question: "How does AI culling decide which photos to recommend?",
    answer:
      "Mida.ai scores sharpness, exposure, closed eyes, and composition, then flags duplicates by comparing frames shot within a few seconds of each other. Recommended frames combine a high score with no blur, duplicate, or closed-eye flags.",
  },
  {
    question: "Can I undo an AI retouching pass?",
    answer:
      "Yes — every AI action in the editor is non-destructive and stacks on the edit history. Use Undo in the editor toolbar or reset all adjustments from the History menu.",
  },
  {
    question: "How do clients view their gallery?",
    answer:
      "Each gallery gets a unique link with no login required. Clients can favorite images, which syncs back to your dashboard in real time, and download the full set if you've enabled downloads.",
  },
  {
    question: "What happens when I hit my monthly image limit?",
    answer:
      "You can keep culling and editing, but new exports pause until your plan renews or you upgrade. We'll email you at 80% and 100% of your limit.",
  },
  {
    question: "Can I bring my own Lightroom presets or Photoshop actions?",
    answer:
      "Yes — upload .xmp presets from the Presets library and .atn actions from the Actions library. Both run identically to Mida.ai's built-in styles.",
  },
];

export default function HelpPage() {
  const [query, setQuery] = useState("");
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<{ message: string }>();

  const filtered = FAQS.filter(
    (f) =>
      query.trim().length === 0 ||
      f.question.toLowerCase().includes(query.toLowerCase()) ||
      f.answer.toLowerCase().includes(query.toLowerCase()),
  );

  async function onSubmit() {
    await mockDelay(600);
    toast.success("Message sent — our team replies within a few hours");
    reset();
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <PageHeader eyebrow="Help" title="Help center" description="Answers to common questions, or reach our team directly." />

      <InputGroup>
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search help articles…" value={query} onChange={(e) => setQuery(e.target.value)} />
      </InputGroup>

      <SectionCard title="Frequently asked questions">
        {filtered.length === 0 ? (
          <p className="text-sm text-muted-foreground">No articles match &ldquo;{query}&rdquo;.</p>
        ) : (
          <Accordion multiple={false}>
            {filtered.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </SectionCard>

      <SectionCard title="Contact support" description="Typical response time is under 3 hours.">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
          <Textarea placeholder="Describe what you need help with…" rows={4} {...register("message", { required: true })} />
          <Button type="submit" className="glow-ring w-fit" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="size-4 animate-spin" /> : <MessageCircle data-icon="inline-start" />}
            Send message
          </Button>
        </form>
      </SectionCard>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <LifeBuoy className="size-4" />
        Or email us directly at support@mida.ai
      </div>
    </div>
  );
}
