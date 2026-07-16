import { useQuery } from "@tanstack/react-query";
import { fetchProject, fetchProjectImages } from "@/lib/services/catalog-service";

export function useEditorProject(projectId: string | undefined) {
  return useQuery({
    queryKey: ["editor", "project", projectId],
    queryFn: () => fetchProject(projectId as string),
    enabled: !!projectId,
  });
}

export function useEditorImages(projectId: string | undefined) {
  return useQuery({
    queryKey: ["editor", "images", projectId],
    queryFn: () => fetchProjectImages(projectId as string),
    enabled: !!projectId,
  });
}
