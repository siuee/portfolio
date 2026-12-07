import { PROFILE } from "./data";
import { SITE_URL } from "./seo";

export const person = {
  "@type": "Person",
  "@id": new URL("/#sudip-koirala", SITE_URL).href,
  name: PROFILE.name,
  url: new URL("/", SITE_URL).href,
  jobTitle: PROFILE.role,
  sameAs: [PROFILE.github, PROFILE.linkedin],
};

export function jsonLd(value: object) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
