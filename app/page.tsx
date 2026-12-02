import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiChevronRight } from "react-icons/fi";
import Header from "./components/Header";
import SiteFooter from "./components/SiteFooter";
import FaqSection from "./components/FaqSection";
import { PROPERTY_MODELS, WHATSAPP_CONTACTS, type Language } from "./lib/property-models";
import { localizedMetadata } from "./lib/seo";

const copy = {
  en: {
    place: "TAGANGA · SANTA MARTA · COLOMBIA",
    title: "Where the mountains meet the Caribbean.",
    subtitle: "Discover Dumbira, a natural mountain landscape above Taganga.",
    explore: "Explore the models", contact: "Contact us",
    locationEyebrow: "The setting", locationTitle: "Above Taganga, close to Santa Marta.",
    locationText: "Dumbira sits in the mountain landscape overlooking Taganga and the Caribbean coast. Explore the regional context and ask for current access details directly.",
    landEyebrow: "Land references", landTitle: "Four ways to imagine your place.",
    landText: "Published prices refer only to the indicated reference land area. These are not individually verified lots; construction is not included.",
    landOnly: "LAND PRICE ONLY", viewModel: "View model", allModels: "Explore all models",
    privacyEyebrow: "Privacy & landscape", privacyTitle: "Room to experience the outdoors.",
    privacyText: "Existing vegetation and the mountain setting inform the project's design vision. Privacy, boundaries and landscaping outcomes depend on verified site conditions and any future authorized design.",
    privacyLink: "View property photographs", privacyAlt: "Vegetated hillside landscape at the property",
    galleryEyebrow: "The property today", galleryTitle: "Photographs of the real landscape.",
    galleryText: "These photographs show the property and its surroundings. They are separate from the architectural concept images.",
    photoLabel: "Real property photograph", galleryLink: "View the full photo gallery",
    contactEyebrow: "Start a conversation", contactTitle: "Start a conversation about the project.", contactText: "Write to us for information about Dumbira, availability and next steps. Published land prices do not include construction.",
    whatsapp: "WhatsApp", legalTitle: "Before moving forward", legalText: "Tenure is reported as possession. No claim is made that individual lots have registered deeds, that a subdivision has been approved, or that construction permits have been issued. Seek independent legal review before making a decision.",
    currencyNote: "USD amount is approximate; final advertised amount is established in COP.",
  },
  es: {
    place: "TAGANGA · SANTA MARTA · COLOMBIA",
    title: "Donde las montañas se encuentran con el Caribe.",
    subtitle: "Conoce Dumbira, un paisaje natural de montaña sobre Taganga.",
    explore: "Explorar los modelos", contact: "Contáctanos",
    locationEyebrow: "El entorno", locationTitle: "Sobre Taganga, cerca de Santa Marta.",
    locationText: "Dumbira se encuentra en el paisaje de montaña que mira hacia Taganga y la costa Caribe. Explora el contexto regional y consulta directamente los detalles actuales de acceso.",
    landEyebrow: "Áreas de referencia", landTitle: "Cuatro formas de imaginar tu espacio.",
    landText: "Los precios publicados corresponden únicamente al área de terreno de referencia indicada. No son lotes individualizados verificados; la construcción no está incluida.",
    landOnly: "PRECIO SOLO TERRENO", viewModel: "Ver modelo", allModels: "Explorar todos los modelos",
    privacyEyebrow: "Privacidad y paisaje", privacyTitle: "Espacio para disfrutar del exterior.",
    privacyText: "La vegetación existente y el entorno de montaña inspiran la visión del proyecto. La privacidad, los linderos y el resultado del paisajismo dependen de las condiciones verificadas del predio y de cualquier diseño futuro autorizado.",
    privacyLink: "Ver fotografías del predio", privacyAlt: "Paisaje de ladera con vegetación en el predio",
    galleryEyebrow: "El predio hoy", galleryTitle: "Fotografías del paisaje real.",
    galleryText: "Estas fotografías muestran el predio y sus alrededores. Son distintas de las imágenes de conceptos arquitectónicos.",
    photoLabel: "Fotografía real del predio", galleryLink: "Ver la galería completa",
    contactEyebrow: "Iniciemos una conversación", contactTitle: "¿Tienes preguntas sobre Dumbira?", contactText: "Escríbenos para recibir información sobre el predio, disponibilidad y los siguientes pasos. Los precios publicados del terreno no incluyen construcción.",
    whatsapp: "WhatsApp", legalTitle: "Antes de avanzar", legalText: "La tenencia se reporta como posesión. No se afirma que existan escrituras registradas para lotes individuales, que haya una subdivisión aprobada ni que se hayan expedido permisos de construcción. Busca asesoría jurídica independiente antes de tomar una decisión.",
    currencyNote: "El valor en USD es aproximado; el precio definitivo se establece en COP.",
  },
} as const;

