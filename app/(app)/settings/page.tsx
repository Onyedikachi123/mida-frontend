"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useTheme } from "next-themes";
import { Loader2, Moon, Sun } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { getCurrentUser } from "@/lib/mock/team";
import { mockDelay } from "@/lib/mock/delay";

const schema = z.object({
  studioName: z.string().min(2, "Enter a studio name"),
  email: z.string().email(),
});

type FormValues = z.infer<typeof schema>;

export default function SettingsPage() {
  const user = getCurrentUser();
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState({
    aiComplete: true,
    galleryViewed: true,
    weeklyDigest: false,
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { studioName: "Amber & Ash Studio", email: user.email },
  });

  async function onSubmit() {
    await mockDelay(500);
    toast.success("Settings saved");
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <PageHeader eyebrow="Settings" title="Studio settings" description="Branding, notifications, and workspace defaults." />

      <SectionCard title="Studio details">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="studioName">Studio name</Label>
            <Input id="studioName" {...register("studioName")} />
            {errors.studioName && <p className="text-xs text-destructive">{errors.studioName.message}</p>}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Billing email</Label>
            <Input id="email" type="email" {...register("email")} />
            {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
          </div>
          <Button type="submit" className="glow-ring w-fit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="size-4 animate-spin" />}
            Save changes
          </Button>
        </form>
      </SectionCard>

      <SectionCard title="Appearance">
        <div className="flex items-center justify-between">
          <Label>Theme</Label>
          <ToggleGroup
            variant="outline"
            size="sm"
            value={[theme ?? "dark"]}
            onValueChange={(v) => v[0] && setTheme(v[0])}
          >
            <ToggleGroupItem value="light">
              <Sun data-icon="inline-start" />
              Light
            </ToggleGroupItem>
            <ToggleGroupItem value="dark">
              <Moon data-icon="inline-start" />
              Dark
            </ToggleGroupItem>
            <ToggleGroupItem value="system">System</ToggleGroupItem>
          </ToggleGroup>
        </div>
      </SectionCard>

      <SectionCard title="Notifications">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <Label>AI job completed</Label>
              <span className="text-xs text-muted-foreground">Culling, retouching, and export finish alerts</span>
            </div>
            <Switch
              checked={notifications.aiComplete}
              onCheckedChange={(v) => setNotifications((n) => ({ ...n, aiComplete: v }))}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <Label>Gallery viewed by client</Label>
              <span className="text-xs text-muted-foreground">Get notified the moment a client opens a gallery</span>
            </div>
            <Switch
              checked={notifications.galleryViewed}
              onCheckedChange={(v) => setNotifications((n) => ({ ...n, galleryViewed: v }))}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <Label>Weekly digest</Label>
              <span className="text-xs text-muted-foreground">A summary of studio activity every Monday</span>
            </div>
            <Switch
              checked={notifications.weeklyDigest}
              onCheckedChange={(v) => setNotifications((n) => ({ ...n, weeklyDigest: v }))}
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard title="Danger zone" className="border-destructive/30">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-foreground">Delete workspace</span>
            <span className="text-xs text-muted-foreground">
              Permanently removes all projects, galleries, and billing history.
            </span>
          </div>
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="destructive" />}>Delete workspace</AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this workspace?</AlertDialogTitle>
                <AlertDialogDescription>
                  This cannot be undone. All projects, galleries, and presets will be permanently deleted.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => toast.error("This is a prototype — workspace deletion is disabled")}
                >
                  Delete workspace
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </SectionCard>
    </div>
  );
}
