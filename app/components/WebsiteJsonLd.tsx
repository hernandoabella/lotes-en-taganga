import { SITE_NAME, SITE_URL } from "../lib/seo";

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: ["en", "es"],
  description: "A bilingual presentation of the Dumbira property and its natural surroundings in Taganga, Santa Marta, Colombia.",
};

export default function WebsiteJsonLd() {
  const safeJson = JSON.stringify(websiteSchema).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />;
}
