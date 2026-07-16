import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 pb-7 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-2">
        {eyebrow ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-widest text-primary-dark uppercase">
            <span className="size-1.5 rounded-full bg-primary shadow-[0_0_8px_1px_color-mix(in_oklch,var(--primary),transparent_40%)]" />
            {eyebrow}
          </span>
        ) : null}
        <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>
  );
}
