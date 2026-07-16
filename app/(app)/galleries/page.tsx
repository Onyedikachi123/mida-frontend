"use client";

import { useState } from "react";
import { Plus, GalleryHorizontalEnd } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { GridSkeleton } from "@/components/common/skeletons";
import { ErrorState } from "@/components/common/error-state";
import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { GalleryCard } from "@/features/galleries/components/gallery-card";
import { CreateGalleryDialog } from "@/features/galleries/components/create-gallery-dialog";
import { useGalleries } from "@/features/galleries/hooks/use-galleries";

export default function GalleriesPage() {
  const { data: galleries, isPending, isError, refetch } = useGalleries();
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <div className="mx-auto flex max-w-6xl flex-col">
      <PageHeader
        eyebrow="Client Galleries"
        title="Deliver a gallery"
        description="Share a branded set of favorites with your client and track what they love."
        actions={
          <Button className="glow-ring" onClick={() => setCreateOpen(true)}>
            <Plus data-icon="inline-start" />
            New gallery
          </Button>
        }
      />

      {isPending && <GridSkeleton count={6} />}
      {isError && <ErrorState onRetry={() => refetch()} />}

      {galleries && galleries.length === 0 && (
        <EmptyState
          icon={GalleryHorizontalEnd}
          title="No galleries yet"
          description="Create your first client gallery from a project's picks."
          action={
            <Button size="sm" onClick={() => setCreateOpen(true)}>
              New gallery
            </Button>
          }
        />
      )}

      {galleries && galleries.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {galleries.map((gallery) => (
            <GalleryCard key={gallery.id} gallery={gallery} />
          ))}
        </div>
      )}

      <CreateGalleryDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  );
}
