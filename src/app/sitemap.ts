import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/data";
import { projectPath, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...PROJECTS.map(projectPath)].map((path) => ({
    url: new URL(path, SITE_URL).href,
  }));
}
