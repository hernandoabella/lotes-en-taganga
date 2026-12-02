export type Language = "en" | "es";

export const PROPERTY_MODELS = [
  {
    slug: "nature-living",
    number: "01",
    area: { en: "600 m²", es: "600 m²" },
    price: { en: "≈ $11,442 USD", es: "$40.000.000 COP" },
    priceCOP: "$40.000.000 COP",
    name: { en: "Nature Living", es: "Nature Living" },
    image: "/images/600m2.png",
    alt: {
      en: "Concept board for a 600 square metre reference area, with a tropical home, floor plan, interior and garden views",
      es: "Lámina conceptual para un área de referencia de 600 metros cuadrados, con vivienda tropical, plano, interiores y jardín",
    },
    description: {
      en: "A conceptual idea for a compact tropical residence in a natural setting, with a terrace and garden.",
      es: "Una idea conceptual para una vivienda tropical compacta en un entorno natural, con terraza y jardín.",
    },
    features: {
      en: ["Compact tropical residence concept", "Terrace and garden concept", "Illustrative floor plan and interior views"],
      es: ["Propuesta de vivienda tropical compacta", "Concepto con terraza y jardín", "Plano ilustrativo y vistas interiores"],
    },
  },
  {
    slug: "tropical-residence",
    number: "02",
    area: { en: "1,000 m²", es: "1.000 m²" },
    price: { en: "≈ $22,885 USD", es: "$80.000.000 COP" },
    priceCOP: "$80.000.000 COP",
    name: { en: "Tropical Residence", es: "Tropical Residence" },
    image: "/images/1000m2.png",
    alt: {
      en: "Concept board for a 1,000 square metre reference area, showing a tropical residence, floor plan, interiors and pool",
      es: "Lámina conceptual para un área de referencia de 1.000 metros cuadrados, con vivienda tropical, plano, interiores y piscina",
    },
    description: {
      en: "A more spacious tropical residence concept with a social terrace, landscaped garden and an optional pool.",
      es: "Una propuesta de vivienda tropical más amplia, con terraza social, jardín y piscina opcional.",
    },
    features: {
      en: ["More spacious residence concept", "Social terrace and tropical garden", "Optional pool shown in the concept"],
      es: ["Propuesta de vivienda de mayor amplitud", "Terraza social y jardín tropical", "Piscina opcional en el concepto"],
    },
  },
  {
    slug: "private-mountain-estate",
    number: "03",
    area: { en: "2,000 m²", es: "2.000 m²" },
    price: { en: "≈ $42,909 USD", es: "$150.000.000 COP" },
    priceCOP: "$150.000.000 COP",
    name: { en: "Private Mountain Estate", es: "Private Mountain Estate" },
    image: "/images/2000m2.png",
    alt: {
      en: "Concept board for a 2,000 square metre reference area, showing a large tropical home, floor plans, interiors and outdoor areas",
      es: "Lámina conceptual para un área de referencia de 2.000 metros cuadrados, con vivienda amplia, planos, interiores y zonas exteriores",
    },
    description: {
      en: "A larger residential concept exploring outdoor space, separation and a connection with the mountain landscape.",
      es: "Una propuesta residencial de mayor extensión que explora espacios exteriores, separación y conexión con el paisaje de montaña.",
    },
    features: {
      en: ["Larger residential concept", "Expanded garden and outdoor areas", "Illustrative interior and floor plan views"],
      es: ["Propuesta residencial de mayor extensión", "Jardín y zonas exteriores amplias", "Vistas interiores y plano ilustrativos"],
    },
  },
  {
    slug: "exclusive-nature-estate",
    number: "04",
    area: { en: "10,000 m²", es: "10.000 m²" },
    price: { en: "≈ $85,818 USD", es: "$300.000.000 COP" },
    priceCOP: "$300.000.000 COP",
    name: { en: "Exclusive Nature Estate", es: "Exclusive Nature Estate" },
    image: "/images/10000m2-v2.png",
    alt: {
      en: "Concept board for a 10,000 square metre reference area, with a tropical estate visualization, floor plan, interior and landscape views",
      es: "Lámina conceptual para un área de referencia de 10.000 metros cuadrados, con visualización de vivienda, plano, interiores y paisaje",
    },
    description: {
      en: "A one-hectare reference concept for an independent residence within a broad natural landscape.",
      es: "Una propuesta de referencia de una hectárea para una vivienda independiente en un paisaje natural amplio.",
    },
    features: {
      en: ["One-hectare reference area", "Independent residence concept", "Extensive natural landscape visualization"],
      es: ["Área de referencia de una hectárea", "Propuesta de vivienda independiente", "Visualización de un paisaje natural amplio"],
    },
  },
] as const;

