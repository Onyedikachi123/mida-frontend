"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Mail, UserPlus } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getTeamMembers } from "@/lib/mock/team";
import { formatRelativeTime } from "@/lib/format";
import type { TeamMember } from "@/lib/types";

const ROLE_LABEL: Record<TeamMember["role"], string> = {
  owner: "Owner",
  editor: "Editor",
  viewer: "Viewer",
};

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>(() => getTeamMembers());
  const [inviteOpen, setInviteOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<TeamMember["role"]>("editor");

  function handleInvite() {
    if (!email.trim()) return;
    const member: TeamMember = {
      id: `member-invited-${Date.now()}`,
      name: email.split("@")[0],
      email,
      role,
      avatarSeed: `avatar-invited-${Date.now()}`,
      status: "invited",
      lastActive: new Date().toISOString(),
    };
    setMembers((prev) => [...prev, member]);
    toast.success("Invitation sent", { description: email });
    setInviteOpen(false);
    setEmail("");
  }

  function changeRole(id: string, newRole: TeamMember["role"]) {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role: newRole } : m)));
    toast.message("Role updated");
  }

  function removeMember(id: string) {
    setMembers((prev) => prev.filter((m) => m.id !== id));
    toast.message("Member removed from workspace");
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5">
      <PageHeader
        eyebrow="Team"
        title="Studio workspace"
        description="Manage who has access to your projects and what they can do."
        actions={
          <Button className="glow-ring" onClick={() => setInviteOpen(true)}>
            <UserPlus data-icon="inline-start" />
            Invite member
          </Button>
        }
      />

      <div className="surface-card divide-y divide-border/60 rounded-2xl">
        {members.map((member) => (
          <div key={member.id} className="flex items-center gap-3 p-4">
            <Avatar>
              <AvatarImage src={`https://i.pravatar.cc/150?u=${member.avatarSeed}`} alt={member.name} />
              <AvatarFallback>{member.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-medium text-foreground">{member.name}</span>
              <span className="truncate text-xs text-muted-foreground">{member.email}</span>
            </div>
            <Badge variant={member.status === "invited" ? "outline" : "secondary"}>
              {member.status === "invited" ? "Invited" : "Active"}
            </Badge>
            <span className="hidden w-32 shrink-0 text-xs text-muted-foreground sm:block">
              {member.status === "active" ? `Active ${formatRelativeTime(member.lastActive)}` : "Pending"}
            </span>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" size="sm" disabled={member.role === "owner"} />}>
                {ROLE_LABEL[member.role]}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => changeRole(member.id, "editor")}>Editor</DropdownMenuItem>
                <DropdownMenuItem onClick={() => changeRole(member.id, "viewer")}>Viewer</DropdownMenuItem>
                <DropdownMenuItem variant="destructive" onClick={() => removeMember(member.id)}>
                  Remove from workspace
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ))}
      </div>

      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Invite a team member</DialogTitle>
            <DialogDescription>They&apos;ll get an email invite to join your workspace.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <Label>Email</Label>
              <div className="flex items-center gap-2">
                <Mail className="size-4 text-muted-foreground" />
                <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="editor@studio.com" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label>Role</Label>
              <Select value={role} onValueChange={(v) => v && setRole(v as TeamMember["role"])}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="editor">Editor</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button className="glow-ring" onClick={handleInvite}>
              Send invite
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
