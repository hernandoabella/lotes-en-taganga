import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WebsiteJsonLd from "./components/WebsiteJsonLd";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "./lib/seo";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { headers } from "next/headers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: { default: "Dumbira Natural Living | Taganga, Santa Marta", template: "%s" },
  description: "Explore land area references and conceptual tropical home designs at Dumbira above Taganga, Santa Marta, Colombia. Published prices refer to land area only; tenure and availability require independent review.",
  alternates: {
    canonical: "/",
    languages: { en: "/", es: "/?lang=es", "x-default": "/" },
  },
  openGraph: {
    title: "Dumbira Natural Living | Taganga, Santa Marta",
    description: "Explore Dumbira land area references and conceptual tropical home designs above Taganga, Santa Marta, Colombia.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    alternateLocale: "es_CO",
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, alt: "Conceptual architectural visualization for Dumbira Natural Living" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dumbira Natural Living | Taganga, Santa Marta",
    description: "Discover the Dumbira mountain landscape above Taganga, Santa Marta, Colombia.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const language = (await headers()).get("x-site-language") ?? "en";
  return (
    <html lang={language}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <WebsiteJsonLd />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
