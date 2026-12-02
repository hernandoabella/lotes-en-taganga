import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFrame from "../../components/SiteFrame";
import { BLOG_POSTS, getBlogPost } from "../../lib/blog-posts";
import type { Language } from "../../lib/property-models";
import { localizedMetadata, localizedPath, SITE_NAME, SITE_URL } from "../../lib/seo";

const articlePageCopy = {
  en: { blog: "Journal", home: "Home", more: "More from the journal" },
  es: { blog: "Blog", home: "Inicio", more: "Más artículos" },
} as const;

export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string }> }) {
  const [{ slug }, { lang: requestedLanguage }] = await Promise.all([params, searchParams]);
  const post = getBlogPost(slug);
  if (!post) return {};
  const lang: Language = requestedLanguage === "en" ? "en" : "es";
  return localizedMetadata({
    lang,
    path: `/blog/${post.slug}`,
    title: post.title[lang],
    description: post.excerpt[lang],
    image: post.image,
    imageAlt: post.imageAlt[lang],
    type: "article",
  });
}

export default async function BlogArticlePage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string }> }) {
  const [{ slug }, { lang: requestedLanguage }] = await Promise.all([params, searchParams]);
  const post = getBlogPost(slug);
  if (!post) notFound();

  const lang: Language = requestedLanguage === "en" ? "en" : "es";
  const content = articlePageCopy[lang];
  const canonical = `${SITE_URL}${localizedPath(`/blog/${post.slug}`, lang)}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title[lang],
    description: post.excerpt[lang],
    image: [`${SITE_URL}${post.image}`],
    articleSection: post.category[lang],
    inLanguage: lang,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
  };
  const safeJson = JSON.stringify(articleSchema).replace(/</g, "\\u003c");

  return (
    <SiteFrame lang={lang}>
      <main id="contenido" className="min-h-screen bg-[var(--ivory)] px-6 pb-20 pt-32 sm:px-10 sm:pb-28">
        <article className="mx-auto max-w-4xl">
          <nav aria-label={lang === "en" ? "Breadcrumb" : "Ruta de navegación"} className="mb-8 flex items-center gap-2 text-xs text-stone-500">
            <Link href={`/?lang=${lang}`} className="hover:text-[var(--forest)]">{content.home}</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/blog?lang=${lang}`} className="hover:text-[var(--forest)]">{content.blog}</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--forest)]">{post.category[lang]}</span>
          </nav>

          <header>
            <p className="eyebrow">{post.category[lang]}</p>
            <h1 className="editorial-heading mt-5 text-4xl leading-tight text-[var(--forest)] sm:text-6xl">{post.title[lang]}</h1>
            <p className="mt-6 text-lg leading-8 text-stone-600">{post.excerpt[lang]}</p>
          </header>

          <figure className="mt-10">
            <div className="relative aspect-[16/9] overflow-hidden bg-[var(--sand)]">
              <Image src={post.image} alt={post.imageAlt[lang]} fill priority sizes="(max-width: 896px) 100vw, 896px" className="object-cover" />
            </div>
            <figcaption className="mt-2 text-xs text-stone-500">{post.imageAlt[lang]}</figcaption>
          </figure>

          <div className="prose-dumbira mt-10">
            {post.sections.map((section) => (
              <section key={section.heading.en} className="mb-10">
                <h2 className="editorial-heading mb-4 text-3xl text-[var(--forest)]">{section.heading[lang]}</h2>
                {section.paragraphs[lang].map((paragraph) => <p key={paragraph} className="mb-4 text-base leading-8 text-stone-700">{paragraph}</p>)}
              </section>
            ))}
          </div>

          <div className="mt-12 border-t border-[var(--forest)]/15 pt-8">
            <Link href={`/blog?lang=${lang}`} className="text-link inline-flex">← {content.more}</Link>
            <div className="mt-10 grid gap-4 border-t border-[var(--forest)]/15 pt-8 sm:grid-cols-2">
              {BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 2).map((related) => (
                <Link key={related.slug} href={`/blog/${related.slug}?lang=${lang}`} className="border border-[var(--forest)]/10 bg-white p-5 transition hover:border-[var(--forest)]/35">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-stone-500">{related.category[lang]}</p>
                  <p className="editorial-heading mt-3 text-xl text-[var(--forest)]">{related.title[lang]}</p>
                </Link>
              ))}
            </div>
          </div>
        </article>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />
      </main>
    </SiteFrame>
  );
}
