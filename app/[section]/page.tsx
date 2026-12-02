import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "../components/Gallery";
import ProjectMap from "../components/Maps";
import ContactInquiryForm from "../components/ContactInquiryForm";
import SiteFrame from "../components/SiteFrame";
import { WHATSAPP_CONTACTS, type Language } from "../lib/property-models";
import { localizedMetadata } from "../lib/seo";

const sections = ["propiedad", "galeria", "ubicacion", "contacto"] as const;
type Section = (typeof sections)[number];

const copy = {
  en: {
    propiedad: {
      eyebrow: "The property", title: "A clear picture of the property.",
      intro: "General information below is based on details reported by the current possessor and should be independently confirmed before making a decision.",
      facts: [
        ["Reference area", "More than 3 hectares, as reported; the measured area requires independent confirmation."],
        ["Location", "Dumbira sector, in the upper part of Taganga, Santa Marta."],
        ["Access", "An existing access road has been reported."],
        ["Existing structure", "A simple construction has been reported."],
        ["Tenure history", "The current possessor reports more than 30 years of possession; this claim requires independent verification."],
      ],
      legalTitle: "Legal status and next steps",
      legal: "The current tenure is based on possession and does not by itself establish registered ownership in the possessor's name. The model areas and prices are references, not proof of individual titles or approved subdivision. Availability, boundaries, title status, land use, environmental conditions, construction permissions and utilities must be independently verified before any reservation, payment or transaction.",
    },
    ubicacion: {
      eyebrow: "Location", title: "Dumbira, above Taganga.",
      intro: "Dumbira is in the mountainous area above Taganga, within Santa Marta, Magdalena, Colombia. This page describes the general area and does not publish private property coordinates or boundaries.",
      placeTitle: "Regional context",
      places: [["Dumbira", "Mountain sector above Taganga"], ["Taganga", "Coastal community in Santa Marta"], ["Santa Marta", "Magdalena, Colombia"]],
      note: "The map pin marks the project location and is not a survey of property boundaries or individual areas.",
    },
    contacto: {
      eyebrow: "Contact", title: "Start a conversation about Dumbira.",
      intro: "Contact us for general information, current availability or to discuss an informational visit. A construction budget is quoted separately with the architect.",
      choose: "Choose a WhatsApp number",
      message: "Hello, I would like general information about Dumbira Natural Living, availability and project details.",
      legal: "Information about tenure, subdivision, construction permission and utility availability is not represented as confirmed. Seek independent legal review before making a decision.",
    },
  },
  es: {
    propiedad: {
      eyebrow: "El terreno", title: "Una visión clara del predio.",
      intro: "La información general a continuación se basa en datos reportados por el poseedor actual y requiere confirmación independiente antes de tomar una decisión.",
      facts: [
        ["Área de referencia", "Más de 3 hectáreas, según lo informado; el área medida requiere confirmación independiente."],
        ["Ubicación", "Sector Dumbira, en la parte alta de Taganga, Santa Marta."],
        ["Acceso", "Se informa la existencia de una vía de acceso."],
        ["Construcción existente", "Se informa la existencia de una construcción sencilla."],
        ["Historia de tenencia", "El poseedor actual afirma más de 30 años de posesión; esta declaración requiere verificación independiente."],
      ],
      legalTitle: "Situación jurídica y pasos siguientes",
      legal: "La tenencia actual se basa en posesión y no acredita por sí sola un título de propiedad inscrito a nombre del poseedor. Las áreas y precios de los modelos son referencias, no prueban títulos individuales ni una subdivisión aprobada. La disponibilidad, los linderos, el estado de los títulos, el uso del suelo, las condiciones ambientales, los permisos de construcción y los servicios deben verificarse de forma independiente antes de cualquier reserva, pago o transacción.",
    },
    ubicacion: {
      eyebrow: "Ubicación", title: "Dumbira, sobre Taganga.",
      intro: "Dumbira está en la zona montañosa sobre Taganga, en Santa Marta, Magdalena, Colombia. Esta página describe el sector general y no publica coordenadas privadas ni linderos del predio.",
      placeTitle: "Contexto regional",
      places: [["Dumbira", "Sector montañoso sobre Taganga"], ["Taganga", "Comunidad costera de Santa Marta"], ["Santa Marta", "Magdalena, Colombia"]],
      note: "El pin del mapa indica la ubicación del proyecto y no constituye un levantamiento de linderos ni de áreas individuales.",
    },
    contacto: {
      eyebrow: "Contacto", title: "Conversemos sobre Dumbira.",
      intro: "Contáctanos para recibir información general, consultar disponibilidad o conversar sobre una visita informativa. El presupuesto de construcción se cotiza por separado con el arquitecto.",
      choose: "Elige un número de WhatsApp",
      message: "Hola, quisiera recibir información general sobre Dumbira Natural Living, disponibilidad y detalles del proyecto.",
      legal: "La situación de tenencia, subdivisión, permisos de construcción y disponibilidad de servicios no se presenta como confirmada. Busca asesoría jurídica independiente antes de tomar una decisión.",
    },
  },
} as const;

export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}

