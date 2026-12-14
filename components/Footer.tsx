import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/lib/content";
import { type Lang, packageHref, privacyHref, ui } from "@/lib/i18n";
import { logo } from "@/lib/images";
import { mapsUrl, site, whatsappLink } from "@/lib/site";
import { CookieSettingsLink } from "./CookieSettingsLink";
import { FacebookIcon, InstagramIcon, PhoneIcon, PinIcon, ViberIcon, WhatsAppIcon } from "./Icons";
import { ViberLink } from "./ViberLink";

export function Footer({ lang }: { lang: Lang }) {
  const t = ui[lang].footer;
  const { packages } = getContent(lang);
  const socials = [
    { href: site.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: site.social.facebook, label: "Facebook", Icon: FacebookIcon },
  ].filter((s) => s.href);

  return (
    <footer className="bg-pine-900 pb-28 pt-20 text-cream/80 md:pb-12">
      <div className="container-x">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Image
              src={logo.horizontalLight.src}
              alt={site.name}
              width={logo.horizontalLight.width}
              height={logo.horizontalLight.height}
              unoptimized
              className="h-auto w-64"
            />
            <p className="h-display mt-8 max-w-sm text-2xl text-cream/90">{site.tagline}</p>
            {lang === "sr" && <p className="mt-4 max-w-sm text-sm leading-relaxed">{site.taglineLocal}</p>}
          </div>

          <div className="md:col-span-3">
            <h2 className="eyebrow text-gold-soft">{t.packages}</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {packages.map((p) => (
                <li key={p.slug}>
                  <Link href={packageHref(lang, p.slug)} className="link-underline hover:text-cream">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="eyebrow text-gold-soft">{t.contact}</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a href={site.phone.tel} className="flex items-center gap-3 text-lg text-cream hover:text-gold-soft">
                  <PhoneIcon className="h-5 w-5 shrink-0" />
                  {site.phone.display}
                </a>
              </li>
              <li className="flex gap-3">
                <ViberLink lang={lang} className="flex items-center gap-2 hover:text-cream">
                  <ViberIcon className="h-5 w-5 text-viber-soft" /> Viber
                </ViberLink>
                <span aria-hidden className="text-cream/30">
                  ·
                </span>
                <a href={whatsappLink(ui[lang].wa.msg(site.name))} target="_blank" rel="noopener" className="flex items-center gap-2 hover:text-cream">
                  <WhatsAppIcon className="h-5 w-5 text-wa" /> WhatsApp
                </a>
              </li>
              <li>
                <a href={mapsUrl} target="_blank" rel="noopener" className="flex gap-3 hover:text-cream">
                  <PinIcon className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>
                    {site.location.village}, {site.location.municipality}
                    <br />
                    {lang === "en" ? "15 minutes from Banja Luka" : site.location.distance}
                  </span>
                </a>
              </li>
              {socials.length > 0 && (
                <li className="flex gap-4 pt-2">
                  {socials.map(({ href, label, Icon }) => (
                    <a key={label} href={href} target="_blank" rel="noopener" aria-label={label} className="hover:text-cream">
                      <Icon className="h-6 w-6" />
                    </a>
                  ))}
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-cream/10 pt-8 text-xs text-cream/65 md:flex-row md:justify-between">
          <p>
            © {site.name} · {site.location.village}, {site.location.municipality}
            <span className="mx-2 text-cream/30">·</span>
            <Link href={privacyHref(lang)} className="underline-offset-4 hover:text-cream hover:underline">
              {t.privacy}
            </Link>
            <CookieSettingsLink label={t.cookies} />
          </p>
          <p>{lang === "en" ? "Don't just book a place. Book an experience." : site.bookingLine}</p>
        </div>
      </div>
    </footer>
  );
}
