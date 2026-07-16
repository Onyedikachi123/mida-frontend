"use client";

import Link from "next/link";
import { Clock3, Eye, FolderKanban, Images, Sparkles, UploadCloud } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { SectionCard } from "@/components/common/section-card";
import { StatRowSkeleton, GridSkeleton } from "@/components/common/skeletons";
import { ErrorState } from "@/components/common/error-state";
import { buttonVariants } from "@/components/ui/button";
import { ProjectCard } from "@/features/projects/components/project-card";
import { ActivityChart } from "@/features/dashboard/components/activity-chart";
import { AiActivityFeed } from "@/features/dashboard/components/ai-activity-feed";
import { useDashboardOverview } from "@/features/dashboard/hooks/use-dashboard-overview";
import { getCurrentUser } from "@/lib/mock/team";
import { formatNumber } from "@/lib/format";

export default function DashboardPage() {
  const { data, isPending, isError, refetch } = useDashboardOverview();
  const user = getCurrentUser();
  const firstName = user.name.split(" ")[0];

  return (
    <div className="mx-auto flex max-w-6xl flex-col">
      <PageHeader
        eyebrow="Dashboard"
        title={`Good to see you, ${firstName}`}
        description="Here's what's moving across your studio today."
        actions={
          <>
            <Link href="/galleries" className={buttonVariants({ variant: "outline" })}>
              New gallery
            </Link>
            <Link href="/import" className={buttonVariants({ className: "glow-ring" })}>
              <UploadCloud data-icon="inline-start" />
              Import photos
            </Link>
          </>
        }
      />

      {isPending && (
        <div className="flex flex-col gap-6">
          <StatRowSkeleton />
          <GridSkeleton count={4} />
        </div>
      )}

      {isError && <ErrorState onRetry={() => refetch()} />}

      {data && (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <StatCard
              label="Active projects"
              value={String(data.stats.activeProjects)}
              icon={FolderKanban}
              trend={{ value: "+2 this week", direction: "up" }}
            />
            <StatCard
              label="Images culled (14d)"
              value={formatNumber(data.stats.imagesCulledThisMonth)}
              icon={Images}
              trend={{ value: "+18% vs prior", direction: "up" }}
            />
            <StatCard
              label="Gallery views"
              value={formatNumber(data.stats.galleriesViewed)}
              icon={Eye}
              trend={{ value: "+6% vs prior", direction: "up" }}
            />
            <StatCard
              label="AI hours saved"
              value={`${formatNumber(data.stats.aiHoursSaved)}h`}
              icon={Clock3}
              trend={{ value: "cumulative", direction: "up" }}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="flex flex-col gap-6 lg:col-span-2">
              <SectionCard title="Processing activity" description="Images scored and edited over the last 14 days.">
                <ActivityChart data={data.series} />
              </SectionCard>

              <SectionCard
                title="Recent projects"
                description="Jump back into an active shoot."
                action={
                  <Link href="/projects" className={buttonVariants({ variant: "ghost", size: "sm" })}>
                    View all
                  </Link>
                }
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  {data.recentProjects.slice(0, 4).map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </SectionCard>
            </div>

            <div className="flex flex-col gap-6">
              <SectionCard
                title="AI activity"
                description="What Mida.ai has been running."
                action={
                  <Link href="/ai-activity" className={buttonVariants({ variant: "ghost", size: "sm" })}>
                    View all
                  </Link>
                }
              >
                <AiActivityFeed entries={data.activity} />
              </SectionCard>

              <SectionCard title="Quick actions">
                <div className="flex flex-col gap-2">
                  <Link href="/culling" className={buttonVariants({ variant: "outline", className: "justify-start" })}>
                    <Sparkles data-icon="inline-start" />
                    Run AI culling
                  </Link>
                  <Link href="/presets" className={buttonVariants({ variant: "outline", className: "justify-start" })}>
                    <Images data-icon="inline-start" />
                    Browse presets
                  </Link>
                  <Link href="/galleries" className={buttonVariants({ variant: "outline", className: "justify-start" })}>
                    <Eye data-icon="inline-start" />
                    Share a gallery
                  </Link>
                </div>
              </SectionCard>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
