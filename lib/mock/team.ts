import { seededRng } from "./rng";
import { PHOTOGRAPHER_NAMES } from "./constants";
import type { TeamMember } from "@/lib/types";

const ROLES: TeamMember["role"][] = ["owner", "editor", "editor", "viewer"];

function buildTeam(): TeamMember[] {
  return PHOTOGRAPHER_NAMES.map((name, i) => {
    const rng = seededRng(`team:${name}`);
    const slug = name.toLowerCase().replace(/\s+/g, ".");
    return {
      id: `member-${i}`,
      name,
      email: `${slug}@amberandash.studio`,
      role: i === 0 ? "owner" : rng.pick(ROLES),
      avatarSeed: `avatar-${i}`,
      status: rng.bool(0.85) ? "active" : "invited",
      lastActive: new Date(Date.now() - rng.int(0, 96) * 3_600_000).toISOString(),
    } satisfies TeamMember;
  });
}

let cache: TeamMember[] | null = null;

export function getTeamMembers(): TeamMember[] {
  if (!cache) cache = buildTeam();
  return cache;
}

export function getCurrentUser(): TeamMember {
  return getTeamMembers()[0];
}
