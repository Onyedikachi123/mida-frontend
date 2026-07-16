import { EditorWorkspace } from "@/features/editor/components/editor-workspace";

export default async function EditorPage({
  params,
}: {
  params: Promise<{ assetId: string }>;
}) {
  const { assetId } = await params;
  return <EditorWorkspace assetId={assetId} />;
}
