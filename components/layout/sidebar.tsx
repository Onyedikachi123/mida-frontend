"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Aperture, ChevronsLeft } from "lucide-react";
import { NAV_SECTIONS, UTILITY_NAV } from "@/features/shell/nav-config";
import { useShellStore } from "@/features/shell/shell-store";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { GlassPanel } from "@/components/glass";

const navItemClass = (active: boolean) =>
  cn(
    "group relative flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-sm font-medium transition-all duration-(--duration-fast) ease-(--ease-glass) hover:translate-x-0.5",
    active
      ? "text-sidebar-accent-foreground"
      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
  );

export function Sidebar() {
  const pathname = usePathname();
  const collapsed = useShellStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useShellStore((s) => s.toggleSidebar);

  return (
    <GlassPanel
      as="aside"
      animate={{ width: collapsed ? 72 : 252 }}
      transition={{ type: "spring", stiffness: 300, damping: 32 }}
      className="sticky top-3 my-3 ml-3 hidden h-[calc(100dvh-1.5rem)] shrink-0 flex-col overflow-hidden rounded-2xl md:flex"
    >
      <div className="flex h-14 items-center gap-2 border-b border-sidebar-border/60 px-4">
        <Link href="/dashboard" className="flex items-center gap-2 overflow-hidden">
          <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[var(--shadow-glass-1)]">
            <Aperture className="size-4" />
          </div>
          {!collapsed && (
            <span className="font-heading text-sm font-semibold tracking-tight whitespace-nowrap text-sidebar-foreground">
              Mida.ai
            </span>
          )}
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-5 overflow-x-hidden overflow-y-auto px-3 py-4">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label} className="flex flex-col gap-1">
            {!collapsed && (
              <span className="px-2 pb-1 text-[10px] font-semibold tracking-wider text-sidebar-foreground/45 uppercase">
                {section.label}
              </span>
            )}
            {section.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const link = (
                <Link href={item.href} className={navItemClass(active)}>
                  {active && (
                    <motion.span
                      layoutId="sidebar-active-pill"
                      className="absolute inset-0 rounded-xl border-l-2 border-primary bg-primary/10 shadow-[inset_0_0_0_1px_color-mix(in_oklch,var(--primary),transparent_75%)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <item.icon className={cn("relative size-4 shrink-0", active && "text-primary-dark")} />
                  {!collapsed && <span className="relative truncate">{item.label}</span>}
                </Link>
              );
              return collapsed ? (
                <Tooltip key={item.href}>
                  <TooltipTrigger render={link} />
                  <TooltipContent side="right">{item.label}</TooltipContent>
                </Tooltip>
              ) : (
                <div key={item.href}>{link}</div>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="flex flex-col gap-1 border-t border-sidebar-border/60 px-3 py-3">
        {UTILITY_NAV.map((item) => {
          const active = pathname === item.href;
          const link = (
            <Link href={item.href} className={navItemClass(active)}>
              {active && (
                <motion.span
                  layoutId="sidebar-active-pill"
                  className="absolute inset-0 rounded-xl border-l-2 border-primary bg-primary/10 shadow-[inset_0_0_0_1px_color-mix(in_oklch,var(--primary),transparent_75%)]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <item.icon className={cn("relative size-4 shrink-0", active && "text-primary-dark")} />
              {!collapsed && <span className="relative truncate">{item.label}</span>}
            </Link>
          );
          return collapsed ? (
            <Tooltip key={item.href}>
              <TooltipTrigger render={link} />
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
          ) : (
            <div key={item.href}>{link}</div>
          );
        })}
        <button
          onClick={toggleSidebar}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="mt-1 flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-sm font-medium text-sidebar-foreground/50 transition-colors hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
        >
          <ChevronsLeft
            className={cn(
              "size-4 shrink-0 transition-transform duration-(--duration-base) ease-(--ease-glass)",
              collapsed && "rotate-180",
            )}
          />
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </GlassPanel>
  );
}
