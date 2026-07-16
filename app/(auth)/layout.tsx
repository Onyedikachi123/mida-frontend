import type { ReactNode } from "react";
import Link from "next/link";
import { Aperture, Star } from "lucide-react";
import { PhotoThumb } from "@/components/common/photo-thumb";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col justify-between p-6 sm:p-10">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Aperture className="size-4.5" />
          </div>
          <span className="font-heading text-base font-semibold tracking-tight">Mida.ai</span>
        </Link>
        <div className="mx-auto flex w-full max-w-sm flex-col gap-8 py-10">{children}</div>
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Mida.ai Labs, Inc.
        </p>
      </div>

      <div className="mesh-bg bg-surface-warm relative hidden overflow-hidden border-l border-border/60 lg:flex lg:flex-col lg:justify-end lg:p-10">
        <div className="grid grid-cols-3 gap-2 opacity-90">
          {["auth-1", "auth-2", "auth-3", "auth-4", "auth-5", "auth-6"].map((seed) => (
            <div key={seed} className="aspect-3/4 overflow-hidden rounded-xl">
              <PhotoThumb seed={seed} alt="Studio work sample" width={320} height={420} />
            </div>
          ))}
        </div>
        <div className="glass-surface mt-6 flex flex-col gap-2 rounded-2xl p-5">
          <div className="flex gap-0.5 text-primary-dark">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="size-3.5 fill-current" />
            ))}
          </div>
          <p className="text-sm text-foreground/90">
            “Mida.ai cut our delivery time from two weeks to two days without changing our look.”
          </p>
          <span className="text-xs text-muted-foreground">Naomi Sagal, Salt & Cedar</span>
        </div>
      </div>
    </div>
  );
}
