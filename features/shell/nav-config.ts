import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BarChart3,
  Bell,
  CreditCard,
  Download,
  FolderKanban,
  GalleryHorizontalEnd,
  LayoutDashboard,
  Layers,
  LifeBuoy,
  Palette,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UploadCloud,
  Users,
  Wand2,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badgeCount?: number;
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export const NAV_SECTIONS: NavSection[] = [
  {
    label: "Workspace",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { label: "Import", href: "/import", icon: UploadCloud },
      { label: "AI Culling", href: "/culling", icon: Sparkles },
      { label: "Projects", href: "/projects", icon: FolderKanban },
    ],
  },
  {
    label: "Create",
    items: [
      { label: "Presets", href: "/presets", icon: SlidersHorizontal },
      { label: "LUTs", href: "/luts", icon: Palette },
      { label: "Photoshop Actions", href: "/actions", icon: Wand2 },
      { label: "Batch Editing", href: "/batch", icon: Layers },
    ],
  },
  {
    label: "Deliver",
    items: [
      { label: "Exports", href: "/exports", icon: Download },
      { label: "Client Galleries", href: "/galleries", icon: GalleryHorizontalEnd },
    ],
  },
  {
    label: "Studio",
    items: [
      { label: "Team", href: "/team", icon: Users },
      { label: "Analytics", href: "/analytics", icon: BarChart3 },
      { label: "AI Activity", href: "/ai-activity", icon: Activity },
      { label: "Admin", href: "/admin", icon: ShieldCheck },
    ],
  },
];

export const UTILITY_NAV: NavItem[] = [
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Billing", href: "/billing", icon: CreditCard },
  { label: "Settings", href: "/settings", icon: Settings },
  { label: "Help", href: "/help", icon: LifeBuoy },
];
