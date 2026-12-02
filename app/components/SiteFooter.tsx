import Link from "next/link";
import type { Language } from "../lib/property-models";

const links = {
  en: [
    ["Home", "/"], ["Gallery", "/galeria"],
    ["Models", "/modelos"], ["Location", "/ubicacion"], ["Blog", "/blog"], ["Contact", "/contact"],
  ],
  es: [
    ["Inicio", "/"], ["Galería", "/galeria"],
    ["Modelos", "/modelos"], ["Ubicación", "/ubicacion"], ["Blog", "/blog"], ["Contacto", "/contacto"],
  ],
} as const;

export default function SiteFooter({ lang }: { lang: Language }) {
  return (
    <footer className="bg-[var(--deep-forest)] px-6 pb-8 text-white/65 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl border-t border-white/15 pt-6">
        <div className="flex flex-col gap-8 py-4 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p className="leading-5">Taganga<br />Santa Marta · Colombia</p>
          <nav aria-label={lang === "en" ? "Footer navigation" : "Enlaces del pie de página"} className="flex flex-wrap gap-x-5 gap-y-2 sm:max-w-md sm:justify-end">
            {links[lang].map(([label, href]) => <Link key={href} href={`${href}?lang=${lang}`} className="hover:text-white">{label}</Link>)}
          </nav>
        </div>
        <p className="mt-5 text-[11px]">© {new Date().getFullYear()} Dumbira Natural Living</p>
      </div>
    </footer>
  );
}
