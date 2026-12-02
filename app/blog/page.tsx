import Image from "next/image";
import Link from "next/link";
import SiteFrame from "../components/SiteFrame";
import { BLOG_POSTS } from "../lib/blog-posts";
import type { Language } from "../lib/property-models";
import { localizedMetadata } from "../lib/seo";

const copy = {
  en: {
    eyebrow: "Dumbira Natural Living · Journal",
    title: "Stories and practical guides",
    intro: "Explore the landscape, understand the conceptual models and learn what to verify before taking a next step.",
    read: "Read article",
  },
  es: {
    eyebrow: "Dumbira Natural Living · Blog",
    title: "Historias y guías prácticas",
    intro: "Conoce el paisaje, entiende los modelos conceptuales y revisa qué verificar antes de dar el siguiente paso.",
    read: "Leer artículo",
  },
} as const;

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang: requestedLanguage } = await searchParams;
  const lang: Language = requestedLanguage === "en" ? "en" : "es";
  const content = copy[lang];
  return localizedMetadata({
    lang,
    path: "/blog",
    title: lang === "en" ? "Dumbira Journal: Landscape, Models and Property Guides" : "Blog Dumbira: paisaje, modelos y guías del predio",
    description: content.intro,
  });
}

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang: requestedLanguage } = await searchParams;
  const lang: Language = requestedLanguage === "en" ? "en" : "es";
  const content = copy[lang];

  return (
    <SiteFrame lang={lang}>
      <main id="contenido" className="min-h-screen bg-[var(--ivory)] px-6 pb-20 pt-36 sm:px-10 sm:pb-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <header className="mb-12 max-w-3xl sm:mb-16">
            <p className="eyebrow">{content.eyebrow}</p>
            <h1 className="editorial-heading mt-5 text-4xl leading-tight text-[var(--forest)] sm:text-6xl">{content.title}</h1>
            <p className="mt-6 text-lg leading-8 text-stone-600">{content.intro}</p>
          </header>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <article key={post.slug} className="flex flex-col border border-[var(--forest)]/10 bg-white">
                <Link href={`/blog/${post.slug}?lang=${lang}`} className="group relative block aspect-[4/3] overflow-hidden bg-[var(--sand)]" aria-label={`${content.read}: ${post.title[lang]}`}>
                  <Image src={post.image} alt={post.imageAlt[lang]} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.025]" />
                </Link>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-stone-500">{post.category[lang]}</p>
                  <h2 className="editorial-heading mt-4 text-2xl leading-snug text-[var(--forest)]">
                    <Link href={`/blog/${post.slug}?lang=${lang}`} className="hover:underline">{post.title[lang]}</Link>
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">{post.excerpt[lang]}</p>
                  <Link href={`/blog/${post.slug}?lang=${lang}`} className="text-link mt-6 inline-flex">{content.read} <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
    </SiteFrame>
  );
}
