"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FolderKanban, Search } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { GridSkeleton } from "@/components/common/skeletons";
import { ErrorState } from "@/components/common/error-state";
import { EmptyState } from "@/components/common/empty-state";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { ProjectCard } from "@/features/projects/components/project-card";
import { fetchAllProjects } from "@/lib/services/catalog-service";
import type { ProjectStatus } from "@/lib/types";

const STATUS_FILTERS: { value: ProjectStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "importing", label: "Importing" },
  { value: "culling", label: "Culling" },
  { value: "editing", label: "Editing" },
  { value: "delivered", label: "Delivered" },
];

export default function ProjectsPage() {
  const { data: projects, isPending, isError, refetch } = useQuery({
    queryKey: ["catalog", "all-projects"],
    queryFn: fetchAllProjects,
  });
  const [status, setStatus] = useState<ProjectStatus | "all">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!projects) return [];
    return projects.filter((p) => {
      const matchesStatus = status === "all" || p.status === status;
      const matchesQuery =
        query.trim().length === 0 ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.client.toLowerCase().includes(query.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [projects, status, query]);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-5">
      <PageHeader
        eyebrow="Projects"
        title="All projects"
        description="Every shoot across your studio, from import to delivery."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <ToggleGroup
          variant="outline"
          size="sm"
          value={[status]}
          onValueChange={(v) => v[0] && setStatus(v[0] as ProjectStatus | "all")}
          className="flex-wrap"
        >
          {STATUS_FILTERS.map((f) => (
            <ToggleGroupItem key={f.value} value={f.value}>
              {f.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <InputGroup className="sm:w-64">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search projects…" value={query} onChange={(e) => setQuery(e.target.value)} />
        </InputGroup>
      </div>

      {isPending && <GridSkeleton count={9} />}
      {isError && <ErrorState onRetry={() => refetch()} />}

      {filtered.length === 0 && projects && (
        <EmptyState icon={FolderKanban} title="No projects match" description="Try a different filter or search term." />
      )}

      {filtered.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