const propertyPhotos = [
  { src: "/images/img15.jpg", alt: { en: "View across the wooded property", es: "Vista del predio arbolado" } },
  { src: "/images/img5.jpg", alt: { en: "Existing landscape and vegetation at Dumbira", es: "Paisaje y vegetación existentes en Dumbira" } },
  { src: "/images/img23.jpg", alt: { en: "Mountain terrain at the property", es: "Terreno de montaña en el predio" } },
] as const;

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang: requestedLanguage } = await searchParams;
  const lang: Language = requestedLanguage === "es" ? "es" : "en";
  return localizedMetadata({
    lang,
    path: "/",
    title: "Dumbira Natural Living | Taganga, Santa Marta",
    description: lang === "en"
      ? "Discover Dumbira, a natural mountain landscape above Taganga, Santa Marta, Colombia. Explore the property, land area references, conceptual models and real photographs."
      : "Conoce Dumbira, un paisaje natural de montaña sobre Taganga, Santa Marta. Explora el predio, áreas de referencia, modelos conceptuales y fotografías reales.",
    imageAlt: lang === "en" ? "Conceptual tropical home in a wooded mountain setting" : "Vivienda tropical conceptual en un entorno montañoso arbolado",
  });
}

function whatsappHref(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export default async function Home({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang: requestedLanguage } = await searchParams;
  const lang: Language = requestedLanguage === "es" ? "es" : "en";
  const content = copy[lang];
  const contactPath = lang === "en" ? "/contact" : "/contacto";
  const modelMessage = lang === "en"
    ? "Hello, I would like information about Dumbira Natural Living, including availability and project details."
    : "Hola, quisiera recibir información sobre Dumbira Natural Living, incluyendo disponibilidad y detalles del proyecto.";

  return (
    <>
      <Header lang={lang} />
      <main id="contenido">
        <section id="inicio" className="hero relative isolate flex min-h-[92svh] items-end overflow-hidden bg-[var(--deep-forest)] pt-28">
          <Image src="/images/hero-principal.png" alt={lang === "en" ? "Conceptual tropical residence nestled in a wooded mountain setting" : "Vivienda tropical conceptual rodeada de vegetación en la montaña"} fill priority sizes="100vw" className="z-0 object-cover object-center" />
          <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#102A25]/80 via-[#102A25]/35 to-[#102A25]/10" />
          <div className="relative z-20 mx-auto w-full max-w-7xl px-6 pb-20 pt-24 sm:px-10 sm:pb-28 lg:px-16">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--sand)] sm:text-sm">{content.place}</p>
            <h1 className="editorial-heading max-w-4xl text-5xl leading-[0.98] text-white sm:text-7xl lg:text-8xl">{content.title}</h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">{content.subtitle}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href={`/modelos?lang=${lang}`} className="button button-light">{content.explore} <span aria-hidden="true">↘</span></Link>
              <Link href={`${contactPath}?lang=${lang}`} className="button button-outline">{content.contact}</Link>
            </div>
          </div>
        </section>

        <section id="ubicacion" className="grid bg-[var(--deep-forest)] text-white lg:min-h-[32rem] lg:grid-cols-2">
          <div className="relative min-h-72 lg:min-h-full"><Image src="/images/img9.jpg" alt={lang === "en" ? "Mountain landscape in the Taganga area" : "Paisaje de montaña en el sector de Taganga"} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /></div>
          <div className="flex items-center px-6 py-16 sm:px-12 sm:py-20 lg:px-16"><div className="max-w-xl"><p className="eyebrow !text-[var(--sand)]">{content.locationEyebrow}</p><h2 className="editorial-heading mt-5 text-4xl leading-tight sm:text-5xl">{content.locationTitle}</h2><p className="mt-6 leading-7 text-white/75">{content.locationText}</p><Link href={`/ubicacion?lang=${lang}`} className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[var(--sand)]">{lang === "en" ? "Explore the location" : "Explorar la ubicación"} <span aria-hidden="true">→</span></Link></div></div>
        </section>

        <section id="areas" className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"><div className="max-w-2xl"><p className="eyebrow">{content.landEyebrow}</p><h2 className="editorial-heading mt-5 text-4xl text-[var(--forest)] sm:text-5xl">{content.landTitle}</h2><p className="mt-4 leading-7 text-stone-600">{content.landText}</p></div><Link href={`/modelos?lang=${lang}`} className="group inline-flex min-h-12 shrink-0 items-center justify-between gap-8 border border-[var(--forest)] bg-[var(--forest)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--deep-forest)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--forest)]"><span>{content.allModels}</span><FiArrowUpRight aria-hidden="true" className="text-lg transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link></div>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {PROPERTY_MODELS.map((model) => <article key={model.slug} className="group overflow-hidden bg-[var(--ivory)]">
                <Link href={`/modelos/${model.slug}?lang=${lang}`} aria-label={`${content.viewModel}: ${model.name[lang]}, ${model.area[lang]}`} className="relative block aspect-[4/3] overflow-hidden bg-stone-100"><Image src={model.image} alt={model.alt[lang]} fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" /></Link>
                <div className="p-5"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-500">{content.landOnly}</p><h3 className="editorial-heading mt-3 text-2xl text-[var(--forest)]">{model.name[lang]}</h3><p className="mt-2 text-sm text-stone-500">{model.area[lang]} · {lang === "en" ? "reference area" : "área de referencia"}</p><p className="mt-3 text-lg font-semibold text-[var(--charcoal)]">{model.price[lang]}</p>{lang === "en" && <p className="mt-1 text-[11px] leading-4 text-stone-500">{content.currencyNote}</p>}<Link href={`/modelos/${model.slug}?lang=${lang}`} className="group mt-5 inline-flex min-h-11 w-full items-center justify-between border border-[var(--forest)]/20 bg-white px-4 text-sm font-semibold text-[var(--forest)] transition hover:border-[var(--forest)] hover:bg-[var(--forest)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest)]"><span>{content.viewModel}</span><FiChevronRight aria-hidden="true" className="text-base transition-transform group-hover:translate-x-1" /></Link></div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="paisaje" className="grid bg-[var(--ivory)] lg:grid-cols-2">
          <div className="flex items-center px-6 py-16 sm:px-12 sm:py-20 lg:px-16 lg:py-24"><div className="max-w-xl"><p className="eyebrow">{content.privacyEyebrow}</p><h2 className="editorial-heading mt-5 text-4xl leading-tight text-[var(--forest)] sm:text-5xl">{content.privacyTitle}</h2><p className="mt-6 leading-7 text-stone-600">{content.privacyText}</p><Link href={`/galeria?lang=${lang}`} className="text-link mt-8 inline-flex">{content.privacyLink} <span aria-hidden="true">→</span></Link></div></div>
          <div className="relative min-h-72 lg:min-h-[34rem]"><Image src="/images/img1.jpg" alt={content.privacyAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" /></div>
        </section>

        <section id="galeria" className="bg-white px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
          <div className="mx-auto max-w-7xl"><div className="mb-9 max-w-2xl"><p className="eyebrow">{content.galleryEyebrow}</p><h2 className="editorial-heading mt-5 text-4xl text-[var(--forest)] sm:text-5xl">{content.galleryTitle}</h2><p className="mt-4 leading-7 text-stone-600">{content.galleryText}</p></div><div className="grid gap-4 sm:grid-cols-3">{propertyPhotos.map((photo, index) => <Link key={photo.src} href={`/galeria?lang=${lang}`} className={`group relative block overflow-hidden ${index === 1 ? "aspect-[4/5]" : "aspect-[4/3]"}`}><Image src={photo.src} alt={photo.alt[lang]} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" /><span className="absolute bottom-3 left-3 bg-white/90 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--forest)]">{content.photoLabel}</span></Link>)}</div><Link href={`/galeria?lang=${lang}`} className="text-link mt-7 inline-flex">{content.galleryLink} <span aria-hidden="true">→</span></Link></div>
        </section>

        <FaqSection lang={lang} />

        <section id="contacto" className="bg-[var(--forest)] px-6 py-20 text-white sm:px-10 sm:py-28 lg:px-16">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20"><div><p className="eyebrow !text-[var(--sand)]">{content.contactEyebrow}</p><h2 className="editorial-heading mt-5 max-w-2xl text-4xl leading-tight sm:text-5xl">{content.contactTitle}</h2><p className="mt-6 max-w-xl leading-7 text-white/75">{content.contactText}</p><div className="mt-8 flex flex-wrap gap-3">{WHATSAPP_CONTACTS.map((contact) => <a key={contact.number} href={whatsappHref(contact.number, modelMessage)} target="_blank" rel="noreferrer" className="button button-light">{content.whatsapp} · {contact.display}</a>)}</div><Link href={`${contactPath}?lang=${lang}`} className="mt-6 inline-flex text-sm font-semibold text-[var(--sand)]">{lang === "en" ? "More contact options" : "Más opciones de contacto"} <span aria-hidden="true" className="ml-2">→</span></Link></div><aside className="border-l border-white/20 pl-6 lg:pl-9"><h3 className="editorial-heading text-2xl">{content.legalTitle}</h3><p className="mt-4 text-sm leading-6 text-white/70">{content.legalText}</p></aside></div>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
