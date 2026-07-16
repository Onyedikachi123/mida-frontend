import { seededRng } from "./rng";
import type { Invoice } from "@/lib/types";

export interface PlanDefinition {
  id: "free" | "creator" | "professional" | "studio";
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  description: string;
  imageCredits: string;
  features: string[];
}

export const PLANS: PlanDefinition[] = [
  {
    id: "free",
    name: "Free Trial",
    monthlyPrice: 0,
    annualPrice: 0,
    description: "Try the full pipeline on your first shoot.",
    imageCredits: "500 images, one-time",
    features: [
      "AI culling & scoring",
      "Basic retouching",
      "1 client gallery",
      "Community support",
    ],
  },
  {
    id: "creator",
    name: "Creator",
    monthlyPrice: 8,
    annualPrice: 6,
    description: "For solo photographers shooting a few sessions a month.",
    imageCredits: "5,000 images / month",
    features: [
      "Everything in Free",
      "Preset library access",
      "Unlimited client galleries",
      "Email support",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    monthlyPrice: 25,
    annualPrice: 19,
    description: "For full-time studios delivering every week.",
    imageCredits: "25,000 images / month",
    features: [
      "Everything in Creator",
      "AI preset learning",
      "LUT & Photoshop action support",
      "Priority support",
    ],
  },
  {
    id: "studio",
    name: "Studio",
    monthlyPrice: 79,
    annualPrice: 63,
    description: "For teams with multiple editors and shooters.",
    imageCredits: "Unlimited images",
    features: [
      "Everything in Professional",
      "Team collaboration & roles",
      "Approval workflows",
      "Dedicated success manager",
    ],
  },
];

function buildInvoices(): Invoice[] {
  const rng = seededRng("invoices");
  return Array.from({ length: 8 }, (_, i) => ({
    id: `inv-${1000 + i}`,
    date: new Date(Date.now() - i * 30 * 86_400_000).toISOString(),
    amount: 79,
    status: i === 0 && rng.bool(0.15) ? "pending" : "paid",
    plan: "Studio (annual)",
  }));
}

let cache: Invoice[] | null = null;

export function getInvoices(): Invoice[] {
  if (!cache) cache = buildInvoices();
  return cache;
}
