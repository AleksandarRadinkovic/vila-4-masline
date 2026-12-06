# Projekat: Vila 4 Masline & Spa — sajt

Pravimo novi web sajt za **Villa Four Olives & Spa** (u tekstovima se zove i "Vila Masline"), privatnu vilu sa SPA zonom i bazenom u Šušnjarima kod Laktaša, 15 min od Banje Luke. Vila se iznajmljuje po paketima (24h najam, vikend, dnevni odmor, proslave, romantični paket). Cilj sajta: da izgleda luksuzno i smireno, da proda doživljaj i da gost što brže pošalje upit / pozove za rezervaciju.

## Izvorni materijal (u ovom folderu)
- `paketi.docx` — **glavni izvor**: naziv brenda, 6 paketa sa sadržajem, posebne usluge (doručak, organizovano pečenje), lokacija, telefon, slogan.
- `tekst vila masline 2.docx` i `tekst za vila masline.docx` — opisni/marketinški tekstovi o vili (sadržaji, za koga je, atmosfera).
- Prvo izvuci tekst iz sva tri .docx fajla (npr. `pandoc` ili python `zipfile` + `word/document.xml`) u `content/` kao markdown i koristi ga kao sadržaj sajta. Ne izmišljaj sadržaje koji nisu u tekstovima.
- **Slike i logo još nisu u folderu.** Napravi strukturu `public/images/` (hero, vila, spa, bazen, pecenjara, tereni, sobe, galerija) i `public/logo/`, koristi elegantne placeholdere istih proporcija i jedan centralni fajl (npr. `lib/images.ts`) gdje se slike mapiraju, da ih kasnije samo ubacim. Kad slike stignu: konvertuj u WebP/AVIF, resize, smisleni alt tekstovi.

## Ključni podaci
- Naziv: **Vila 4 Masline & Spa** (tako piše na finalnom logu — to je primarni naziv svuda; "Villa Four Olives & Spa" iz paketi.docx je engleska varijanta, koristi je samo u /en verziji kasnije; "Vila Masline" iz tekstova zamijeni sa "Vila 4 Masline").
- Lokacija: Šušnjari, Laktaši — 15 minuta vožnje od Banje Luke
- Telefon: 065 510 369 (formatirati kao +387 65 510 369; `tel:` link, plus Viber i WhatsApp dugme)
- Kapacitet/sadržaji: kuća sa 4 spavaće sobe, dnevni boravak i kuhinja, 3 kupatila, privatna SPA zona (jacuzzi + sauna), bazen, pečenjara i ljetnikovac, sportski tereni
- Slogani: "Discover privacy. Experience luxury. Create memories." / "Ne rezervišite samo prostor. Rezervišite doživljaj." / "Privatnost bez kompromisa. Uživanje bez žurbe. Uspomene bez roka trajanja."
- Cijene nisu definisane — ne prikazuj cijene, nego "Pošaljite upit".

## Paketi (iz paketi.docx — prenijeti tačno šta je uključeno / nije uključeno)
1. Luxury & Spa Experience — kompletan paket 24h (sve uključeno, uključujući SPA)
2. Private Villa Experience — najam vile 24h (SPA nije uključena)
3. Pool & Celebration Experience — dnevni najam za proslave (kuća i SPA nisu uključeni)
4. Weekend Escape — vikend paket
5. Day Retreat — dnevni odmor bez noćenja
6. Romantic Spa Experience — paket za parove
+ Posebne usluge: Breakfast Experience (organizovani doručak), Private BBQ & Gastro Experience (organizovano pečenje) — uz prethodni dogovor.

## Tehnički stack
- Next.js (App Router, TypeScript), Tailwind CSS, deploy na Vercel (moj Pro tim). Statički generisano gdje god može; bez nepotrebnih zavisnosti i bez skupih Vercel funkcija.
- Sadržaj (paketi, tekstovi) u lokalnim fajlovima (`content/*.md` / TS objekti), lako izmjenjivo bez CMS-a.
- Jezik: srpski, latinica, **ijekavica** (kao u tekstovima). Pripremi strukturu za kasniji engleski (`/en`), ali ga ne radi sad.

## Stranice / sekcije
One-page landing + par podstranica:
- **Hero**: puna slika/video vile, naziv, kratki slogan, CTA "Rezerviši / Pošalji upit" i "Pozovi".
- **O vili**: kratko i atmosferično (sažmi duge tekstove — ne lijepi zidove teksta).
- **Sadržaji**: kartice/ikone — SPA (jacuzzi, sauna), bazen, pečenjara & ljetnikovac, sportski tereni, 4 sobe / 3 kupatila.
- **Paketi**: 6 kartica sa "uključeno / nije uključeno"; svaka ima dugme koje otvara upit sa unaprijed izabranim paketom. Podstranica `/paketi/[slug]` za svaki paket (dobro za SEO).
- **Posebne usluge**: doručak, organizovano pečenje.
- **Za koje prilike**: rođendani, dječiji rođendani, godišnjice, romantični odmor, porodična okupljanja, team building.
- **Galerija**: grid + lightbox.
- **Lokacija**: Google Maps embed (lazy) + "15 min od Banje Luke".
- **Upit za rezervaciju**: forma (ime, telefon, email, paket, datum, broj gostiju, poruka). Slanje preko Resend ili jednostavnog server action-a na email — pitaj me za adresu prije implementacije. Alternativa: prefill poruka za WhatsApp/Viber.
- **Footer**: kontakt, lokacija, Instagram/Facebook (linkove ću dati), slogan.
- Sticky dugme "Pozovi / Viber" na mobilnom.

## Dizajn
- Luksuz, mir, priroda, maslina: topli neutralni tonovi (krem/pijesak, maslinasto zelena, tamna olovna/antracit, eventualno zlatni akcenat). Paletu prilagodi logu kad stigne.
- Tipografija: elegantni serif za naslove + čist sans za tekst (Google Fonts preko `next/font`, sa latin-ext zbog č/ć/š/ž/đ).
- Velike fotografije, puno prostora, suptilne animacije pri skrolu (bez pretjerivanja). Ne smije izgledati kao generički template ili "AI sajt".
- Mobile-first — većina gostiju dolazi sa Instagrama/Facebooka na telefonu.

## SEO i performanse
- Metadata po stranici, Open Graph slike, `sitemap.xml`, `robots.txt`, JSON-LD (`LodgingBusiness`/`VacationRental` + `LocalBusiness`, adresa Šušnjari, Laktaši, telefon).
- Ključne riječi prirodno u tekstu: vila sa bazenom Banja Luka, vila sa spa/jacuzzi Laktaši, prostor za proslave/rođendane Banja Luka, vikend odmor kod Banje Luke.
- Lighthouse 95+ na mobilnom; `next/image`, lazy loading.

## Način rada
1. Pregledaj folder i izvuci tekstove iz .docx u `content/`.
2. Predloži strukturu i paletu ukratko, pa inicijalizuj Next.js projekat u ovom folderu (podfolder `web/` ili root — pitaj me).
3. Napravi kompletan landing sa placeholderima za slike, pa podstranice paketa, pa formu.
4. Na kraju: `npm run build` mora proći bez grešaka; napiši kratak README (kako ubaciti slike/logo, kako mijenjati pakete, deploy na Vercel).

Otvorena pitanja koja trebam potvrditi: domen, email za upite, linkovi na društvene mreže, da li treba engleska verzija na startu.
