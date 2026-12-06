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
| `app/page.tsx` | Naslovna (one-page): hero, o vili, sadržaji, paketi, posebne usluge, prilike, galerija, lokacija, upit |
| `app/paketi/` | `/paketi` i `/paketi/[slug]` (podstranica za svaki paket, generiše se iz podataka) |
| `app/actions.ts` | Server action za formu za upit (slanje preko Resend-a) |
| `app/sitemap.ts`, `app/robots.ts` | `sitemap.xml` i `robots.txt` |
| `app/icon.png`, `apple-icon.png`, `favicon.ico`, `opengraph-image.jpg` | Favicon set i OG slika (generišu se skriptom, vidi ispod) |
| `content/sr/packages.ts` | **Paketi i posebne usluge** — sav tekst paketa |
| `content/sr/home.ts` | Tekstovi naslovne strane |
| `content/source/` | Originalni tekstovi izvučeni iz .docx fajlova (referenca) |
| `lib/site.ts` | Naziv, telefon, lokacija, društvene mreže, URL sajta |
| `lib/images.ts` | **Centralno mapiranje slika** + alt tekstovi |
| `lib/image-loader.ts` | Bira unaprijed napravljenu WebP veličinu (bez Vercel Image Optimization-a) |
| `scripts/optimize-images.mjs` | Obrada fotografija → `public/images/` |
| `scripts/brand-assets.mjs` | Favicon set + OG slika iz loga |
| `logo/export/` | Logo u PNG-u sa providnom pozadinom (izvučen iz PDF-a): horizontalni, svijetli, amblem, uspravni |

## Izmjena sadržaja

- **Paketi**: uredi `content/sr/packages.ts`. Kartice, podstranice, sitemap i padajuća lista u formi ažuriraju se sami. Novi paket dobija i sliku u `packageImages` u `lib/images.ts`.
- **Telefon, Instagram/Facebook, lokacija**: `lib/site.ts`. Prazni linkovi za društvene mreže se ne prikazuju.
- **Tekstovi naslovne**: `content/sr/home.ts`.
- **Boje**: blok `@theme` na vrhu `app/globals.css` (paleta je izvučena iz loga).

## Slike

Originali su u `slike/` i ne idu u git. Sajt koristi samo obrađene verzije iz `public/images/`.

1. U `scripts/optimize-images.mjs` dodaj red `["IME-ORIGINALA.jpg", "kategorija/smisleno-ime-01"]`.
2. Pokreni `npm run images`. Za svaku sliku nastaje WebP u širinama 640/1080/1600 (hero ima i 1920), kvalitet 72, bez EXIF/GPS podataka. Dimenzije se upisuju u `lib/image-manifest.json`.
3. U `lib/images.ts` dodaj `img("/images/kategorija/smisleno-ime-01.webp", "Alt tekst…")` i iskoristi sliku gdje treba (sekcija, paket, galerija).

Slike se ne optimizuju na Vercelu (custom loader), pa nema troška Image Optimization-a; fajlovi se serviraju direktno sa CDN-a.

Logo/favicon/OG: ako se promijeni logo ili hero slika, zamijeni PNG-ove u `logo/export/` i pokreni `npm run brand`.

## Forma za upit (email)

Forma šalje email preko [Resend](https://resend.com) API-ja (bez dodatnih npm paketa). Na Vercelu (Settings → Environment Variables) postavi:

| Varijabla | Primjer |
| --- | --- |
| `RESEND_API_KEY` | `re_…` |
| `INQUIRY_TO_EMAIL` | adresa na koju stižu upiti (više adresa odvojiti zarezom) |
| `INQUIRY_FROM_EMAIL` | `Vila 4 Masline <upit@vas-domen.ba>` (domen mora biti verifikovan u Resend-u) |
| `NEXT_PUBLIC_SITE_URL` | `https://vas-domen.ba` (za canonical, sitemap, OG; bez toga se koristi Vercel production URL) |

Dok varijable nisu postavljene, forma gostu poručuje da upit pošalje preko WhatsApp-a ili Vibera. Ta dugmad su u formi uvijek dostupna: WhatsApp otvara poruku sa podacima iz forme, a za Viber se poruka kopira u clipboard i otvara razgovor.

## Deploy na Vercel

1. Postavi projekat na GitHub (folderi `slike/`, `video/` i `_to_delete/` su u `.gitignore`).
2. Na Vercelu: *Add New → Project*, izaberi repo. Framework se prepoznaje sam (Next.js), podešavanja ostaju podrazumijevana.
3. Dodaj env varijable iz tabele iznad, pa deploy.
4. Dodaj domen (*Settings → Domains*) i postavi `NEXT_PUBLIC_SITE_URL` na njega.

Troškovi su minimalni: sve stranice su statičke, slike se ne optimizuju na serveru, a funkcija se pokreće samo kad neko pošalje formu.

## Engleska verzija (kasnije)

Tekstovi su odvojeni po jeziku u `content/sr/`. Za engleski:

1. Napravi `content/en/` sa istom strukturom (`packages.ts`, `home.ts`).
2. Dodaj rute pod `app/en/` (npr. `app/en/page.tsx`, `app/en/packages/[slug]/page.tsx`) koje čitaju iz `content/en`.
3. Dodaj `alternates.languages` u metadata (`sr` ↔ `en`) i engleske URL-ove u `app/sitemap.ts`.
