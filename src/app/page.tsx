import type { Metadata } from "next";
import App from "@/components/App";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_URL } from "@/lib/seo";
import { jsonLd, person, website } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "/",
    siteName: "Sudip Koirala",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Sudip Koirala, Full Stack Engineer" }],
  },
};

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        name: HOME_TITLE,
        description: HOME_DESCRIPTION,
        url: new URL("/", SITE_URL).href,
        mainEntity: person,
        isPartOf: { "@id": website["@id"] },
      },
      website,
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schema) }} />
      <App />
    </>
  );
}
