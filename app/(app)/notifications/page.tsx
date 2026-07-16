"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Bell, CheckCheck, CreditCard, Eye, Sparkles, UploadCloud, UserPlus } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { getNotifications } from "@/lib/mock/notifications";
import { formatRelativeTime } from "@/lib/format";
import type { AppNotification, NotificationKind } from "@/lib/types";
import { cn } from "@/lib/utils";

const KIND_ICON: Record<NotificationKind, typeof Bell> = {
  "ai-complete": Sparkles,
  "gallery-viewed": Eye,
  "export-complete": UploadCloud,
  "team-invite": UserPlus,
  billing: CreditCard,
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<AppNotification[]>(() => getNotifications());
  const unreadCount = notifications.filter((n) => !n.read).length;

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success("All notifications marked as read");
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5">
      <PageHeader
        eyebrow="Notifications"
        title="Notifications"
        description={unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up"}
        actions={
          unreadCount > 0 ? (
            <Button variant="outline" onClick={markAllRead}>
              <CheckCheck data-icon="inline-start" />
              Mark all read
            </Button>
          ) : undefined
        }
      />

      {notifications.length === 0 ? (
        <EmptyState icon={Bell} title="No notifications" description="You'll see AI, gallery, and billing updates here." />
      ) : (
        <div className="surface-card divide-y divide-border/60 rounded-2xl">
          {notifications.map((n) => {
            const Icon = KIND_ICON[n.kind];
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => setNotifications((prev) => prev.map((p) => (p.id === n.id ? { ...p, read: true } : p)))}
                className={cn(
                  "flex w-full items-start gap-3 p-4 text-left outline-none focus-visible:bg-muted/60",
                  !n.read && "bg-primary/5",
                )}
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary-dark">
                  <Icon className="size-4" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">{n.title}</span>
                  <span className="text-sm text-muted-foreground">{n.body}</span>
                  <span className="text-xs text-muted-foreground/70">{formatRelativeTime(n.createdAt)}</span>
                </div>
                {!n.read && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
