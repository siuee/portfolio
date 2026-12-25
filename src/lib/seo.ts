import { PROFILE, type Project } from "./data";

export const SITE_URL = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-tan-three-15.vercel.app",
);
export const HOME_TITLE = `${PROFILE.name} | Cybersecurity & Full-Stack Portfolio`;
export const HOME_DESCRIPTION =
  "Cybersecurity portfolio of Sudip Koirala, a full-stack engineer in Irving, Texas: security tools, web apps, AI automation and a SOC and AD homelab.";

export const HOMELAB_PATH = "/homelab";
export const HOMELAB_META = {
  title: `Cybersecurity Homelab Projects: SOC & AD | ${PROFILE.name}`,
  description:
    "Cybersecurity homelab projects: a SOC home lab with Wazuh, Splunk and ELK, a GOAD Active Directory lab, malware analysis and a Kerberoasting detection.",
};

const slugs: Record<string, string> = {
  fifa: "fifa-tournament-manager",
  encryption: "file-encryption-tool",
  "secure-auth": "secure-auth-web-app",
  "nepal-imports": "nepal-import-analytics",
  openclaw: "openclaw-ai-agent",
};

/** Search titles (before the name) and descriptions (at most 160 characters) for each case study. */
const projectSeo: Record<string, { title: string; description: string }> = {
  fifa: {
    title: "FIFA Tournament Manager Web App",
    description: "Case study: a web app for running 1v1 and 2v2 FIFA tournaments, with player cards, auto-generated fixtures, form-based odds and Ballon d'Or rankings.",
  },
  encryption: {
    title: "Python File Encryption Tool",
    description: "Case study: a Python file encryption tool that uses AES-256 with RSA key exchange, secure key generation and SHA-256 integrity checks.",
  },
  "secure-auth": {
    title: "Full Stack App with JWT Auth",
    description: "Case study: a full stack app with a Next.js frontend, Node.js backend, JWT authentication, Redis sessions, MySQL storage and rate limiting.",
  },
  "nepal-imports": {
    title: "Nepal Import Analytics",
    description: "Case study: a Next.js platform that shows what Nepal spends on imports by product, with growing guides and pages for all 77 districts.",
  },
  openclaw: {
    title: "OpenClaw AI Agent",
    description: "Case study: an AI agent built with OpenClaw that runs multi-step tasks, uses tools and makes its own decisions to automate workflows.",
  },
  surfacewatch: {
    title: "SurfaceWatch: Attack Surface Tool",
    description: "Case study: SurfaceWatch checks DNS, TLS, web security headers and exposed files on authorized domains and explains each finding with evidence.",
  },
  purplelab: {
    title: "PURPLELAB: Detection Engineering Lab",
    description: "Case study: PURPLELAB is a detection engineering lab where learners write rules, test them on synthetic Sysmon events and export them to Sigma.",
  },
};

export function projectMeta(project: Project) {
  const meta = projectSeo[project.id];
  return {
    title: `${meta?.title ?? project.title} | ${PROFILE.name}`,
    description: meta?.description ?? project.description,
  };
}

export function projectSlug(project: Project) {
  return slugs[project.id] ?? project.id;
}

export function projectPath(project: Project) {
  return `/work/${projectSlug(project)}`;
}
