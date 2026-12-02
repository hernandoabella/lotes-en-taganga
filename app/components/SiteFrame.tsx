import Header from "./Header";
import SiteFooter from "./SiteFooter";
import type { Language } from "../lib/property-models";

export default function SiteFrame({ lang, children }: { lang: Language; children: React.ReactNode }) {
  return (
    <>
      <Header lang={lang} />
      {children}
      <SiteFooter lang={lang} />
    </>
  );
}