export const WHATSAPP_CONTACTS = [
  { display: "+57 324 207 3749", number: "573242073749" },
  { display: "+57 304 393 2597", number: "573043932597" },
] as const;

export const modelPageCopy = {
  en: {
    sectionEyebrow: "Concept models",
    sectionTitle: "Your land. Your home. Your nature.",
    sectionIntro: "Compare four conceptual residential ideas by reference land area. Select a model to see its individual presentation and contact options.",
    landArea: "Reference land area",
    landPrice: "LAND PRICE ONLY",
    priceCaveat: "Approximate USD conversion at COP 3,495.77 per USD (Colombia TRM, Dec 1, 2026). Final price is established in COP.",
    constructionExcluded: "Construction not included. The construction budget is quoted separately with the architect.",
    priceScope: "The published amount refers only to this reference land area. It does not include construction or confirm an individually titled or approved lot.",
    conceptLabel: "Conceptual architectural proposal",
    viewDetails: "View this model",
    noticeTitle: "Important information",
    notice: "Published prices refer exclusively to the indicated reference land area; construction, materials, finishes and additional work are not included. These areas are not building areas and do not represent individually titled or legally available lots. Renderings and floor plans are concepts, not approved construction plans or images of existing buildings. Tenure, availability, subdivision, land use, environmental conditions, utilities and permits require independent verification. Do not make reservations or payments before confirming legal status and applicable authorizations.",
    askOnWhatsApp: "Ask on WhatsApp",
    detailsHeading: "Model overview",
    featuresHeading: "Concept features",
    backToModels: "All models",
    backHome: "Home",
  },
  es: {
    sectionEyebrow: "Modelos conceptuales",
    sectionTitle: "Tu terreno. Tu hogar. Tu naturaleza.",
    sectionIntro: "Compara cuatro propuestas residenciales conceptuales por área de terreno de referencia. Elige un modelo para ver su presentación individual y las opciones de contacto.",
    landArea: "Área de terreno de referencia",
    landPrice: "PRECIO SOLO TERRENO",
    priceCaveat: "Equivalencia aproximada en USD a COP 3.495,77 por dólar (TRM de Colombia, 1 dic. 2026). El precio definitivo se establece en COP.",
    constructionExcluded: "Construcción no incluida. El presupuesto de obra se cotiza por separado con el arquitecto.",
    priceScope: "El valor publicado corresponde solo a esta área de terreno de referencia. No incluye construcción ni confirma un lote individualizado o aprobado.",
    conceptLabel: "Propuesta arquitectónica conceptual",
    viewDetails: "Ver este modelo",
    noticeTitle: "Información importante",
    notice: "Los precios publicados corresponden exclusivamente al área de terreno de referencia indicada; no incluyen construcción, materiales, acabados ni obras adicionales. Estas áreas no son áreas construidas ni representan lotes individualizados con título o legalmente disponibles. Las imágenes y los planos son conceptos, no diseños aprobados ni fotografías de edificaciones existentes. La tenencia, disponibilidad, subdivisión, uso del suelo, condiciones ambientales, servicios y permisos requieren verificación independiente. No realices reservas ni pagos antes de confirmar la situación jurídica y las autorizaciones aplicables.",
    askOnWhatsApp: "Consultar por WhatsApp",
    detailsHeading: "Resumen del modelo",
    featuresHeading: "Características conceptuales",
    backToModels: "Todos los modelos",
    backHome: "Inicio",
  },
} as const;

export const whatsappMessageForModel = (lang: Language, model: (typeof PROPERTY_MODELS)[number]) => {
  if (lang === "en") {
    return `Hello, I am interested in the ${model.area.en} property at Dumbira Natural Living (${model.name.en}). The approximate advertised land price is ${model.price.en}, converted from ${model.priceCOP} at the Dec 1, 2026 Colombia TRM. I would like more information about availability and construction options.`;
  }
  return `Hola, estoy interesado en el terreno de ${model.area.es} de Dumbira Natural Living (${model.name.es}). El precio publicado del terreno es ${model.price.es}. Me gustaría recibir información sobre disponibilidad y opciones de construcción.`;
};
