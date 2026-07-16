import { seededRng } from "./rng";
import { getProjects } from "./projects";
import type { AppNotification, NotificationKind } from "@/lib/types";

const TEMPLATES: Array<{ kind: NotificationKind; title: string; body: (p: string) => string }> = [
  {
    kind: "ai-complete",
    title: "AI culling finished",
    body: (p) => `Culling complete for ${p} — recommendations are ready to review.`,
  },
  {
    kind: "gallery-viewed",
    title: "Client viewed gallery",
    body: (p) => `A client opened the delivery gallery for ${p}.`,
  },
  {
    kind: "export-complete",
    title: "Export finished",
    body: (p) => `Batch export for ${p} finished and is ready to download.`,
  },
  {
    kind: "team-invite",
    title: "Team member joined",
    body: () => `An editor accepted your workspace invitation.`,
  },
  {
    kind: "billing",
    title: "Invoice paid",
    body: () => `Your Studio plan invoice was paid successfully.`,
  },
];

function buildNotifications(): AppNotification[] {
  const rng = seededRng("notifications");
  const projects = getProjects();
  return Array.from({ length: 18 }, (_, i) => {
    const template = rng.pick(TEMPLATES);
    const project = rng.pick(projects);
    return {
      id: `notif-${i}`,
      kind: template.kind,
      title: template.title,
      body: template.body(project.name),
      createdAt: new Date(Date.now() - rng.int(0, 20) * 3_600_000 - i * 1_400_000).toISOString(),
      read: i > 4,
    } satisfies AppNotification;
  });
}

let cache: AppNotification[] | null = null;

export function getNotifications(): AppNotification[] {
  if (!cache) cache = buildNotifications();
  return cache;
}
