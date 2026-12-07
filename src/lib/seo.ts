import { PROFILE, type Project } from "./data";

export const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-tan-three-15.vercel.app",
);
export const HOME_TITLE = `${PROFILE.name} | Full-Stack Engineer & Cybersecurity`;
export const HOME_DESCRIPTION =
  "Sudip Koirala is a full-stack engineer in Irving, Texas, building web applications, security tools, and AI automation. Explore his projects and cybersecurity homelab.";

const slugs: Record<string, string> = {
  fifa: "fifa-tournament-manager",
  encryption: "file-encryption-tool",
  "secure-auth": "secure-auth-web-app",
  "nepal-imports": "nepal-import-analytics",
  openclaw: "openclaw-ai-agent",
};

export function projectSlug(project: Project) {
  return slugs[project.id] ?? project.id;
}

export function projectPath(project: Project) {
  return `/work/${projectSlug(project)}`;
}
