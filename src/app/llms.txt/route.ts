import { HOMELABS, PROFILE, PROJECTS } from "@/lib/data";
import { HOME_DESCRIPTION, HOMELAB_PATH, projectMeta, projectPath, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/** /llms.txt (llmstxt.org): a plain Markdown map of the site for AI assistants. */
export function GET() {
  const url = (path: string) => new URL(path, SITE_URL).href;
  const body = [
    `# ${PROFILE.name}`,
    "",
    `> ${HOME_DESCRIPTION}`,
    "",
    "## Projects",
    "",
    ...PROJECTS.map((p) => `- [${p.title}](${url(projectPath(p))}): ${projectMeta(p).description}`),
    "",
    "## Security homelab",
    "",
    ...HOMELABS.map((h) => `- [${h.title}](${url(`${HOMELAB_PATH}#${h.id}`)}): ${h.highlights[0]}`),
    "",
    "## Profile",
    "",
    `- [Resume](${url(PROFILE.resume)}): PDF`,
    `- [GitHub](${PROFILE.github}): source code`,
    `- [LinkedIn](${PROFILE.linkedin}): work history`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
