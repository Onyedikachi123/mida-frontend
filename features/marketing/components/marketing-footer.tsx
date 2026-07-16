import Link from "next/link";
import { Aperture } from "lucide-react";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "AI Culling", href: "/#product" },
      { label: "Editing Workspace", href: "/#product" },
      { label: "Client Galleries", href: "/#product" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Sign in", href: "/sign-in" },
      { label: "Start free trial", href: "/sign-up" },
      { label: "Help center", href: "/help" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
      { label: "Security", href: "#" },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-3 sm:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Aperture className="size-4" />
              </div>
              <span className="font-heading text-sm font-semibold">Mida.ai</span>
            </div>
            <p className="text-sm text-muted-foreground">
              The AI photography operating system for studios that ship thousands of frames a month.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <span className="text-xs font-semibold tracking-wider text-foreground uppercase">
                {col.title}
              </span>
              {col.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Mida.ai Labs, Inc. All rights reserved.</span>
          <span>Built for photographers who ship on deadline.</span>
        </div>
      </div>
    </footer>
  );
}
