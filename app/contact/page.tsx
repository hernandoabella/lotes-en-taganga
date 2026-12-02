import type { Metadata } from "next";
import SiteFrame from "../components/SiteFrame";
import ContactInquiryForm from "../components/ContactInquiryForm";
import { WHATSAPP_CONTACTS, type Language } from "../lib/property-models";
import { localizedMetadata } from "../lib/seo";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }): Promise<Metadata> {
  const { lang: requestedLanguage } = await searchParams;
  const lang: Language = requestedLanguage === "es" ? "es" : "en";
  return localizedMetadata({
    lang,
    path: "/contact",
    languagePaths: { en: "/contact", es: "/contacto" },
    title: lang === "en" ? "Contact | Dumbira Natural Living" : "Contacto | Dumbira Natural Living",
    description: lang === "en"
      ? "Start a conversation about Dumbira Natural Living. Ask about availability, location and next steps."
      : "Conversemos sobre Dumbira Natural Living. Consulta sobre disponibilidad, ubicación y próximos pasos.",
  });
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang: requestedLanguage } = await searchParams;
  const lang: Language = requestedLanguage === "es" ? "es" : "en";
  const content = lang === "en"
    ? {
        eyebrow: "Start a conversation",
        title: "Start a conversation about the project.",
        intro: "Contact us for general information about Dumbira Natural Living, current availability or to discuss an informational visit. A construction budget is quoted separately with the architect.",
        choose: "Choose a WhatsApp number",
        message: "Hello, I would like to start a conversation about Dumbira Natural Living and learn about availability and next steps.",
        legal: "Tenure is reported as possession. Individual titles, subdivision approval, construction permissions and utility availability are not represented as confirmed. Seek independent legal review before making a decision.",
      }
    : {
        eyebrow: "Iniciemos una conversación",
        title: "Conversemos sobre el proyecto.",
        intro: "Contáctanos para recibir información general sobre Dumbira Natural Living, consultar disponibilidad o conversar sobre una visita informativa. El presupuesto de construcción se cotiza por separado con el arquitecto.",
        choose: "Elige un número de WhatsApp",
        message: "Hola, quisiera conversar sobre Dumbira Natural Living y conocer información sobre disponibilidad y próximos pasos.",
        legal: "La tenencia se reporta como posesión. No se presentan como confirmados títulos individuales, aprobación de subdivisión, permisos de construcción ni disponibilidad de servicios. Busca asesoría jurídica independiente antes de tomar una decisión.",
      };

  return (
    <SiteFrame lang={lang}>
      <main id="contenido" className="min-h-screen bg-[var(--ivory)] px-6 pb-20 pt-36 sm:px-10 sm:pb-28 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">{content.eyebrow}</p>
          <h1 className="editorial-heading mt-5 max-w-4xl text-4xl leading-tight text-[var(--forest)] sm:text-6xl">{content.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-600">{content.intro}</p>
          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <ContactInquiryForm lang={lang} />
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--forest)]">{content.choose}</h2>
              <div className="mt-5 flex flex-wrap gap-4">
                {WHATSAPP_CONTACTS.map((contact) => (
                  <a key={contact.number} href={`https://wa.me/${contact.number}?text=${encodeURIComponent(content.message)}`} target="_blank" rel="noopener noreferrer" className="button bg-[var(--forest)] text-white hover:bg-[var(--deep-forest)]">
                    WhatsApp · {contact.display} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <aside className="mt-12 max-w-4xl border-l-2 border-[var(--forest)] bg-white/70 px-6 py-5 sm:px-8">
            <p className="text-sm leading-6 text-stone-600">{content.legal}</p>
          </aside>
        </div>
      </main>
    </SiteFrame>
  );
}
