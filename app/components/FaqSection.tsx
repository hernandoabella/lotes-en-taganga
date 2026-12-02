import type { Language } from "../lib/property-models";
import { FAQ_ITEMS } from "../lib/faq";

export default function FaqSection({ lang }: { lang: Language }) {
  const en = lang === "en";
  const items = FAQ_ITEMS[lang];

  return (
    <section id="preguntas-frecuentes" className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <header className="mb-9 max-w-3xl">
          <p className="eyebrow">{en ? "Useful information" : "Información útil"}</p>
          <h2 className="editorial-heading mt-5 text-4xl text-[var(--forest)] sm:text-5xl">{en ? "Frequently asked questions" : "Preguntas frecuentes"}</h2>
          <p className="mt-4 leading-7 text-stone-600">{en ? "Clear answers about land references, conceptual homes and what requires verification." : "Respuestas claras sobre áreas de referencia, viviendas conceptuales y lo que requiere verificación."}</p>
        </header>
        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {items.map((item) => <details key={item.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-base font-semibold text-[var(--forest)] marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--forest)] [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span><span aria-hidden="true" className="text-xl font-normal transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-4xl pr-8 pt-4 text-sm leading-7 text-stone-600">{item.answer}</p>
          </details>)}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ_ITEMS[lang].map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) }) }} />
      </div>
    </section>
  );
}
