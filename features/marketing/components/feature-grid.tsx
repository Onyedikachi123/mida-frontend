import {
  Aperture,
  GalleryHorizontalEnd,
  Layers,
  SlidersHorizontal,
  Sparkles,
  Users,
} from "lucide-react";

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI Culling",
    description:
      "Every frame scored for sharpness, closed eyes, and duplicates in seconds — so you only touch the keepers.",
  },
  {
    icon: SlidersHorizontal,
    title: "Preset Learning",
    description:
      "Mida.ai learns your color grade from past catalogs and applies it automatically to new imports.",
  },
  {
    icon: Layers,
    title: "Batch Editing",
    description:
      "Retouch skin, teeth, and eyes across a thousand images at once — non-destructive, always adjustable.",
  },
  {
    icon: Aperture,
    title: "Skin & Portrait Retouch",
    description:
      "Natural frequency-separation retouching tuned per subject, not a one-size-blur filter.",
  },
  {
    icon: GalleryHorizontalEnd,
    title: "Client Galleries",
    description:
      "Branded delivery galleries with favoriting, downloads, and real-time client activity.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Bring editors onto a shoot with role-based access and an approval workflow before delivery.",
  },
];

export function FeatureGrid() {
  return (
    <section id="product" className="border-b border-border/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center gap-3 text-center">
          <span className="text-xs font-medium tracking-wider text-primary-dark uppercase">
            Everything after the shutter
          </span>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            One pipeline, from import to delivery
          </h2>
          <p className="max-w-lg text-muted-foreground">
            Built for the parts of the job that used to take all week.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="surface-card rounded-2xl p-6">
              <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary-dark">
                <feature.icon className="size-5" />
              </div>
              <h3 className="font-heading text-base font-semibold">{feature.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
