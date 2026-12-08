# Vila 4 Masline & Spa — sajt

Next.js 16 (App Router, TypeScript), Tailwind CSS 4. Sve stranice su statički generisane: nema baze ni CMS-a, a jedina serverska funkcija je slanje upita na email.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # produkcijski build (mora proći bez grešaka)
npm run lint
```

## Struktura

| Putanja | Šta je |
| --- | --- |
| `app/(sr)/` | Srpske rute: `/`, `/paketi`, `/paketi/[slug]`, `/privatnost` |
| `app/en/` | Engleske rute: `/en`, `/en/packages`, `/en/packages/[slug]`, `/en/privacy` |
| `components/pages/` | Stranice (naslovna, paketi, paket, privatnost) — ista komponenta za oba jezika, prima `lang` |
| `components/HeroVideo.tsx` | Video u hero sekciji naslovne (vidi „Hero video“) |
| `public/video/` | Hero video (desktop/mobilni) i posteri — ide u git i na Vercel |
| `lib/i18n.ts` | Rute po jeziku, prekidač SR/EN, hreflang i **svi tekstovi interfejsa** (meni, dugmad, forma) |
| `lib/content.ts` | Bira `content/sr` ili `content/en` |
| `app/fonts/` | Self-hostovani fontovi (Gilda Display, Manrope; OFL), podskup latin + latin-ext |
| `app/actions.ts` | Server action za formu za upit (slanje preko Resend-a) |
| `app/sitemap.ts`, `app/robots.ts` | `sitemap.xml` i `robots.txt` |
| `app/icon.png`, `apple-icon.png`, `favicon.ico`, `opengraph-image.jpg`, `en/opengraph-image.jpg`, `manifest.ts` | Favicon set, slika za dijeljenje linka (sr/en) i web manifest |
| `public/og/paketi/` | Slika za dijeljenje linka posebno za svaki paket |
| `public/icons/` | Ikonice za manifest (192, 512, maskable) |
| `content/sr/packages.ts` | **Paketi i posebne usluge** — sav tekst paketa |
| `content/sr/home.ts` | Tekstovi naslovne strane |
| `content/sr/privacy.ts` | Politika privatnosti i kolačića (`/privatnost`) |
| `content/en/` | Engleski prevod (`home.ts`, `packages.ts`, `privacy.ts`) — ista struktura i slug-ovi kao `content/sr/` |
| `content/source/` | Originalni tekstovi izvučeni iz .docx fajlova (referenca) |
| `lib/site.ts` | Naziv, telefon, lokacija, društvene mreže, adresa sajta (`https://www.vila4masline.com`) |
| `lib/images.ts` | **Centralno mapiranje slika** + alt tekstovi |
| `lib/image-loader.ts` | Bira unaprijed napravljenu WebP veličinu (bez Vercel Image Optimization-a) |
| `scripts/optimize-images.mjs` | Obrada fotografija → `public/images/` |
| `scripts/brand-assets.mjs` | Favicon set, ikonice i sve OG slike (logo + fotografije) |
| `logo/export/` | Logo u PNG-u sa providnom pozadinom (izvučen iz PDF-a): horizontalni, svijetli, amblem, uspravni |

## Izmjena sadržaja

- **Paketi**: uredi `content/sr/packages.ts` i isti paket u `content/en/packages.ts` (slug mora biti isti). Kartice, podstranice, sitemap i padajuća lista u formi ažuriraju se sami. Novi paket dobija i sliku u `packageImages` u `lib/images.ts`.
- **Telefon, Instagram/Facebook, lokacija**: `lib/site.ts`. Prazni linkovi za društvene mreže se ne prikazuju.
- **Tekstovi naslovne**: `content/sr/home.ts`.
- **Politika privatnosti**: `content/sr/privacy.ts` i `content/en/privacy.ts`. Kad se doda novi servis (npr. Meta Pixel), promijeni email ili način čuvanja podataka, ažuriraj tekst i datum `updated`.
- **Boje**: blok `@theme` na vrhu `app/globals.css` (paleta je izvučena iz loga).

## Slike

Originali su u `slike/` i ne idu u git. Sajt koristi samo obrađene verzije iz `public/images/`.

1. U `scripts/optimize-images.mjs` dodaj red `["IME-ORIGINALA.jpg", "kategorija/smisleno-ime-01"]`.
2. Pokreni `npm run images`. Za svaku sliku nastaje WebP u širinama 640/1080/1600 (hero ima i 1920), kvalitet 72, bez EXIF/GPS podataka. Dimenzije se upisuju u `lib/image-manifest.json`.
3. U `lib/images.ts` dodaj `img("/images/kategorija/smisleno-ime-01.webp", "Alt tekst…")` i iskoristi sliku gdje treba (sekcija, paket, galerija).

