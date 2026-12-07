import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROFILE, PROJECTS, SKILL_BY_ID } from "@/lib/data";
import { projectPath, projectSlug, SITE_URL } from "@/lib/seo";
import { jsonLd, person } from "@/lib/structured-data";
import styles from "./case-study.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: projectSlug(project) }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => projectSlug(item) === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params);
  const title = `${project.title} | ${PROFILE.name}`;
  const description = project.description.split(/\. /, 1)[0].replace(/\.$/, "") + ".";
  const image = { url: "/og.jpg", width: 1200, height: 630, alt: "Sudip Koirala’s engineering portfolio" };

  return {
    title,
    description,
    alternates: { canonical: projectPath(project) },
    openGraph: {
      type: "article",
      url: projectPath(project),
      siteName: PROFILE.name,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    url: new URL(projectPath(project), SITE_URL).href,
    description: project.description,
    author: person,
  };
  const related = PROJECTS.filter((item) => item.id !== project.id);

  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <nav aria-label="Portfolio">
        <Link href="/#work">← All portfolio projects</Link>
      </nav>
      <article>
        <header className={styles.header}>
          <p className={styles.kicker}>{project.kicker}</p>
          <h1>{project.title}</h1>
          <p>By <Link href="/#about">{PROFILE.name}</Link></p>
        </header>
        <p className={styles.summary}>{project.description}</p>
        <section className={styles.section}>
          <h2>What I built</h2>
          <ul className={styles.features}>
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </section>
        <section className={styles.section}>
          <h2>Technologies</h2>
          <p>{project.tech.map((id) => SKILL_BY_ID[id].name).join(" · ")}</p>
        </section>
        {(project.github || project.live) && (
          <nav aria-label="Project resources" className={styles.links}>
            {project.github && <a href={project.github}>Source code on GitHub</a>}
            {project.live && <a href={project.live}>Visit the live project</a>}
          </nav>
        )}
      </article>
      <nav aria-label="Related projects" className={styles.section}>
        <h2>More projects</h2>
        <ul className={styles.related}>
          {related.map((item) => <li key={item.id}><Link href={projectPath(item)}>{item.title}</Link></li>)}
        </ul>
      </nav>
    </main>
  );
}