export async function generateMetadata({ params, searchParams }: { params: Promise<{ section: string }>; searchParams: Promise<{ lang?: string }> }) {
  const [{ section }, { lang }] = await Promise.all([params, searchParams]);
  if (!sections.includes(section as Section)) return {};
  const language: Language = lang === "en" ? "en" : "es";
  if (section === "galeria") {
    return localizedMetadata({
      lang: language,
      path: "/galeria",
      title: language === "en" ? "Property Gallery | Dumbira Natural Living" : "Galería del predio | Dumbira Natural Living",
      description: language === "en"
        ? "Photographs of the landscape, vegetation, access paths and existing structure at Dumbira, Taganga."
        : "Fotografías del paisaje, la vegetación, los caminos y la construcción existente en Dumbira, Taganga.",
    });
  }
  const data = copy[language][section as Exclude<Section, "galeria">];
  return localizedMetadata({ lang: language, path: `/${section}`, ...(section === "contacto" ? { languagePaths: { en: "/contact", es: "/contacto" } } : {}), title: data.title, description: data.intro });
}

export default async function SectionPage({ params, searchParams }: { params: Promise<{ section: string }>; searchParams: Promise<{ lang?: string }> }) {
  const [{ section: requestedSection }, { lang: requestedLanguage }] = await Promise.all([params, searchParams]);
  if (!sections.includes(requestedSection as Section)) notFound();

  const section = requestedSection as Section;
  const lang: Language = requestedLanguage === "en" ? "en" : "es";
  const content = copy[lang];

  if (section === "galeria") {
    return <SiteFrame lang={lang}><main id="contenido" className="min-h-screen pt-28"><Gallery lang={lang} /></main></SiteFrame>;
  }

  if (section === "propiedad") {
    const page = content.propiedad;
    return (
      <SiteFrame lang={lang}>
        <main id="contenido" className="min-h-screen bg-[var(--ivory)] px-6 pb-20 pt-36 sm:px-10 sm:pb-28 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <p className="eyebrow">{page.eyebrow}</p>
            <h1 className="editorial-heading mt-5 max-w-4xl text-4xl leading-tight text-[var(--forest)] sm:text-6xl">{page.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">{page.intro}</p>
            <dl className="mt-12 grid border-t border-[var(--forest)]/15 md:grid-cols-2">
              {page.facts.map(([term, description]) => <div key={term} className="grid gap-2 border-b border-[var(--forest)]/15 py-6 sm:grid-cols-[12rem_1fr] sm:gap-5"><dt className="font-semibold text-[var(--forest)]">{term}</dt><dd className="text-sm leading-6 text-stone-600">{description}</dd></div>)}
            </dl>
            <aside className="mt-10 max-w-5xl border-l-2 border-[var(--forest)] bg-white/75 px-6 py-5 sm:px-8">
              <h2 className="font-semibold text-[var(--forest)]">{page.legalTitle}</h2>
              <p className="mt-2 text-sm leading-6 text-stone-600">{page.legal}</p>
            </aside>
            <Link href={`/modelos?lang=${lang}`} className="button mt-8 bg-[var(--forest)] text-white hover:bg-[var(--deep-forest)]">{lang === "en" ? "Explore concept models" : "Explorar modelos conceptuales"} <span aria-hidden="true">↗</span></Link>
          </div>
        </main>
      </SiteFrame>
    );
  }

  if (section === "ubicacion") {
    const page = content.ubicacion;
    return (
      <SiteFrame lang={lang}>
        <main id="contenido" className="min-h-screen bg-[var(--sand)] px-6 pb-20 pt-36 sm:px-10 sm:pb-28 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <p className="eyebrow">{page.eyebrow}</p>
            <h1 className="editorial-heading mt-5 max-w-4xl text-4xl leading-tight text-[var(--forest)] sm:text-6xl">{page.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-700">{page.intro}</p>
            <section className="mt-14 max-w-4xl border-y border-[var(--forest)]/20">
              <h2 className="sr-only">{page.placeTitle}</h2>
              {page.places.map(([place, description], index) => <div key={place} className="grid gap-2 border-b border-[var(--forest)]/15 py-6 last:border-0 sm:grid-cols-[10rem_1fr]"><p className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--forest)]">0{index + 1} · {place}</p><p className="text-sm text-stone-600">{description}</p></div>)}
            </section>
            <ProjectMap lang={lang} />
            <p className="mt-8 max-w-3xl border-l-2 border-[var(--forest)] pl-4 text-sm leading-6 text-stone-600">{page.note}</p>
          </div>
        </main>
      </SiteFrame>
    );
  }

  const page = content.contacto;
  return (
    <SiteFrame lang={lang}>
      <main id="contenido" className="min-h-screen bg-[var(--ivory)] px-6 pb-20 pt-36 sm:px-10 sm:pb-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1 className="editorial-heading mt-5 max-w-4xl text-4xl leading-tight text-[var(--forest)] sm:text-6xl">{page.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">{page.intro}</p>
          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <ContactInquiryForm lang={lang} />
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--forest)]">{page.choose}</h2>
              <div className="mt-5 flex flex-wrap gap-4">
                {WHATSAPP_CONTACTS.map((contact) => (
                  <a key={contact.number} href={`https://wa.me/${contact.number}?text=${encodeURIComponent(page.message)}`} target="_blank" rel="noopener noreferrer" className="button bg-[var(--forest)] text-white hover:bg-[var(--deep-forest)]">
                    WhatsApp · {contact.display} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <aside className="mt-12 max-w-4xl border-l-2 border-[var(--forest)] bg-white/70 px-6 py-5 sm:px-8">
            <p className="text-sm leading-6 text-stone-600">{page.legal}</p>
          </aside>
        </div>
      </main>
    </SiteFrame>
  );
}
