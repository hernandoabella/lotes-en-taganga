import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFrame from "../../components/SiteFrame";
import { modelPageCopy, PROPERTY_MODELS, whatsappMessageForModel, WHATSAPP_CONTACTS, type Language } from "../../lib/property-models";
import { localizedMetadata } from "../../lib/seo";

export function generateStaticParams() {
  return PROPERTY_MODELS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string }> }) {
  const [{ slug }, { lang }] = await Promise.all([params, searchParams]);
  const model = PROPERTY_MODELS.find((item) => item.slug === slug);
  if (!model) return {};
  const language: Language = lang === "en" ? "en" : "es";
  return localizedMetadata({
    lang: language,
    path: `/modelos/${model.slug}`,
    title: `${model.name[language]} · ${model.area[language]} | Dumbira Natural Living`,
    description: model.description[language],
    image: model.image,
    imageAlt: model.alt[language],
  });
}

export default async function ModelDetailPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string }> }) {
  const [{ slug }, { lang: requestedLanguage }] = await Promise.all([params, searchParams]);
  const model = PROPERTY_MODELS.find((item) => item.slug === slug);
  if (!model) notFound();

  const lang: Language = requestedLanguage === "en" ? "en" : "es";
  const content = modelPageCopy[lang];
  const message = encodeURIComponent(whatsappMessageForModel(lang, model));

  return (
    <SiteFrame lang={lang}>
      <main id="contenido" className="min-h-screen bg-[var(--ivory)] pt-28">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-16">
          <nav aria-label={lang === "en" ? "Breadcrumb" : "Ruta de navegación"} className="mb-8 flex items-center gap-2 text-xs text-stone-500">
            <Link href={`/?lang=${lang}`} className="hover:text-[var(--forest)]">{content.backHome}</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/modelos?lang=${lang}`} className="hover:text-[var(--forest)]">{content.backToModels}</Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--forest)]">{model.name[lang]}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-16">
            <div className="relative aspect-[3/2] overflow-hidden bg-[var(--sand)]">
              <Image src={model.image} alt={model.alt[lang]} fill priority sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
              <span className="absolute bottom-4 left-4 bg-[var(--ivory)]/95 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[var(--forest)]">{content.conceptLabel}</span>
            </div>

            <div>
              <p className="eyebrow">{lang === "en" ? `Model ${model.number}` : `Modelo ${model.number}`} · {content.conceptLabel}</p>
              <h1 className="editorial-heading mt-5 text-4xl leading-tight text-[var(--forest)] sm:text-5xl">{model.name[lang]}</h1>
              <p className="mt-7 text-base leading-7 text-stone-600">{model.description[lang]}</p>

              <dl className="mt-8 border-y border-[var(--forest)]/15 py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <dt className="text-xs font-semibold uppercase tracking-[0.13em] text-stone-500">{content.landArea}</dt>
                  <dd className="editorial-heading text-3xl text-[var(--forest)]">{model.area[lang]}</dd>
                </div>
                <div className="mt-6">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--forest)]">{content.landPrice}</dt>
                  <dd className="editorial-heading mt-1 whitespace-nowrap text-[clamp(1.5rem,4vw,2.25rem)] text-[var(--forest)]">{model.price[lang]}</dd>
                  {lang === "en" && <p className="mt-1 text-[10px] leading-4 text-stone-500">{content.priceCaveat}</p>}
                  <p className="mt-3 text-sm leading-6 text-stone-600">{content.constructionExcluded}</p>
                  <p className="mt-2 text-xs leading-5 text-stone-500">{content.priceScope}</p>
                </div>
              </dl>

              <div className="mt-8">
                <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--forest)]">{content.featuresHeading}</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {model.features[lang].map((feature) => <li key={feature} className="border-l border-[var(--sage)] pl-3 text-sm leading-6 text-stone-600">{feature}</li>)}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {WHATSAPP_CONTACTS.map((contact) => (
                  <a key={contact.number} href={`https://wa.me/${contact.number}?text=${message}`} target="_blank" rel="noopener noreferrer" className="button bg-[var(--forest)] text-white transition hover:bg-[var(--deep-forest)]">
                    {content.askOnWhatsApp} · {contact.display} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <aside className="mt-16 border-l-2 border-[var(--forest)] bg-white/75 px-5 py-5 sm:px-8">
            <h2 className="text-sm font-semibold text-[var(--forest)]">{content.noticeTitle}</h2>
            <p className="mt-2 max-w-5xl text-xs leading-6 text-stone-600">{content.notice}</p>
          </aside>

          <Link href={`/modelos?lang=${lang}`} className="text-link mt-8 inline-flex">← {content.backToModels}</Link>
        </div>
      </main>
    </SiteFrame>
  );
}
