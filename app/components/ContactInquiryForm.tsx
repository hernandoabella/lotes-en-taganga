"use client";

import { useState, type FormEvent } from "react";
import { PROPERTY_MODELS, WHATSAPP_CONTACTS, type Language } from "../lib/property-models";
import { FiArrowUpRight } from "react-icons/fi";
import { track } from "@vercel/analytics";

export default function ContactInquiryForm({ lang }: { lang: Language }) {
  const en = lang === "en";
  const [error, setError] = useState("");
  const label = en ? {
    title: "Send an inquiry",
    name: "Your name",
    email: "Email address",
    phone: "WhatsApp or phone number",
    area: "Area of interest",
    choose: "Choose an area",
    general: "General information",
    destination: "Send inquiry to",
    consent: "I authorize sharing the information entered here with the selected WhatsApp contact so they can respond to my inquiry. This website does not store the form submission.",
    submit: "Continue to WhatsApp",
    contactRequired: "Enter an email address or phone number so we can reply.",
    consentRequired: "Please authorize sharing your inquiry to continue.",
    note: "Your message opens in WhatsApp for you to review and send.",
  } : {
    title: "Enviar una consulta",
    name: "Tu nombre",
    email: "Correo electrónico",
    phone: "WhatsApp o teléfono",
    area: "Área de interés",
    choose: "Elige un área",
    general: "Información general",
    destination: "Enviar consulta a",
    consent: "Autorizo compartir la información ingresada aquí con el contacto de WhatsApp seleccionado para que responda mi consulta. Este sitio web no almacena el envío del formulario.",
    submit: "Continuar a WhatsApp",
    contactRequired: "Ingresa un correo o teléfono para que podamos responderte.",
    consentRequired: "Autoriza compartir tu consulta para continuar.",
    note: "El mensaje se abrirá en WhatsApp para que lo revises y lo envíes.",
  };

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    if (!email && !phone) {
      setError(label.contactRequired);
      form.querySelector<HTMLInputElement>('input[name="email"]')?.focus();
      return;
    }
    if (!data.get("consent")) {
      setError(label.consentRequired);
      form.querySelector<HTMLInputElement>('input[name="consent"]')?.focus();
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const areaSlug = String(data.get("area") ?? "");
    const selectedModel = PROPERTY_MODELS.find((model) => model.slug === areaSlug);
    const area = selectedModel ? selectedModel.area[lang] : label.general;
    const recipient = WHATSAPP_CONTACTS.find((contact) => contact.number === data.get("recipient")) ?? WHATSAPP_CONTACTS[0];
    const message = en
      ? `Hello, my name is ${name}. I am interested in ${area} at Dumbira Natural Living. ${email ? `Email: ${email}. ` : ""}${phone ? `Phone/WhatsApp: ${phone}. ` : ""}Please share information about availability and the project. I understand published prices refer to land area only; construction is quoted separately.`
      : `Hola, mi nombre es ${name}. Me interesa ${area} en Dumbira Natural Living. ${email ? `Correo: ${email}. ` : ""}${phone ? `Teléfono/WhatsApp: ${phone}. ` : ""}Por favor, compárteme información sobre disponibilidad y el proyecto. Entiendo que los precios publicados corresponden solo al área del terreno; la construcción se cotiza por separado.`;
    track("contact_inquiry_started", { language: lang, area: selectedModel?.slug ?? "general" });
    window.location.assign(`https://wa.me/${recipient.number}?text=${encodeURIComponent(message)}`);
  }

  const inputClass = "mt-2 min-h-12 w-full border border-stone-300 bg-white px-3 text-sm text-[var(--charcoal)] outline-none transition placeholder:text-stone-400 focus:border-[var(--forest)] focus:ring-2 focus:ring-[var(--forest)]/15";

  return (
    <form onSubmit={submitInquiry} className="border border-[var(--forest)]/10 bg-white p-5 shadow-sm sm:p-7">
      <h2 className="editorial-heading text-2xl text-[var(--forest)]">{label.title}</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-[var(--charcoal)] sm:col-span-2">{label.name}<input className={inputClass} type="text" name="name" autoComplete="name" required maxLength={100} /></label>
        <label className="text-sm font-medium text-[var(--charcoal)]">{label.email}<input className={inputClass} type="email" name="email" autoComplete="email" maxLength={160} /></label>
        <label className="text-sm font-medium text-[var(--charcoal)]">{label.phone}<input className={inputClass} type="tel" name="phone" autoComplete="tel" maxLength={40} /></label>
        <label className="text-sm font-medium text-[var(--charcoal)]">{label.area}<select className={inputClass} name="area" defaultValue=""><option value="">{label.choose}</option><option value="general">{label.general}</option>{PROPERTY_MODELS.map((model) => <option key={model.slug} value={model.slug}>{model.name[lang]} · {model.area[lang]}</option>)}</select></label>
        <label className="text-sm font-medium text-[var(--charcoal)]">{label.destination}<select className={inputClass} name="recipient" defaultValue={WHATSAPP_CONTACTS[0].number}>{WHATSAPP_CONTACTS.map((contact) => <option key={contact.number} value={contact.number}>{contact.display}</option>)}</select></label>
      </div>
      <label className="mt-5 flex cursor-pointer items-start gap-3 text-xs leading-5 text-stone-600"><input className="mt-1 h-4 w-4 shrink-0 accent-[var(--forest)]" type="checkbox" name="consent" required /><span>{label.consent}</span></label>
      {error && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{error}</p>}
      <button type="submit" className="group mt-6 inline-flex min-h-12 w-full items-center justify-between gap-5 bg-[var(--forest)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--deep-forest)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--forest)] sm:w-auto"><span>{label.submit}</span><FiArrowUpRight aria-hidden="true" className="text-lg transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></button>
      <p className="mt-3 text-[11px] leading-5 text-stone-500">{label.note}</p>
    </form>
  );
}
