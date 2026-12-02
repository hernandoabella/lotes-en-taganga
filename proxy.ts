import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const languageParam = request.nextUrl.searchParams.get("lang");
  const pathname = request.nextUrl.pathname;
  if (pathname === "/naturaleza") {
    const language = languageParam === "en" || languageParam === "es" ? languageParam : "es";
    return NextResponse.redirect(new URL(`/?lang=${language}#paisaje`, request.url), 308);
  }
  if (pathname === "/faq" || pathname === "/preguntas-frecuentes") {
    const language = languageParam === "en" || languageParam === "es" ? languageParam : pathname === "/faq" ? "en" : "es";
    return NextResponse.redirect(new URL(`/?lang=${language}#preguntas-frecuentes`, request.url), 308);
  }
  const spanishPath = ["/contacto", "/preguntas-frecuentes", "/propiedad", "/galeria", "/ubicacion", "/modelos", "/blog"]
    .some((path) => pathname === path || pathname.startsWith(`${path}/`));
  const defaultLanguage = pathname === "/" || pathname === "/contact" || pathname === "/faq" ? "en" : spanishPath ? "es" : "en";
  const language = languageParam === "es" || languageParam === "en" ? languageParam : defaultLanguage;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-site-language", language);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
