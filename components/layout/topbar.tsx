"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import {
  Aperture,
  Bell,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Sparkles,
  Sun,
  User,
} from "lucide-react";
import { NAV_SECTIONS, UTILITY_NAV } from "@/features/shell/nav-config";
import { useShellStore } from "@/features/shell/shell-store";
import { getCurrentUser } from "@/lib/mock/team";
import { getNotifications } from "@/lib/mock/notifications";
import { getAiActivity } from "@/lib/mock/ai-activity";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function Topbar() {
  const { theme, setTheme } = useTheme();
  const setCommandPaletteOpen = useShellStore((s) => s.setCommandPaletteOpen);
  const user = getCurrentUser();
  const unreadCount = getNotifications().filter((n) => !n.read).length;
  const runningJobs = getAiActivity().filter((a) => a.status === "processing").length;

  return (
    <header className="glass-panel sticky top-3 z-40 mx-3 mt-3 flex h-14 items-center gap-3 rounded-2xl px-4">
      <Sheet>
        <SheetTrigger
          render={
            <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label="Open menu" />
          }
        >
          <Menu />
        </SheetTrigger>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="border-b border-border/60">
            <SheetTitle className="flex items-center gap-2">
              <Aperture className="size-4 text-primary-dark" />
              Mida.ai
            </SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col gap-4 overflow-y-auto p-3">
            {NAV_SECTIONS.map((section) => (
              <div key={section.label} className="flex flex-col gap-1">
                <span className="px-2 pb-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                  {section.label}
                </span>
                {section.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-foreground/80 hover:bg-accent"
                  >
                    <item.icon className="size-4" />
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="flex flex-col gap-1 border-t border-border/60 pt-3">
              {UTILITY_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-foreground/80 hover:bg-accent"
                >
                  <item.icon className="size-4" />
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </SheetContent>
      </Sheet>

      <button
        onClick={() => setCommandPaletteOpen(true)}
        className="flex h-8 flex-1 max-w-sm items-center gap-2 rounded-xl border border-border/60 bg-background/50 px-3 text-sm text-muted-foreground backdrop-blur-sm transition-all duration-(--duration-fast) ease-(--ease-glass) hover:border-border hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <Search className="size-3.5" />
        <span className="flex-1 text-left">Search projects, presets…</span>
        <kbd className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
          ⌘K
        </kbd>
      </button>

      <div
        className={cn(
          "hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium sm:inline-flex",
          runningJobs > 0
            ? "bg-primary/10 text-primary-dark"
            : "bg-muted text-muted-foreground",
        )}
      >
        <Sparkles className={cn("size-3.5", runningJobs > 0 && "animate-pulse")} />
        {runningJobs > 0 ? `AI: ${runningJobs} running` : "AI: Idle"}
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          <Sun className="hidden size-4 dark:block" />
          <Moon className="block size-4 dark:hidden" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="relative"
                aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ""}`}
              />
            }
          >
            <Bell className="size-4" />
            {unreadCount > 0 && (
              <Badge className="absolute -top-1 -right-1 h-4 min-w-4 justify-center rounded-full px-1 text-[10px]">
                {unreadCount}
              </Badge>
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {getNotifications()
                .slice(0, 5)
                .map((n) => (
                  <DropdownMenuItem key={n.id} className="flex-col items-start gap-0.5 whitespace-normal">
                    <span className="font-medium text-foreground">{n.title}</span>
                    <span className="text-xs text-muted-foreground">{n.body}</span>
                  </DropdownMenuItem>
                ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem render={<Link href="/notifications" />}>
                View all notifications
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger render={<button className="ml-1 rounded-full" aria-label="Account menu" />}>
            <Avatar size="sm">
              <AvatarImage src={`https://i.pravatar.cc/150?u=${user.avatarSeed}`} alt={user.name} />
              <AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel className="flex flex-col gap-0.5">
                <span className="text-sm font-medium text-foreground">{user.name}</span>
                <span className="text-xs font-normal text-muted-foreground">{user.email}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem render={<Link href="/profile" />}>
                <User />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem render={<Link href="/settings" />}>
                <Settings />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem render={<Link href="/" />} variant="destructive">
                <LogOut />
                Log out
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
