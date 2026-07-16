import type { ReactNode } from "react";
import { CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GlassCard } from "@/components/glass";
import { cn } from "@/lib/utils";

interface SectionCardProps {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export function SectionCard({
  title,
  description,
  action,
  children,
  className,
  contentClassName,
}: SectionCardProps) {
  return (
    <GlassCard
      className={cn(
        "flex flex-col gap-4 py-(--card-spacing) [--card-spacing:--spacing(4)]",
        className
      )}
    >
      <CardHeader className="border-b border-[var(--glass-border)] pb-4">
        <CardTitle className="text-base font-medium tracking-tight">{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
        {action ? <CardAction>{action}</CardAction> : null}
      </CardHeader>
      <CardContent className={cn("pt-0", contentClassName)}>{children}</CardContent>
    </GlassCard>
  );
}
