"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { sendInquiry, type InquiryState } from "@/app/actions";
import Link from "next/link";
import { type Lang, privacyHref, ui } from "@/lib/i18n";
import { track } from "@/lib/analytics";
import { site, whatsappLink } from "@/lib/site";
import { ViberIcon, WhatsAppIcon } from "./Icons";
import { INQUIRY_EVENT } from "./InquiryLink";

type Option = { value: string; label: string };

export function InquiryForm({
  lang,
  packageOptions,
  serviceOptions,
}: {
  lang: Lang;
  packageOptions: Option[];
  serviceOptions: Option[];
}) {
  const t = ui[lang].form;
  const [state, action, pending] = useActionState<InquiryState, FormData>(sendInquiry, { status: "idle" });
  const [pkg, setPkg] = useState("");
  const [minDate, setMinDate] = useState<string>();
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const allOptions = [...packageOptions, ...serviceOptions];

  // Paket iz URL-a (/?paket=slug#upit) ili iz klika na karticu na istoj strani
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("paket");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- čitanje URL-a je moguće tek na klijentu
    if (fromUrl && allOptions.some((o) => o.value === fromUrl)) setPkg(fromUrl);
    setMinDate(new Date().toISOString().slice(0, 10));
    const onSelect = (e: Event) => setPkg((e as CustomEvent<string>).detail);
    window.addEventListener(INQUIRY_EVENT, onSelect);
    return () => window.removeEventListener(INQUIRY_EVENT, onSelect);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function buildMessage() {
    const fd = new FormData(formRef.current!);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const label = allOptions.find((o) => o.value === get("package"))?.label;
    const date = get("date") ? get("date").split("-").reverse().join(".") + "." : "";
    const lines = [
      t.msgHello(lang === "en" ? site.altName : site.name),
      label && `${t.msgPackage}: ${label}`,
      date && `${t.msgDate}: ${date}`,
      get("guests") && `${t.msgGuests}: ${get("guests")}`,
      get("message") && `\n${get("message")}`,
      get("name") && `\n${get("name")}${get("phone") ? `, ${get("phone")}` : ""}`,
    ];
    return lines.filter(Boolean).join("\n");
  }

  async function viaViber() {
    try {
      await navigator.clipboard.writeText(buildMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 6000);
    } catch {
      /* clipboard nije dostupan — samo otvaramo Viber */
    }
    window.location.href = site.phone.viber;
  }

  const pkgLabel = allOptions.find((o) => o.value === pkg)?.label;

  // Konverzija: uspješno poslat upit (sa nazivom paketa)
  const tracked = useRef(false);
  useEffect(() => {
    if (state.status !== "success" || tracked.current) return;
    tracked.current = true;
    track("generate_lead", { package_name: pkgLabel ?? "(nije izabran)", form_language: lang });
  }, [state.status, pkgLabel, lang]);

  const err = state.fieldErrors ?? {};
  const fieldWrap = "flex flex-col gap-2";
  const errText = "text-xs text-red-700";

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-[2px] bg-cream p-8 ring-1 ring-stone md:p-12">
        <p className="eyebrow text-gold-ink">{t.sentEyebrow}</p>
        <p className="h-display mt-4 text-3xl text-pine-800 md:text-4xl">{t.thanks}</p>
        <p className="mt-4 text-ink-soft">{state.message} {t.urgent(site.phone.display)}</p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      // Akcija se poziva ručno da React ne bi ispraznio formu kad slanje ne uspije
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => action(fd));
      }}
      noValidate className="rounded-[2px] bg-cream p-6 ring-1 ring-stone sm:p-8 md:p-10">
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <div className={fieldWrap}>
          <label htmlFor="f-name" className="label">
            {t.name}
          </label>
          <input id="f-name" name="name" required autoComplete="name" className="field" aria-invalid={!!err.name} />
          {err.name && <span className={errText}>{err.name}</span>}
        </div>
        <div className={fieldWrap}>
          <label htmlFor="f-phone" className="label">
            {t.phone}
          </label>
          <input
            id="f-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="06x xxx xxx"
            className="field"
            aria-invalid={!!err.phone}
          />
          {err.phone && <span className={errText}>{err.phone}</span>}
        </div>
        <div className={fieldWrap}>
          <label htmlFor="f-email" className="label">
            {t.email}
          </label>
          <input id="f-email" name="email" type="email" autoComplete="email" className="field" aria-invalid={!!err.email} />
          {err.email && <span className={errText}>{err.email}</span>}
        </div>
        <div className={fieldWrap}>
          <label htmlFor="f-package" className="label">
            {t.package}
          </label>
          <select id="f-package" name="package" value={pkg} onChange={(e) => setPkg(e.target.value)} className="field">
            <option value="">{t.undecided}</option>
            <optgroup label={t.packagesGroup}>
              {packageOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </optgroup>
            <optgroup label={t.servicesGroup}>
              {serviceOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </optgroup>
          </select>
        </div>
        <div className={fieldWrap}>
          <label htmlFor="f-date" className="label">
            {t.date}
          </label>
          <input id="f-date" name="date" type="date" min={minDate} className="field" aria-invalid={!!err.date} />
          {err.date && <span className={errText}>{err.date}</span>}
        </div>
        <div className={fieldWrap}>
          <label htmlFor="f-guests" className="label">
            {t.guests}
          </label>
          <input
            id="f-guests"
            name="guests"
            type="number"
            min={1}
            max={999}
            inputMode="numeric"
            className="field"
            aria-invalid={!!err.guests}
          />
          {err.guests && <span className={errText}>{err.guests}</span>}
        </div>
        <div className={`${fieldWrap} sm:col-span-2`}>
          <label htmlFor="f-message" className="label">
            {t.message}
          </label>
          <textarea
            id="f-message"
            name="message"
            rows={4}
            placeholder={t.messagePlaceholder}
            className="field resize-y"
          />
        </div>
        {/* Honeypot */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="f-company">Firma</label>
          <input id="f-company" name="company" tabIndex={-1} autoComplete="off" />
          <input type="hidden" name="lang" value={lang} />
        </div>
      </div>

      {state.message && state.status !== "idle" && (
        <p role="alert" className="mt-6 rounded-[2px] bg-sand px-4 py-3 text-sm text-ink">
          {state.message}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
        <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">
          {pending ? t.sending : t.submit}
        </button>
        <span className="text-xs uppercase tracking-[0.16em] text-ink-soft sm:px-2">{t.or}</span>
        <a
          href={whatsappLink()}
          data-package={pkgLabel}
          onClick={(e) => {
            e.preventDefault();
            window.open(whatsappLink(buildMessage()), "_blank", "noopener");
          }}
          className="btn btn-ghost"
        >
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp
        </a>
        <a
          href={site.phone.viber}
          data-package={pkgLabel}
          onClick={(e) => {
            e.preventDefault();
            viaViber();
          }}
          className="btn btn-ghost"
        >
          <ViberIcon className="h-5 w-5" /> Viber
        </a>
      </div>
      <p className="mt-4 text-xs text-ink-soft" aria-live="polite">
        {copied ? t.copied : t.hint}
      </p>
      <p className="mt-1 text-xs text-ink-soft">
        {t.privacy}{" "}
        <Link href={privacyHref(lang)} className="underline underline-offset-4 hover:text-pine-800">
          {t.privacyLink}
        </Link>
      </p>
    </form>
  );
}
