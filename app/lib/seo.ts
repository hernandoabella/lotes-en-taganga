import type { Metadata } from "next";
import type { Language } from "./property-models";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lotes-en-taganga.vercel.app").replace(/\/$/, "");
export const SITE_NAME = "Dumbira Natural Living";
export const DEFAULT_OG_IMAGE = "/images/hero-principal.png";

export function localizedPath(path: string, lang: Language) {
  return `${path}?lang=${lang}`;
}

export function localizedMetadata({
  lang,
  path,
  title,
  description,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  type = "website",
  languagePaths,
}: {
  lang: Language;
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  languagePaths?: Partial<Record<Language, string>>;
}): Metadata {
  const englishPath = languagePaths?.en ?? path;
  const spanishPath = languagePaths?.es ?? path;
  const currentPath = lang === "en" ? englishPath : spanishPath;
  const canonical = currentPath === "/" && lang === "en" ? "/" : localizedPath(currentPath, lang);
  const pageTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const languages = {
    en: englishPath === "/" ? "/" : localizedPath(englishPath, "en"),
    es: localizedPath(spanishPath, "es"),
    "x-default": englishPath,
  };
  const absoluteImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title: pageTitle,
    description,
    keywords: lang === "en"
      ? ["Dumbira", "Taganga", "Santa Marta", "Magdalena", "Colombia", "Dumbira Natural Living", "land area references"]
      : ["Dumbira", "Taganga", "Santa Marta", "Magdalena", "Colombia", "Dumbira Natural Living", "áreas de terreno"],
    alternates: { canonical, languages },
    openGraph: {
      title: pageTitle,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: lang === "en" ? "en_US" : "es_CO",
      alternateLocale: lang === "en" ? "es_CO" : "en_US",
      type,
      images: [{ url: absoluteImage, alt: imageAlt ?? pageTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [absoluteImage],
    },
    robots: { index: true, follow: true },
  };
}
