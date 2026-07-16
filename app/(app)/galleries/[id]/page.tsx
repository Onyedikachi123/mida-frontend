import { GalleryDetail } from "@/features/galleries/components/gallery-detail";

export default async function GalleryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GalleryDetail id={id} />;
}
