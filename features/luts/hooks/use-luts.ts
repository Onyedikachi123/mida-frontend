import { useQuery } from "@tanstack/react-query";
import { fetchLuts } from "@/features/luts/services/luts-service";

export function useLuts() {
  return useQuery({ queryKey: ["luts"], queryFn: fetchLuts });
}
