"use server";

import { packages, specialServices } from "@/content/sr/packages";
import { site } from "@/lib/site";

export type InquiryState = {
  status: "idle" | "success" | "error" | "not-configured";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "phone" | "email" | "guests" | "date", string>>;
};

const clean = (v: FormDataEntryValue | null, max = 200) => String(v ?? "").trim().slice(0, max);

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Slanje upita na email preko Resend REST API-ja (bez dodatnih paketa).
 * Potrebne env varijable (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY      — API ključ sa resend.com
 *   INQUIRY_TO_EMAIL    — adresa na koju stižu upiti
 *   INQUIRY_FROM_EMAIL  — pošiljalac sa verifikovanog domena, npr. "Vila 4 Masline <upit@domen.ba>"
 */
export async function sendInquiry(_prev: InquiryState, formData: FormData): Promise<InquiryState> {
  // Honeypot — botovi popune skriveno polje
  if (clean(formData.get("company"))) return { status: "success" };

  const name = clean(formData.get("name"), 120);
  const phone = clean(formData.get("phone"), 40);
  const email = clean(formData.get("email"), 160);
  const pkgSlug = clean(formData.get("package"), 80);
  const date = clean(formData.get("date"), 20);
  const guests = clean(formData.get("guests"), 4);
  const message = clean(formData.get("message"), 3000);

  const fieldErrors: InquiryState["fieldErrors"] = {};
  if (name.length < 2) fieldErrors.name = "Unesite ime.";
  if (phone.replace(/[^\d]/g, "").length < 6) fieldErrors.phone = "Unesite broj telefona.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fieldErrors.email = "Email adresa nije ispravna.";
  if (guests && !/^\d{1,3}$/.test(guests)) fieldErrors.guests = "Unesite broj.";
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) fieldErrors.date = "Datum nije ispravan.";
  if (Object.keys(fieldErrors).length) return { status: "error", message: "Provjerite označena polja.", fieldErrors };

  const { RESEND_API_KEY, INQUIRY_TO_EMAIL, INQUIRY_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !INQUIRY_TO_EMAIL) {
    return {
      status: "not-configured",
      message: "Slanje emailom trenutno nije dostupno — pošaljite upit preko WhatsApp-a ili Vibera, ili nas pozovite.",
    };
  }

  const pkgName =
    packages.find((p) => p.slug === pkgSlug)?.name ??
    specialServices.items.find((s) => s.key === pkgSlug)?.name ??
    "Nije izabran";
  const dateFmt = date ? date.split("-").reverse().join(".") + "." : "—";

  const rows: [string, string][] = [
    ["Ime", name],
    ["Telefon", phone],
    ["Email", email || "—"],
    ["Paket", pkgName],
    ["Datum", dateFmt],
    ["Broj gostiju", guests || "—"],
    ["Poruka", message || "—"],
  ];

  const html = `<h2 style="font-family:Georgia,serif;color:#2c4231">Novi upit — ${escapeHtml(site.name)}</h2>
<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
${rows.map(([k, v]) => `<tr><td style="color:#4b544d;vertical-align:top"><b>${k}</b></td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`).join("\n")}
</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: INQUIRY_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`,
        to: INQUIRY_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: email || undefined,
        subject: `Upit: ${pkgName} — ${name}${date ? `, ${dateFmt}` : ""}`,
        html,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
  } catch (err) {
    console.error("Slanje upita nije uspjelo", err);
    return {
      status: "error",
      message: "Upit nije poslat zbog tehničke greške. Pokušajte ponovo ili nas pozovite / pišite na Viber.",
    };
  }

  return { status: "success", message: "Hvala! Upit je poslat — javićemo vam se uskoro." };
}
