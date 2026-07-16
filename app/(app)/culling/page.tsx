"use client";

import { Suspense, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useHotkeys } from "react-hotkeys-hook";
import { toast } from "sonner";
import { ImageOff } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState } from "@/components/common/empty-state";
import { GridSkeleton } from "@/components/common/skeletons";
import { ErrorState } from "@/components/common/error-state";
import { CullingToolbar } from "@/features/culling/components/culling-toolbar";
import { CullingGrid } from "@/features/culling/components/culling-grid";
import { InspectorDialog } from "@/features/culling/components/inspector-dialog";
import { useCullableProjects, useProjectImages } from "@/features/culling/hooks/use-culling-data";
import { useCullingStore, type CullingFilter } from "@/features/culling/culling-store";
import type { CullFlag, PhotoAsset } from "@/lib/types";

function CullingPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedProjectId = searchParams.get("project");

  const { data: projects, isPending: projectsPending } = useCullableProjects();
  const projectId = requestedProjectId ?? projects?.[0]?.id;

  const { data: images, isPending, isError, refetch } = useProjectImages(projectId);

  const overrides = useCullingStore((s) => s.overrides);
  const activeImageId = useCullingStore((s) => s.activeImageId);
  const inspectorOpen = useCullingStore((s) => s.inspectorOpen);
  const filter = useCullingStore((s) => s.filter);
  const setFlag = useCullingStore((s) => s.setFlag);
  const bulkSetFlag = useCullingStore((s) => s.bulkSetFlag);
  const setActiveImageId = useCullingStore((s) => s.setActiveImageId);
  const setInspectorOpen = useCullingStore((s) => s.setInspectorOpen);
  const setFilter = useCullingStore((s) => s.setFilter);

  function getFlag(image: PhotoAsset): CullFlag {
    return overrides[image.id] ?? image.cullFlag;
  }

  const filtered = useMemo(() => {
    if (!images) return [];
    switch (filter) {
      case "recommended":
        return images.filter((i) => i.recommended);
      case "pick":
        return images.filter((i) => getFlag(i) === "pick");
      case "reject":
        return images.filter((i) => getFlag(i) === "reject");
      case "unflagged":
        return images.filter((i) => getFlag(i) === "unflagged");
      case "duplicate":
        return images.filter((i) => i.isDuplicate);
      case "blurry":
        return images.filter((i) => i.isBlurry);
      default:
        return images;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images, filter, overrides]);

  const counts = useMemo(() => {
    const base: Record<CullingFilter, number> = {
      all: images?.length ?? 0,
      recommended: 0,
      pick: 0,
      reject: 0,
      unflagged: 0,
      duplicate: 0,
      blurry: 0,
    };
    images?.forEach((i) => {
      if (i.recommended) base.recommended++;
      if (i.isDuplicate) base.duplicate++;
      if (i.isBlurry) base.blurry++;
      const f = getFlag(i);
      if (f === "pick") base.pick++;
      else if (f === "reject") base.reject++;
      else base.unflagged++;
    });
    return base;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images, overrides]);

  const activeImage = useMemo(
    () => filtered.find((i) => i.id === activeImageId) ?? null,
    [filtered, activeImageId],
  );

  useEffect(() => {
    if (!activeImageId && filtered.length > 0) {
      setActiveImageId(filtered[0].id);
    }
  }, [activeImageId, filtered, setActiveImageId]);

  function moveActive(direction: "prev" | "next") {
    if (filtered.length === 0) return;
    const index = filtered.findIndex((i) => i.id === activeImageId);
    const nextIndex =
      direction === "next"
        ? Math.min(filtered.length - 1, (index === -1 ? 0 : index) + 1)
        : Math.max(0, (index === -1 ? 0 : index) - 1);
    setActiveImageId(filtered[nextIndex].id);
  }

  useHotkeys("p", () => activeImageId && setFlag(activeImageId, "pick"), [activeImageId]);
  useHotkeys("x", () => activeImageId && setFlag(activeImageId, "reject"), [activeImageId]);
  useHotkeys("u", () => activeImageId && setFlag(activeImageId, "unflagged"), [activeImageId]);
  useHotkeys("left", () => moveActive("prev"), [filtered, activeImageId]);
  useHotkeys("right", () => moveActive("next"), [filtered, activeImageId]);
  useHotkeys("enter", () => activeImageId && setInspectorOpen(true), [activeImageId]);

  function handleProjectChange(id: string) {
    setActiveImageId(null);
    setInspectorOpen(false);
    router.push(`/culling?project=${id}`);
  }

  function handleAcceptRecommended() {
    if (!images) return;
    const ids = images.filter((i) => i.recommended && getFlag(i) === "unflagged").map((i) => i.id);
    bulkSetFlag(ids, "pick");
    toast.success(`Marked ${ids.length} recommended frames as picks`);
  }

  function handleRejectFlagged() {
    if (!images) return;
    const ids = images.filter((i) => (i.isBlurry || i.isDuplicate) && getFlag(i) !== "reject").map((i) => i.id);
    bulkSetFlag(ids, "reject");
    toast.success(`Rejected ${ids.length} blurry or duplicate frames`);
  }

  const currentProject = projects?.find((p) => p.id === projectId);

  return (
    <div className="mx-auto flex max-w-[1600px] flex-col gap-4">
      <PageHeader
        eyebrow="AI Culling"
        title={currentProject ? currentProject.name : "Review a shoot"}
        description="Score, flag, and shortlist frames before you open the editor."
      />

      {(projectsPending || isPending) && <GridSkeleton count={20} />}
      {isError && <ErrorState onRetry={() => refetch()} />}

      {projects && images && projectId && (
        <>
          <CullingToolbar
            projects={projects}
            projectId={projectId}
            onProjectChange={handleProjectChange}
            filter={filter}
            onFilterChange={setFilter}
            counts={counts}
            onAcceptRecommended={handleAcceptRecommended}
            onRejectFlagged={handleRejectFlagged}
            onResetAll={() => bulkSetFlag(images.map((i) => i.id), "unflagged")}
          />

          {filtered.length === 0 ? (
            <EmptyState
              icon={ImageOff}
              title="No frames match this filter"
              description="Try a different filter or clear your flags to see the full shoot again."
            />
          ) : (
            <CullingGrid
              images={filtered}
              getFlag={getFlag}
              activeImageId={activeImageId}
              onActivate={setActiveImageId}
              onOpen={(id) => {
                setActiveImageId(id);
                setInspectorOpen(true);
              }}
              onFlag={setFlag}
            />
          )}

          <InspectorDialog
            image={activeImage}
            flag={activeImage ? getFlag(activeImage) : "unflagged"}
            open={inspectorOpen}
            onOpenChange={setInspectorOpen}
            onFlag={(flag) => activeImage && setFlag(activeImage.id, flag)}
            onNavigate={moveActive}
          />
        </>
      )}
    </div>
  );
}

export default function CullingPage() {
  return (
    <Suspense fallback={<GridSkeleton count={20} />}>
      <CullingPageInner />
    </Suspense>
  );
}
