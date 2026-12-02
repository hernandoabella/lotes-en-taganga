import Header from "../components/Header";
import PropertyModels from "../components/PropertyModels";
import SiteFooter from "../components/SiteFooter";
import type { Language } from "../lib/property-models";
import { localizedMetadata } from "../lib/seo";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang: requestedLanguage } = await searchParams;
  const lang: Language = requestedLanguage === "en" ? "en" : "es";
  return localizedMetadata({
    lang,
    path: "/modelos",
    title: lang === "en" ? "Concept Home Models by Land Area | Dumbira Natural Living" : "Modelos conceptuales por área de terreno | Dumbira Natural Living",
    description: lang === "en"
      ? "Compare four conceptual residential models by reference land area. Published prices refer to land only; construction is quoted separately."
      : "Compara cuatro modelos residenciales conceptuales por área de terreno de referencia. Los precios corresponden solo al terreno; la construcción se cotiza aparte.",
  });
}

export default async function ModelsPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang: requestedLanguage } = await searchParams;
  const lang: Language = requestedLanguage === "en" ? "en" : "es";

  return (
    <>
      <Header lang={lang} />
      <main id="contenido" className="min-h-screen pt-28"><PropertyModels lang={lang} /></main>
      <SiteFooter lang={lang} />
    </>
  );
}