Slike se ne optimizuju na Vercelu (custom loader), pa nema troška Image Optimization-a; fajlovi se serviraju direktno sa CDN-a.

Logo/favicon/OG: ako se promijeni logo, hero slika ili slika paketa, zamijeni PNG-ove u `logo/export/` (ili mapiranje u skripti) i pokreni `npm run brand`. Pravi favicon set, ikonice za telefon, sliku za dijeljenje naslovne (sr i en) i posebnu sliku za svaki paket (`public/og/paketi/`). Slike su JPEG ~100 KB, da ih WhatsApp i Viber sigurno prikažu.

## Forma za upit (email)

Forma šalje email preko [Resend](https://resend.com) API-ja (bez dodatnih npm paketa). Na Vercelu (Settings → Environment Variables) postavi:

| Varijabla | Primjer |
| --- | --- |
| `RESEND_API_KEY` | `re_…` |
| `INQUIRY_TO_EMAIL` | adresa na koju stižu upiti (više adresa odvojiti zarezom) |
| `INQUIRY_FROM_EMAIL` | `Vila 4 Masline <upit@vas-domen.ba>` (domen mora biti verifikovan u Resend-u) |
| `NEXT_PUBLIC_SITE_URL` | nije potrebna — adresa je `https://www.vila4masline.com` (`lib/site.ts`); varijabla je samo za privremenu zamjenu |

Dok varijable nisu postavljene, forma gostu poručuje da upit pošalje preko WhatsApp-a ili Vibera. Ta dugmad su u formi uvijek dostupna: WhatsApp otvara poruku sa podacima iz forme, a za Viber se poruka kopira u clipboard i otvara razgovor.

## Deploy na Vercel

- Vercel projekat `vila-4-masline` je povezan sa GitHub repoom; svaki push na `main` pravi production deploy.
- Domen: `www.vila4masline.com` je primarni, `vila4masline.com` preusmjerava (308) na www.
- Za slanje upita dodaj env varijable iz tabele iznad (*Settings → Environment Variables*) i ponovo deploy-uj.
- `.vercelignore` i `.gitignore` isključuju samo originale u korijenu (`/slike`, `/video`); obrađeni video u `public/video/` ide u git i na Vercel.

Troškovi su minimalni: sve stranice su statičke, slike se ne optimizuju na serveru, a funkcija se pokreće samo kad neko pošalje formu.

## Google Analytics 4 i kolačići

- Measurement ID je u env varijabli `NEXT_PUBLIC_GA_ID` (`G-D79E4SYCZ1`), postavljenoj na Vercelu **samo za Production**. GA se uključuje samo u produkcijskom build-u, pa se preview i lokalni razvoj ne mjere.
- **Consent Mode v2**: podrazumijevano je sve `denied`. Baner (Prihvatam / Odbijam) se prikazuje pri prvoj posjeti, a `gtag.js` se učitava tek nakon „Prihvatam“. Izbor se pamti u `localStorage` (`v4m-consent`), a link „Kolačići“ u footeru i dugme na stranici privatnosti ponovo otvaraju baner.
- Baner, footer i forma za upit vode na **Politiku privatnosti** (`/privatnost`, `/en/privacy`), koja opisuje upite, WhatsApp/Viber, GA4, hosting, Google Maps i tabelu kolačića.
- Kod: `lib/analytics.ts` (saglasnost, `track()`), `components/Analytics.tsx` (baner, učitavanje GA, klik-eventi).
- Eventi (u GA4 označiti kao **Key events**, *Admin → Events*):

| Event | Kada | Parametri |
| --- | --- | --- |
| `phone_click` | klik na broj telefona (`tel:`) | `link_location`, `page_path` |
| `viber_click` | klik na Viber | `link_location`, `package_name` (ako je izabran), `page_path` |
| `whatsapp_click` | klik na WhatsApp | `link_location`, `package_name` (ako je izabran), `page_path` |
| `generate_lead` | uspješno poslat upit iz forme | `package_name`, `form_language` |

`link_location` je mjesto klika: `header`, `mobile_bar`, `footer`, `inquiry_form`, `floating_button` ili id sekcije (npr. `paketi`).

## WhatsApp rezervacija

Dugmad „Rezerviši na WhatsApp“ (hero, kartice paketa, stranica paketa, mobilna traka, plutajuće dugme na desktopu) otvaraju razgovor sa već napisanom porukom i nazivom paketa. Gost dopiše datum i broj gostiju. Tekst poruke je u `lib/i18n.ts` (`wa.msg`).

## Engleska verzija

- Srpski je podrazumijevani jezik (bez prefiksa), engleski je pod `/en` (`/paketi` ↔ `/en/packages`).
- Prekidač **SR / EN** je u headeru i mobilnom meniju i vodi na istu stranicu na drugom jeziku.
- Svaka stranica ima `hreflang` (sr-BA, en, x-default), a `sitemap.xml` sadrži oba jezika.
- Upit sa engleske verzije stiže na isti email, sa oznakom „Upit (EN)" u naslovu.

## Animacije

- Hero: naslov izranja red po red, fotografija polako zumira; podstranice isto.
- Pri skrolu: elementi ulaze kaskadno (`data-reveal`), fotografije se otkrivaju odozdo (`data-reveal="clip"`), blagi paralaks.
- Hero na naslovnoj je video (vidi „Hero video“), sa dugmetom za pauzu i diskretnim indikatorom za skrol.
- Header je providan na vrhu, a pri skrolu dobija punu pozadinu i ostaje vidljiv; zlatna linija pokazuje napredak skrola.
- Mobilni meni se otvara kao krug iz dugmeta, stavke ulaze jedna za drugom.
- Prelaz između stranica (React `<ViewTransition>`): fotografija paketa "preleti" iz kartice u hero podstranice.
- Sve je isključeno kad korisnik ima uključeno "smanji pokrete" (prefers-reduced-motion).

## Hero video

Hero naslovne (sr i en) pušta kratak dron snimak u pozadini (`components/HeroVideo.tsx`).

| Fajl | Za | Format |
| --- | --- | --- |
| `public/video/hero-desktop.mp4` | desktop, tablet, položen telefon | 1280×720, 12 s, H.264, bez zvuka, faststart, ~1,3 MB |
| `public/video/hero-mobile.mp4` | telefon uspravno (`(orientation: portrait) and (max-width: 767px)`) | 720×1280, 12 s, ~1,15 MB |
| `public/video/hero-*-poster.webp` | prvi kadar, prikazuje se odmah | ~50 KB |

Kako radi:
- **Poster je LCP**: `<picture>` sa uspravnim posterom za telefon i 16:9 za ostalo, `fetchPriority="high"`, u statičkom HTML-u.
- **Video se dodaje tek 2,5 s poslije `load` događaja, kad je glavni thread slobodan** (`requestIdleCallback`), pa se pretopi preko postera. Poster je isti kao prvi kadar, pa čekanje nije vidljivo, a hidratacija i prvi klikovi ostaju brzi (Lighthouse TBT). Kašnjenje je `START_DELAY` u komponenti.
- Preko videa nema `backdrop-filter`-a (blur bi se računao za svaki kadar). Verzija se bira preko `matchMedia` (ne preko `media` na `<source>`, koji Chrome ignoriše za video do verzije 120).
- **Bez videa** (samo poster, mp4 se ne preuzima) kad je uključeno `prefers-reduced-motion`, `Save-Data` (`navigator.connection.saveData`) ili je veza 2G / slow-2G.
- Video se **pauzira** kad hero nije na ekranu (IntersectionObserver) i kad je tab sakriven.
- Dugme za pauzu dolje desno („Zaustavi video“ / „Pause video“, WCAG 2.2.2).

Isječak je 22,5–34,5 s originala (`video/VILA 4 MASLINE 2.mp4`, uspravni dron snimak; original ne ide u git). Desktop verzija je izrezana na 16:9 tako da se vide kuća i bazen:

```bash
ffmpeg -ss 22.5 -t 12 -i "video/VILA 4 MASLINE 2.mp4" -an -vf "crop=1080:608:0:800,scale=1280:720:flags=lanczos,fps=25,format=yuv420p" -c:v libx264 -preset veryfast -crf 27 -profile:v high -movflags +faststart public/video/hero-desktop.mp4
ffmpeg -ss 22.5 -t 12 -i "video/VILA 4 MASLINE 2.mp4" -an -vf "scale=720:1280:flags=lanczos,fps=25,format=yuv420p" -c:v libx264 -preset veryfast -crf 28 -profile:v high -movflags +faststart public/video/hero-mobile.mp4
```

Novi poster (prvi kadar videa) može se napraviti ovako:

```bash
ffmpeg -i public/video/hero-desktop.mp4 -frames:v 1 -c:v libwebp -quality 75 public/video/hero-desktop-poster.webp
ffmpeg -i public/video/hero-mobile.mp4 -frames:v 1 -c:v libwebp -quality 75 public/video/hero-mobile-poster.webp
```

**Zamjena videa**: napravi nove fajlove istim komandama (promijeni `-ss` za početak, `-t` za dužinu i `crop=širina:visina:x:y` za kadar), zadrži iste nazive i veličinu do ~1,5 MB, pa commit i push. Ako se mijenja i kadar, napravi nove postere, jer prvi kadar videa i poster moraju biti isti (inače „skoči“ pri pretapanju). Alt tekst postera je `hero.videoAlt` u `content/*/home.ts`.