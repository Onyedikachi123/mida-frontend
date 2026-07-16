"use client";

import { toast } from "sonner";
import { ShieldCheck, UserCog } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { StatCard } from "@/components/common/stat-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { getTeamMembers } from "@/lib/mock/team";
import { getAiActivity } from "@/lib/mock/ai-activity";
import { getNotifications } from "@/lib/mock/notifications";
import { formatRelativeTime } from "@/lib/format";

export default function AdminPage() {
  const members = getTeamMembers();
  const auditEntries = [
    ...getAiActivity().slice(0, 4).map((a) => ({ id: a.id, label: `Ran ${a.action}`, at: a.createdAt })),
    ...getNotifications().slice(0, 4).map((n) => ({ id: n.id, label: n.title, at: n.createdAt })),
  ].sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-6">
      <PageHeader
        eyebrow="Admin"
        title="Workspace administration"
        description="Security, access control, and audit visibility for your studio."
      />

      <div className="grid grid-cols-3 gap-3">
        <StatCard label="Team members" value={String(members.length)} icon={UserCog} />
        <StatCard label="Roles enforced" value="3" icon={ShieldCheck} />
        <StatCard label="Audit events (7d)" value={String(auditEntries.length)} icon={ShieldCheck} />
      </div>

      <SectionCard title="Security policies">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">Require approval before delivery</span>
              <span className="text-xs text-muted-foreground">Galleries must be approved by an owner before sharing</span>
            </div>
            <Switch defaultChecked onCheckedChange={() => toast.message("Approval workflow updated")} />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">Enforce 2FA for editors</span>
              <span className="text-xs text-muted-foreground">Require two-factor authentication for all editor roles</span>
            </div>
            <Switch onCheckedChange={() => toast.message("Two-factor requirement updated")} />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">Encrypt uploads at rest</span>
              <span className="text-xs text-muted-foreground">End-to-end encryption for all imported RAW files</span>
            </div>
            <Switch defaultChecked disabled />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Role assignments" contentClassName="p-0">
        <div className="divide-y divide-border/60">
          {members.map((member) => (
            <div key={member.id} className="flex items-center gap-3 p-4">
              <Avatar size="sm">
                <AvatarImage src={`https://i.pravatar.cc/150?u=${member.avatarSeed}`} alt={member.name} />
                <AvatarFallback>{member.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <span className="flex-1 truncate text-sm text-foreground">{member.name}</span>
              <Badge variant="outline" className="capitalize">
                {member.role}
              </Badge>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Audit log" description="Recent security-relevant events across the workspace.">
        <ul className="flex flex-col divide-y divide-border/60">
          {auditEntries.map((entry) => (
            <li key={entry.id} className="flex items-center justify-between py-2.5 text-sm first:pt-0 last:pb-0">
              <span className="text-foreground">{entry.label}</span>
              <span className="text-xs text-muted-foreground">{formatRelativeTime(entry.at)}</span>
            </li>
          ))}
        </ul>
      </SectionCard>
    </div>
  );
}
