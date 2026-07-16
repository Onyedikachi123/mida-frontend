import { seededRng } from "@/lib/mock/rng";
import { formatDate } from "@/lib/format";

export interface TurnaroundPoint {
  week: string;
  hours: number;
}

export function getTurnaroundTrend(): TurnaroundPoint[] {
  const rng = seededRng("analytics-turnaround");
  return Array.from({ length: 12 }, (_, i) => {
    const date = new Date(Date.now() - (11 - i) * 7 * 86_400_000);
    const decay = 42 - i * 2.6;
    return {
      week: formatDate(date.toISOString(), "MMM D"),
      hours: Math.max(3, Math.round(decay + rng.float(-2, 2))),
    };
  });
}
