import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchPresets, generateStylePreset } from "@/features/presets/services/presets-service";

export function usePresets() {
  return useQuery({ queryKey: ["presets"], queryFn: fetchPresets });
}

export function useGeneratePreset() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (projectName: string) => generateStylePreset(projectName),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["presets"] });
    },
  });
}
