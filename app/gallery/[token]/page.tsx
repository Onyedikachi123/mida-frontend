import { PublicGalleryView } from "@/features/galleries/components/public-gallery-view";

export default async function PublicGalleryPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <PublicGalleryView token={token} />;
}
