# Nastavak: ubaci slike, video i logo

Materijal je sad u projektu (root, pored .docx fajlova):
- `slike/` — 143 profesionalne HDR fotografije (AKIG....-HDR.jpg, ~4 MB svaka)
- `slike/dron/` — 25 fotografija dronom (DJI_...jpg) — odlične za hero i sekciju Lokacija
- `video/VILA 4 MASLINE 2.mp4` — promo video (~70 MB)
- `logo/Vila 4 masline logo final.pdf` — finalni logo iz Illustratora, 2 strane: **strana 1 = vertikalna verzija** (znak iznad teksta), **strana 2 = horizontalna verzija** (znak lijevo, tekst desno — za header)

Ignoriši folder `_to_delete/` (moj otpad, ne ulazi u projekat; dodaj ga u `.gitignore`).

## Naziv brenda
Na logu piše **"VILA 4 MASLINE & SPA"** — to je primarni naziv na cijelom sajtu (title, meta, JSON-LD, footer). Ažuriraj sve što je ranije napisano kao "Villa Four Olives & Spa" ili "Vila Masline".

## Logo
- Znak (luk sa stubovima, grančica masline, traka "beskonačno") je **raster ugrađen u PDF**, tekst je vektor. Ne pokušavaj automatski vektorizovati znak (izgubi se zlatni gradijent).
- Izvezi iz PDF-a (`pdftocairo` / `pdftoppm` na visokoj rezoluciji, npr. 600 dpi), izreži bijele margine i ukloni bijelu pozadinu → transparentni PNG/WebP:
  - `logo-horizontal` (strana 2) za header, visina ~48–64px na desktopu, @2x
  - `logo-vertical` (strana 1) za footer/hero/OG
  - samo znak (bez teksta) za favicon, `icon.png`, `apple-icon.png`, `favicon.ico`
  - svijetla varijanta za tamnu pozadinu (tekst u krem/bijeloj) ako header ide preko hero fotografije
- OG slika 1200x630: vertikalni logo preko zatamnjene dron fotografije.
- Tekst loga je elegantni serif — izaberi Google font što bliži (npr. Cormorant Garamond / Marcellus / Cinzel – uporedi i izaberi) za naslove.

## Paleta (iz loga — ima prednost nad ranijom pretpostavkom)
- tamno maslinasto/šumsko zelena (tekst loga) ≈ `#3F5E48` — primarna
- zlatna (luk i stubovi) ≈ `#C9A02E` / tamnije `#A87F1E` — akcenti, linije, hover
- maslinasta zelena (masline, linije uz "& SPA") ≈ `#7A8B22`
- petrolej/teal (traka) ≈ `#0F7A73` — rijetko, za detalje/SPA
- pozadine: topla bijela/krem
Izmjeri tačne vrijednosti iz izvezenog PNG-a i ubaci u Tailwind temu.

## Fotografije
1. **Pregledaj sve slike** (napravi male thumbnailove i pogledaj ih) i razvrstaj po sadržaju: eksterijer/vila, bazen, SPA (jacuzzi, sauna), pečenjara i ljetnikovac, sportski tereni, sobe, kupatila, dnevni boravak/kuhinja, detalji, okolina. Imena fajlova ne govore ništa — gledaj šta je na slici. HDR serija često ima skoro identične kadrove — od sličnih uzmi najbolji.
2. **Obradi** (`sharp` skripta u `scripts/`): resize max 2400px po dužoj strani (+ manje varijante preko `next/image`), WebP kvalitet ~80 (AVIF ako je brzo), skini EXIF/GPS. Smislena imena bez razmaka (`bazen-01.webp`, `spa-jacuzzi-01.webp`, `dron-vila-01.webp`). Rezultat u `public/images/<kategorija>/`.
3. **Ne kopiraj sve** u `public/` — uzmi ~40–60 najboljih (hero, sekcije, paketi, galerija). Originale (`slike/`, `video/`, `logo/*.pdf`) dodaj u `.gitignore`.
4. **Raspored**: hero = najjači dron kadar ili širokougaoni bazen; po jedna jaka slika za svaku sekciju sadržaja i svaku karticu paketa (Romantic Spa → jacuzzi/sauna, Pool & Celebration → bazen/pečenjara, Luxury & Spa → spa+vila, Private Villa → enterijer/sobe, Weekend Escape → bazen/eksterijer, Day Retreat → ležaljke/bazen/priroda); ostatak u galeriju sa filterima po kategoriji.
5. **Alt tekstovi** na srpskom (ijekavica), opisni, sa prirodnim ključnim riječima (npr. "Bazen Vile 4 Masline & Spa u Šušnjarima kod Banje Luke").
6. Ažuriraj `lib/images.ts`, tačne dimenzije (bez layout shift-a), hero sa `priority`.

## Video
- Ffmpeg: napravi web verziju za hero pozadinu — 1920px (i 1280px za mobilni), H.264 MP4 `-preset veryfast -crf 26 -movflags +faststart`, bez zvuka, ~15–25 s najljepšeg dijela (ili cijeli ako je kratak), cilj < 8 MB; plus WebM ako ima smisla. Poster slika iz prvog kadra.
- Hero: video u pozadini (autoplay, muted, loop, playsInline) sa poster slikom; na sporoj vezi / `prefers-reduced-motion` samo slika.
- Ako je video prevelik za repo, reci mi — možemo ga staviti na Vercel Blob ili YouTube/Vimeo.

## Kraj
`npm run build` mora proći. Daj mi kratak spisak: koja slika gdje ide, koliko je izbačeno, i šta fali (npr. nema dobre slike saune ili soba).
