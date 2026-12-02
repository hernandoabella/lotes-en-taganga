"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiX } from "react-icons/fi";

const photographs = [
  { src: "/images/img9.jpg", category: "vegetation" }, { src: "/images/img5.jpg", category: "access" },
  { src: "/images/img1.jpg", category: "vegetation" }, { src: "/images/img14.jpg", category: "access" },
  { src: "/images/img23.jpg", category: "structures" }, { src: "/images/img24.jpg", category: "vegetation" },
  { src: "/images/img25.jpg", category: "views" }, { src: "/images/img31.jpg", category: "access" },
];

const categories = ["all", "access", "vegetation", "views", "structures"] as const;

const galleryCopy = {
  en: {
    eyebrow: "Gallery",
    title: "A closer look at Dumbira.",
    description: "Photographs of the landscape, vegetation, paths and existing structure.",
    enlarge: "Open photograph",
    close: "Close gallery",
    previous: "Previous photograph",
    next: "Next photograph",
    dialog: "Gallery",
    categoryLabels: { all: "All photos", access: "Access & paths", vegetation: "Vegetation", views: "Open areas", structures: "Existing structures" },
    photos: [
      ["Green hillside in the Dumbira area", "Hillsides and vegetation"],
      ["Access road surrounded by vegetation", "Access road"],
      ["Trees and vegetation on the property", "Property vegetation"],
      ["Path among the trees", "Wooded path"],
      ["Simple structure among the trees", "Existing structure"],
      ["Cactus and trees on the property", "Vegetation and landscape"],
      ["Open area beneath the trees", "Clearing among trees"],
      ["Natural path beneath the vegetation", "Path through the property"],
    ],
  },
  es: {
    eyebrow: "Galería",
    title: "Una mirada a Dumbira.",
    description: "Fotografías del paisaje, la vegetación, los caminos y la construcción existente.",
    enlarge: "Ampliar fotografía",
    close: "Cerrar galería",
    previous: "Fotografía anterior",
    next: "Fotografía siguiente",
    dialog: "Galería",
    categoryLabels: { all: "Todas las fotos", access: "Acceso y senderos", vegetation: "Vegetación", views: "Áreas abiertas", structures: "Construcciones existentes" },
    photos: [
      ["Ladera verde del entorno de Dumbira", "Laderas y vegetación"],
      ["Camino de acceso rodeado de vegetación", "Camino de acceso"],
      ["Árboles y vegetación en el predio", "Vegetación del predio"],
      ["Sendero entre árboles", "Sendero arbolado"],
      ["Construcción sencilla entre árboles", "Construcción existente"],
      ["Cactus y árboles en el terreno", "Vegetación y paisaje"],
      ["Zona abierta bajo la sombra de los árboles", "Claro entre árboles"],
      ["Camino natural bajo la vegetación", "Recorrido por el terreno"],
    ],
  },
} as const;

export default function Gallery({ lang }: { lang: "en" | "es" }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("all");
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const content = galleryCopy[lang];
  const isDialogOpen = activeIndex !== null;

  useEffect(() => {
    if (!isDialogOpen) {
      openerButtonRef.current?.focus();
      return;
    }
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((index) => index === null ? 0 : (index + 1) % photographs.length);
      if (event.key === "ArrowLeft") setActiveIndex((index) => index === null ? 0 : (index - 1 + photographs.length) % photographs.length);
      if (event.key === "Tab") {
        const controls = dialogRef.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])");
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isDialogOpen]);

  const activePhoto = activeIndex === null ? null : { src: photographs[activeIndex].src, alt: content.photos[activeIndex][0], caption: content.photos[activeIndex][1] };
  const visiblePhotos = photographs.map((photo, index) => ({ ...photo, index })).filter((photo) => activeCategory === "all" || photo.category === activeCategory);

  return (
    <section id="galeria" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">{content.eyebrow}</p>
            <h1 className="editorial-heading mt-5 text-4xl text-[var(--forest)] sm:text-5xl">{content.title}</h1>
          </div>
          <p className="max-w-md text-sm leading-6 text-stone-600">
            {content.description}
          </p>
        </div>

        <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label={lang === "en" ? "Filter photographs" : "Filtrar fotografías"}>
          {categories.map((category) => <button key={category} type="button" aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)} className={`min-h-10 border px-4 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--forest)] ${activeCategory === category ? "border-[var(--forest)] bg-[var(--forest)] text-white" : "border-stone-300 bg-white text-stone-600 hover:border-[var(--forest)] hover:text-[var(--forest)]"}`}>{content.categoryLabels[category]}</button>)}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {visiblePhotos.map(({ src, index }) => (
            <button
              key={src}
              type="button"
              onClick={(event) => { openerButtonRef.current = event.currentTarget; setActiveIndex(index); }}
              aria-label={`${content.enlarge}: ${content.photos[index][1]}`}
              className={`group relative block w-full overflow-hidden bg-[var(--ivory)] text-left ${index === 0 || index === 5 ? "aspect-[4/5] lg:row-span-2 lg:aspect-auto" : "aspect-[4/3]"}`}
            >
              <Image
                src={src}
                alt={content.photos[index][0]}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80" />
              <span className="absolute bottom-3 left-3 right-3 text-xs font-medium text-white sm:bottom-5 sm:left-5 sm:text-sm">{content.photos[index][1]}</span>
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${content.dialog}: ${activePhoto.caption}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <button ref={closeButtonRef} type="button" aria-label={content.close} onClick={() => setActiveIndex(null)} className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center text-2xl text-white sm:right-8 sm:top-8">
            <FiX aria-hidden="true" />
          </button>
          <button type="button" aria-label={content.previous} onClick={(event) => { event.stopPropagation(); setActiveIndex((activeIndex! - 1 + photographs.length) % photographs.length); }} className="absolute left-2 z-10 flex h-12 w-12 items-center justify-center text-2xl text-white sm:left-8">
            <FiArrowLeft aria-hidden="true" />
          </button>
          <figure className="relative flex h-[78vh] w-full max-w-6xl flex-col items-center justify-center" onClick={(event) => event.stopPropagation()}>
            <div className="relative min-h-0 w-full flex-1">
              <Image src={activePhoto.src} alt={activePhoto.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <figcaption className="pt-4 text-center text-sm text-white/80">{activePhoto.caption} · {(activeIndex ?? 0) + 1} / {photographs.length}</figcaption>
          </figure>
          <button type="button" aria-label={content.next} onClick={(event) => { event.stopPropagation(); setActiveIndex((activeIndex! + 1) % photographs.length); }} className="absolute right-2 z-10 flex h-12 w-12 items-center justify-center text-2xl text-white sm:right-8">
            <FiArrowRight aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
