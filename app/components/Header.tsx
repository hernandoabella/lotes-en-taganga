"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";

type Language = "en" | "es";

export default function Header({ lang }: { lang: Language }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isEnglish = lang === "en";
  const links = isEnglish
    ? [["Home", "/"], ["Gallery", "/galeria"], ["Models", "/modelos"], ["Location", "/ubicacion"], ["Blog", "/blog"], ["Contact", "/contact"]]
    : [["Inicio", "/"], ["Galería", "/galeria"], ["Modelos", "/modelos"], ["Ubicación", "/ubicacion"], ["Blog", "/blog"], ["Contacto", "/contacto"]];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const changeLanguage = (language: Language) => {
    window.location.assign(`${pathname}?lang=${language}${window.location.hash}`);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/15 bg-[var(--ivory)]/95 text-[var(--forest)] shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-[7rem] max-w-7xl items-center justify-between px-5 sm:px-10 lg:px-16">
        <Link href="#contenido" className="sr-only z-50 bg-[var(--forest)] px-4 py-3 text-sm font-semibold text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-2">{isEnglish ? "Skip to content" : "Saltar al contenido"}</Link>
        <Link href={`/?lang=${lang}#inicio`} aria-current={pathname === "/" ? "page" : undefined} aria-label={isEnglish ? "Dumbira Natural Living, home" : "Dumbira Natural Living, inicio"} className="group relative flex flex-col leading-none">
          <Image src="/logo.png" alt="Dumbira Natural Living" width={1536} height={1024} priority sizes="144px" className="h-24 w-36 rounded-sm border border-[var(--forest)]/10 bg-white object-contain shadow-sm transition-transform group-hover:scale-[1.02]" />
        </Link>

        <nav aria-label={isEnglish ? "Main navigation" : "Navegación principal"} className="hidden items-center gap-6 xl:flex xl:gap-7">
          {links.map(([label, href]) => (
            <Link key={label} href={`${href}?lang=${lang}`} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined} className={`relative py-2 text-xs font-medium transition-colors hover:text-[var(--forest)] xl:text-sm ${pathname === href || pathname.startsWith(`${href}/`) ? "text-[var(--forest)] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[var(--forest)]" : "text-stone-700"}`}>
              {label}
            </Link>
          ))}
        </nav>

        <div role="group" className="hidden items-center gap-1 text-xs font-semibold xl:flex" aria-label={isEnglish ? "Language" : "Idioma"}>
          <button type="button" aria-label="English" aria-current={isEnglish ? "true" : undefined} onClick={() => changeLanguage("en")} className={`px-1.5 py-2 ${isEnglish ? "text-[var(--forest)]" : "text-stone-400 hover:text-[var(--forest)]"}`}>EN</button>
          <span aria-hidden="true" className="text-stone-300">/</span>
          <button type="button" aria-label="Español" aria-current={!isEnglish ? "true" : undefined} onClick={() => changeLanguage("es")} className={`px-1.5 py-2 ${!isEnglish ? "text-[var(--forest)]" : "text-stone-400 hover:text-[var(--forest)]"}`}>ES</button>
        </div>

        <button
          type="button"
          aria-label={open ? (isEnglish ? "Close menu" : "Cerrar menú") : (isEnglish ? "Open menu" : "Abrir menú")}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="inline-flex h-10 w-10 items-center justify-center text-2xl text-[var(--forest)] xl:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <>
          <button type="button" aria-label={isEnglish ? "Close menu" : "Cerrar menú"} className="fixed inset-0 top-[7rem] z-40 bg-black/25 xl:hidden" onClick={() => setOpen(false)} />
          <nav id="mobile-navigation" aria-label={isEnglish ? "Mobile navigation" : "Navegación móvil"} className="absolute inset-x-0 top-full z-50 border-t border-stone-200 bg-[var(--ivory)] px-6 py-5 shadow-lg xl:hidden">
            {links.map(([label, href]) => (
              <Link key={label} href={`${href}?lang=${lang}`} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined} onClick={() => setOpen(false)} className={`block border-b border-stone-200 py-3 text-sm last:border-0 ${pathname === href || pathname.startsWith(`${href}/`) ? "border-l-2 border-l-[var(--forest)] pl-3 font-semibold text-[var(--forest)]" : "text-[var(--charcoal)]"}`}>
                {label}
              </Link>
            ))}
            <div role="group" className="flex items-center gap-3 pt-4 text-sm font-semibold" aria-label={isEnglish ? "Language" : "Idioma"}>
              <button type="button" aria-current={isEnglish ? "true" : undefined} onClick={() => changeLanguage("en")} className={isEnglish ? "text-[var(--forest)]" : "text-stone-400"}>English</button>
              <span aria-hidden="true" className="text-stone-300">/</span>
              <button type="button" aria-current={!isEnglish ? "true" : undefined} onClick={() => changeLanguage("es")} className={!isEnglish ? "text-[var(--forest)]" : "text-stone-400"}>Español</button>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
