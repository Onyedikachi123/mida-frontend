import { useQuery } from "@tanstack/react-query";
import { fetchCullableProjects, fetchProjectImages } from "@/features/culling/services/culling-service";

export function useCullableProjects() {
  return useQuery({ queryKey: ["culling", "projects"], queryFn: fetchCullableProjects });
}

export function useProjectImages(projectId: string | undefined) {
  return useQuery({
    queryKey: ["culling", "images", projectId],
    queryFn: () => fetchProjectImages(projectId as string),
    enabled: !!projectId,
  });
}
