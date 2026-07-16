import { seededRng } from "@/lib/mock/rng";
import { getProjects } from "@/lib/mock/projects";
import { getAiActivity } from "@/lib/mock/ai-activity";
import { getGalleries } from "@/lib/mock/galleries";
import { mockDelay } from "@/lib/mock/delay";
import { formatDate } from "@/lib/format";

export interface DashboardSeriesPoint {
  date: string;
  images: number;
}

export interface DashboardOverview {
  stats: {
    activeProjects: number;
    imagesCulledThisMonth: number;
    galleriesViewed: number;
    aiHoursSaved: number;
  };
  series: DashboardSeriesPoint[];
  recentProjects: ReturnType<typeof getProjects>;
  activity: ReturnType<typeof getAiActivity>;
}

export async function fetchDashboardOverview(): Promise<DashboardOverview> {
  await mockDelay(500);

  const rng = seededRng("dashboard-series");
  const projects = getProjects();
  const galleries = getGalleries();
  const activity = getAiActivity();

  const series: DashboardSeriesPoint[] = Array.from({ length: 14 }, (_, i) => {
    const date = new Date(Date.now() - (13 - i) * 86_400_000);
    return {
      date: formatDate(date.toISOString(), "MMM D"),
      images: rng.int(180, 2400),
    };
  });

  const imagesCulledThisMonth = series.reduce((sum, p) => sum + p.images, 0);

  return {
    stats: {
      activeProjects: projects.filter((p) => p.status !== "delivered").length,
      imagesCulledThisMonth,
      galleriesViewed: galleries.reduce((sum, g) => sum + g.viewCount, 0),
      aiHoursSaved: Math.round(imagesCulledThisMonth / 45),
    },
    series,
    recentProjects: [...projects].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    ),
    activity,
  };
}
