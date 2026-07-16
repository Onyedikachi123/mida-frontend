import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "We used to lose two full days to culling a wedding. Now it's done before we've unpacked the cards.",
    name: "Maren Ostrom",
    role: "Founder, Northlight Photography",
    seed: "testimonial-1",
  },
  {
    quote:
      "The preset learning actually matches our editorial style — not a generic filter. Clients can't tell which images the AI touched first.",
    name: "Theo Marchetti",
    role: "Lead Photographer, Field & Frame",
    seed: "testimonial-2",
  },
  {
    quote:
      "Client galleries replaced three separate tools for us. Favorites sync straight to our dashboard.",
    name: "Priya Vasan",
    role: "Studio Owner, Vantage Point Media",
    seed: "testimonial-3",
  },
];

export function Testimonials() {
  return (
    <section className="border-b border-border/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="surface-card flex flex-col gap-4 rounded-2xl p-6">
              <div className="flex gap-0.5 text-primary-dark">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <blockquote className="flex-1 text-sm leading-relaxed text-foreground/90">
                “{t.quote}”
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <Avatar size="sm">
                  <AvatarImage src={`https://i.pravatar.cc/150?u=${t.seed}`} alt={t.name} />
                  <AvatarFallback>{t.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-foreground">{t.name}</span>
                  <span className="text-xs text-muted-foreground">{t.role}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
