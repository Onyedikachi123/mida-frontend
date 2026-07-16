import Link from "next/link";
import { Camera, Images, Users2 } from "lucide-react";
import { PhotoThumb } from "@/components/common/photo-thumb";
import { Badge } from "@/components/ui/badge";
import { formatNumber, formatRelativeTime } from "@/lib/format";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<Project["status"], string> = {
  importing: "bg-muted text-muted-foreground",
  culling: "bg-warning/10 text-warning",
  editing: "bg-info/10 text-info",
  delivered: "bg-success/10 text-success",
};

const TYPE_LABEL: Record<Project["type"], string> = {
  wedding: "Wedding",
  portrait: "Portrait",
  fashion: "Fashion",
  event: "Event",
  content: "Content",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/culling?project=${project.id}`}
      className="surface-card group flex flex-col overflow-hidden rounded-2xl transition-transform hover:-translate-y-0.5"
    >
      <div className="relative aspect-16/10 overflow-hidden">
        <PhotoThumb
          seed={project.coverImageId}
          alt={project.name}
          width={480}
          height={300}
          className="transition-transform duration-300 group-hover:scale-105"
        />
        <Badge className={cn("absolute top-2.5 left-2.5 capitalize", STATUS_STYLE[project.status])}>
          {project.status}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-heading text-sm font-semibold text-foreground">{project.name}</h3>
          <Badge variant="outline" className="shrink-0 text-[10px]">
            {TYPE_LABEL[project.type]}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground">{project.client}</p>
        <div className="mt-auto flex items-center gap-3 pt-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Images className="size-3.5" />
            {formatNumber(project.imageCount)}
          </span>
          <span className="flex items-center gap-1">
            <Camera className="size-3.5" />
            {formatNumber(project.pickCount)} picks
          </span>
          <span className="flex items-center gap-1">
            <Users2 className="size-3.5" />
            {project.studioMembers.length}
          </span>
        </div>
        <span className="text-[11px] text-muted-foreground/70">
          Updated {formatRelativeTime(project.updatedAt)}
        </span>
      </div>
    </Link>
  );
}
