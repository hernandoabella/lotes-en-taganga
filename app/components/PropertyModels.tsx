import Image from "next/image";
import Link from "next/link";
import { modelPageCopy, PROPERTY_MODELS, type Language } from "../lib/property-models";

export default function PropertyModels({ lang }: { lang: Language }) {
  const content = modelPageCopy[lang];

  return (
    <section className="bg-[var(--ivory)]">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <p className="eyebrow">{content.sectionEyebrow}</p>
          <h1 className="editorial-heading mt-5 text-4xl leading-tight text-[var(--forest)] sm:text-6xl">{content.sectionTitle}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-stone-600">{content.sectionIntro}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 md:gap-7 xl:gap-10">
          {PROPERTY_MODELS.map((model) => (
            <article key={model.slug} className="flex flex-col border border-[var(--forest)]/10 bg-white">
              <Link href={`/modelos/${model.slug}?lang=${lang}`} aria-label={`${content.viewDetails}: ${model.name[lang]}, ${model.area[lang]}`} className="group relative block aspect-[3/2] overflow-hidden bg-[var(--sand)]">
                <Image src={model.image} alt={model.alt[lang]} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-[1.025]" />
              </Link>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-stone-500">{content.conceptLabel} · {lang === "en" ? `Model ${model.number}` : `Modelo ${model.number}`}</p>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3 border-b border-stone-200 pb-4">
                  <h2 className="editorial-heading text-3xl text-[var(--forest)]">{model.name[lang]}</h2>
                  <p className="text-xl font-medium text-[var(--forest)]">{model.area[lang]}</p>
                </div>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-stone-500">{content.landArea}</p>
                <div className="mt-5 border-l-2 border-[var(--forest)] pl-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--forest)]">{content.landPrice}</p>
                  <p className="editorial-heading mt-1 whitespace-nowrap text-[clamp(1.25rem,4vw,1.875rem)] text-[var(--forest)]">{model.price[lang]}</p>
                  {lang === "en" && <p className="mt-1 text-[10px] leading-4 text-stone-500">{content.priceCaveat}</p>}
                  <p className="mt-2 text-xs leading-5 text-stone-600">{content.constructionExcluded}</p>
                  <p className="mt-2 text-xs leading-5 text-stone-500">{content.priceScope}</p>
                </div>
                <p className="mt-4 flex-1 text-sm leading-6 text-stone-600">{model.description[lang]}</p>
                <Link href={`/modelos/${model.slug}?lang=${lang}`} className="button mt-6 self-start bg-[var(--forest)] text-white transition hover:bg-[var(--deep-forest)]">
                  {content.viewDetails} <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <aside className="mt-10 border-l-2 border-[var(--forest)] bg-white/70 px-5 py-5 sm:px-8">
          <h2 className="text-sm font-semibold text-[var(--forest)]">{content.noticeTitle}</h2>
          <p className="mt-2 max-w-5xl text-xs leading-6 text-stone-600">{content.notice}</p>
        </aside>
      </div>
    </section>
  );
}
