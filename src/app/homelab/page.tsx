import type { Metadata } from "next";
import Link from "next/link";
import { AD_TECHNIQUES, HOMELAB_LINKS, HOMELABS, KERBEROAST_SPL, PROFILE, PROJECTS } from "@/lib/data";
import { HOMELAB_META, HOMELAB_PATH, projectPath } from "@/lib/seo";
import { homelabSchema, jsonLd } from "@/lib/structured-data";
import styles from "../work/[slug]/case-study.module.css";

const { title, description } = HOMELAB_META;
const image = { url: "/og.jpg", width: 1200, height: 630, alt: "Sudip Koirala’s engineering portfolio" };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: HOMELAB_PATH },
  openGraph: { type: "article", url: HOMELAB_PATH, siteName: PROFILE.name, title, description, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function HomelabPage() {
  const related = PROJECTS.filter((p) => HOMELAB_LINKS.projects.includes(p.id));

  return (
    <main className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(homelabSchema()) }} />
      <nav aria-label="Portfolio">
        <Link href="/#homelab">← Back to the portfolio</Link>
      </nav>
      <article>
        <header className={styles.header}>
          <p className={styles.kicker}>Security homelab</p>
          <h1>Cybersecurity homelab projects</h1>
          <p>By <Link href="/#about">{PROFILE.name}</Link></p>
        </header>
        <p className={styles.summary}>
          Three connected labs for practicing attack and defense: a SOC home lab with Wazuh, Splunk and ELK, an Active
          Directory home lab built on GOAD, and an isolated malware analysis lab. Logs from the Active Directory range feed the SIEM, so each attack can be
          turned into a detection.
        </p>
        {HOMELABS.map((lab) => (
          <section key={lab.id} id={lab.id} className={styles.section}>
            <h2>{lab.title}</h2>
            <ul className={styles.features}>
              {lab.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <p className={styles.prose}>Tools: {lab.tech.map((t) => t.name).join(" · ")}</p>
          </section>
        ))}
        <section className={styles.section}>
          <h2>Active Directory attacks and where they show up in logs</h2>
          <p className={styles.prose}>
            A short reference for four of the techniques practiced in the range, with their MITRE ATT&amp;CK entries. The
            log clues are general starting points. Real environments need tuning, because normal activity creates the same
            events.
          </p>
          <ul className={styles.features}>
            {AD_TECHNIQUES.map((t) => (
              <li key={t.id}>
                <strong>{t.name}</strong> (<a href={t.href}>{t.id}</a>): {t.what} {t.logs}
              </li>
            ))}
          </ul>
        </section>
        <section className={styles.section}>
          <h2>Example: Kerberoasting detection in Splunk</h2>
          <p className={styles.prose}>
            A starting search for the first technique above. It counts service tickets that used RC4 encryption, by account
            and source, and ignores computer accounts. It is an example, not a finished rule: change the index and field
            names to match your data, then set the threshold from your own baseline.
          </p>
          <pre className={styles.code} tabIndex={0} aria-label="Splunk search for Kerberoasting"><code>{KERBEROAST_SPL}</code></pre>
          <p className={styles.prose}>
            A service that still depends on RC4 will also match, so check whether the account normally uses that service
            before treating a result as an attack.
          </p>
        </section>
      </article>
      <nav aria-label="Related work" className={styles.section}>
        <h2>Related work</h2>
        <ul className={styles.related}>
          {related.map((p) => <li key={p.id}><Link href={projectPath(p)}>{p.title}</Link></li>)}
          <li><a href={HOMELAB_LINKS.x64dbg}>x64dbg unpacking tutorial</a></li>
        </ul>
      </nav>
    </main>
  );
}
