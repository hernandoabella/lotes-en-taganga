import { FiArrowUpRight } from "react-icons/fi";
import type { Language } from "../lib/property-models";

const latitude = 11.2713904;
const longitude = -74.1844314;
const mapQuery = `${latitude},${longitude}`;

export default function ProjectMap({ lang }: { lang: Language }) {
  const en = lang === "en";
  return (
    <section aria-labelledby="map-heading" className="mt-12">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{en ? "Map" : "Mapa"}</p>
          <h2 id="map-heading" className="editorial-heading mt-3 text-2xl text-[var(--forest)] sm:text-3xl">{en ? "Dumbira project location" : "Ubicación del proyecto Dumbira"}</h2>
        </div>
        <a href={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}`} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-10 items-center gap-3 border border-[var(--forest)] px-4 py-2 text-xs font-semibold text-[var(--forest)] transition hover:bg-[var(--forest)] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--forest)]">
          {en ? "Open in Google Maps" : "Abrir en Google Maps"}<FiArrowUpRight aria-hidden="true" className="text-base transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
      <div className="aspect-[4/3] overflow-hidden border border-[var(--forest)]/10 bg-[var(--sand)] sm:aspect-[16/8]">
        <iframe
          title={en ? "Map showing the Dumbira project location above Taganga" : "Mapa con la ubicación del proyecto Dumbira sobre Taganga"}
          src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=18&output=embed`}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <p className="mt-3 text-xs leading-5 text-stone-500">{en ? "The pin marks the project location; it does not define surveyed property boundaries or individual areas." : "El pin indica la ubicación del proyecto; no define linderos medidos ni áreas individuales."}</p>
    </section>
  );
}
