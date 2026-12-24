import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/data";
import { HOMELAB_PATH, projectPath, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", HOMELAB_PATH, ...PROJECTS.map(projectPath)].map((path) => ({
    url: new URL(path, SITE_URL).href,
  }));
}
