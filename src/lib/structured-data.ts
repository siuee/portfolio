import { EDUCATION, PROFILE, SKILLS, type Project } from "./data";
import { HOMELAB_META, HOMELAB_PATH, projectMeta, projectPath, SITE_URL } from "./seo";

const abs = (path: string) => new URL(path, SITE_URL).href;

/** Every value here is also visible on the home page. */
export const person = {
  "@type": "Person",
  "@id": abs("/#sudip-koirala"),
  name: PROFILE.name,
  url: abs("/"),
  image: abs("/portrait-bust.webp"),
  jobTitle: PROFILE.role,
  address: { "@type": "PostalAddress", addressLocality: "Irving", addressRegion: "TX", addressCountry: "US" },
  alumniOf: EDUCATION.map((e) => ({ "@type": "CollegeOrUniversity", name: e.place })),
  knowsAbout: SKILLS.filter((s) => s.listedUnder).map((s) => s.name),
  sameAs: [PROFILE.github, PROFILE.linkedin],
};

export const website = {
  "@type": "WebSite",
  "@id": abs("/#website"),
  name: PROFILE.name,
  url: abs("/"),
  inLanguage: "en",
  publisher: { "@id": person["@id"] },
};

export function projectSchema(project: Project) {
  const url = abs(projectPath(project));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": project.github ? "SoftwareSourceCode" : "CreativeWork",
        "@id": `${url}#project`,
        name: project.title,
        url,
        mainEntityOfPage: url,
        description: projectMeta(project).description,
        author: person,
        isPartOf: website,
        ...(project.github && { codeRepository: project.github }),
        ...(project.live && { sameAs: project.live }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: PROFILE.name, item: abs("/") },
          { "@type": "ListItem", position: 2, name: project.title, item: url },
        ],
      },
    ],
  };
}

export function homelabSchema() {
  const url = abs(HOMELAB_PATH);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline: "Cybersecurity homelab projects",
        url,
        mainEntityOfPage: url,
        description: HOMELAB_META.description,
        image: abs("/og.jpg"),
        inLanguage: "en",
        author: person,
        isPartOf: website,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: PROFILE.name, item: abs("/") },
          { "@type": "ListItem", position: 2, name: "Cybersecurity homelab", item: url },
        ],
      },
    ],
  };
}

export function jsonLd(value: object) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
