import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createGallery,
  fetchGalleries,
  fetchGalleryDetail,
  fetchPublicGallery,
  toggleFavorite,
} from "@/features/galleries/services/galleries-service";

export function useGalleries() {
  return useQuery({ queryKey: ["galleries"], queryFn: fetchGalleries });
}

export function useGalleryDetail(id: string | undefined) {
  return useQuery({
    queryKey: ["galleries", id],
    queryFn: () => fetchGalleryDetail(id as string),
    enabled: !!id,
  });
}

export function usePublicGallery(token: string | undefined) {
  return useQuery({
    queryKey: ["public-gallery", token],
    queryFn: () => fetchPublicGallery(token as string),
    enabled: !!token,
  });
}

export function useCreateGallery() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ projectId, title }: { projectId: string; title: string }) => createGallery(projectId, title),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["galleries"] });
    },
  });
}

export function useToggleFavorite(token: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (imageId: string) => toggleFavorite(token, imageId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["public-gallery", token] });
      queryClient.invalidateQueries({ queryKey: ["galleries"] });
    },
  });
}
