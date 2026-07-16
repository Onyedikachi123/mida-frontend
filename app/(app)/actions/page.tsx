"use client";

import { useState } from "react";
import { Play, Wand2 } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ApplyStyleDialog } from "@/components/common/apply-style-dialog";
import { getPhotoshopActions } from "@/lib/mock/actions";
import { formatNumber } from "@/lib/format";
import type { PhotoshopAction } from "@/lib/types";

export default function PhotoshopActionsPage() {
  const actions = getPhotoshopActions();
  const [activeAction, setActiveAction] = useState<PhotoshopAction | null>(null);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <PageHeader
        eyebrow="Photoshop Actions"
        title="Action library"
        description="Compatible .atn actions you can run across a project without opening Photoshop."
      />

      <SectionCard title={`${actions.length} actions available`} contentClassName="p-0">
        <div className="divide-y divide-border/60">
          {actions.map((action) => (
            <div key={action.id} className="flex items-center gap-4 p-4">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-dark">
                <Wand2 className="size-4.5" />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{action.name}</span>
                  <Badge variant="outline" className="text-[10px]">
                    {action.category}
                  </Badge>
                </div>
                <span className="text-xs text-muted-foreground">
                  {action.steps} steps · {action.compatibleVersions} · used {formatNumber(action.runCount)} times
                </span>
              </div>
              <Button variant="outline" size="sm" onClick={() => setActiveAction(action)}>
                <Play data-icon="inline-start" />
                Run on project
              </Button>
            </div>
          ))}
        </div>
      </SectionCard>

      <ApplyStyleDialog
        open={!!activeAction}
        onOpenChange={(open) => !open && setActiveAction(null)}
        itemLabel={activeAction?.name ?? ""}
      />
    </div>
  );
}
