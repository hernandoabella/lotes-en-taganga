import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "./lib/blog-posts";
import { PROPERTY_MODELS } from "./lib/property-models";
import { SITE_URL, localizedPath } from "./lib/seo";

const localizedStaticPaths: Array<[string, string]> = [
  ["/", "/"], ["/propiedad", "/propiedad"],
  ["/galeria", "/galeria"], ["/ubicacion", "/ubicacion"], ["/contact", "/contacto"],
  ["/modelos", "/modelos"], ["/blog", "/blog"],
];
export default function sitemap(): MetadataRoute.Sitemap {
  const entries = [
    ...localizedStaticPaths,
    ...PROPERTY_MODELS.map((model) => [`/modelos/${model.slug}`, `/modelos/${model.slug}`] as [string, string]),
    ...BLOG_POSTS.map((post) => [`/blog/${post.slug}`, `/blog/${post.slug}`] as [string, string]),
  ];

  return entries.flatMap(([englishPath, spanishPath]) => [
    { url: `${SITE_URL}${englishPath === "/" ? "/" : localizedPath(englishPath, "en")}` },
    { url: `${SITE_URL}${localizedPath(spanishPath, "es")}` },
  ]);
}
