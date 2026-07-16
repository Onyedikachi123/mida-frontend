"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Camera, FolderKanban, GalleryHorizontalEnd, Loader2 } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { StatCard } from "@/components/common/stat-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getCurrentUser } from "@/lib/mock/team";
import { getProjects } from "@/lib/mock/projects";
import { getGalleries } from "@/lib/mock/galleries";
import { formatDate } from "@/lib/format";
import { mockDelay } from "@/lib/mock/delay";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
});

export default function ProfilePage() {
  const user = getCurrentUser();
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { name: user.name, email: user.email },
  });

  async function onSubmit() {
    await mockDelay(500);
    toast.success("Profile updated");
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <PageHeader eyebrow="Profile" title="Your profile" description="How you appear across your studio workspace." />

      <div className="grid grid-cols-3 gap-3">
        <StatCard label="Projects" value={String(getProjects().length)} icon={FolderKanban} />
        <StatCard label="Galleries sent" value={String(getGalleries().length)} icon={GalleryHorizontalEnd} />
        <StatCard label="Member since" value={formatDate(user.lastActive, "MMM YYYY")} icon={Camera} />
      </div>

      <SectionCard title="Personal information">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <Avatar size="lg">
              <AvatarImage src={`https://i.pravatar.cc/150?u=${user.avatarSeed}`} alt={user.name} />
              <AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <Button variant="outline" size="sm" onClick={() => toast.message("Photo upload — choose a new avatar")}>
              <Camera data-icon="inline-start" />
              Change photo
            </Button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" {...register("name")} />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register("email")} />
            </div>
            <Button type="submit" className="glow-ring w-fit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="size-4 animate-spin" />}
              Save profile
            </Button>
          </form>
        </div>
      </SectionCard>
    </div>
  );
}
