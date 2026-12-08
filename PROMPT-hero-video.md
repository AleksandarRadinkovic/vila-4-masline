# Hero video (umjesto/uz slider)

Klijent želi video u hero sekciji. Video je već optimizovan i nalazi se u `public/video/` (ne treba ga ponovo kodirati):

| Fajl | Za | Rezolucija | Veličina |
|---|---|---|---|
| `hero-desktop.mp4` | ekrani u položenom formatu (desktop, tablet, telefon položeno) | 1280×720, 12 s, H.264, bez zvuka, faststart | 1,3 MB |
| `hero-mobile.mp4` | telefon uspravno | 720×1280, 12 s, H.264, bez zvuka, faststart | 1,15 MB |
| `hero-desktop-poster.webp`, `hero-mobile-poster.webp` | prvi kadar (poster) | | ~50 KB |

Original je uspravni dron snimak; isječak je 22,5–34,5 s (kuća sa bazenom). Desktop verzija je izrezana na 16:9 tako da se vide kuća i bazen.

## Šta uraditi
1. U hero sekciji naslovne (sr i en) pusti video u pozadini: `autoPlay muted loop playsInline preload="metadata"`, `object-cover`, isti tamni gradient preko kao sada, tekst i dugmad ostaju.
2. Izbor verzije po orijentaciji/širini: `<source media="(orientation: portrait) and (max-width: 767px)" src="/video/hero-mobile.mp4">` pa `<source src="/video/hero-desktop.mp4">` — provjeri da browser poštuje `media` na `<source>` (Chrome/Safari/Firefox danas da); ako ne, izaberi src u klijentskoj komponenti preko `matchMedia` prije postavljanja `src`.
3. **LCP i performanse**: poster (odgovarajući .webp) se prikazuje odmah kao slika (`next/image` sa `preload`/`fetchPriority="high"` ili `<video poster>`), a video se učitava/pokreće tek poslije `load` događaja (kao što slider sada odgađa ostale slike), da Lighthouse ostane visok.
4. Bez videa (samo poster, bez preuzimanja mp4) kad je: `prefers-reduced-motion: reduce`, `navigator.connection.saveData === true`, ili `effectiveType` 2g/slow-2g.
5. Pauziraj video kad hero nije vidljiv (IntersectionObserver) i kad je tab sakriven — štedi bateriju.
6. Slider: ukloni ga iz hero-a (video ga zamjenjuje). Komponentu `HeroSlider.tsx` obriši ako se nigdje drugdje ne koristi; ukloni i njene CSS klase i tekstove (labels) iz `content/*/home.ts` ako postanu nekorišteni. Natpis/kontrole slidera dolje više ne trebaju — vrati diskretan indikator za skrol ili ništa.
7. Dugme za pauzu videa (mali, dolje desno, `aria-label` "Zaustavi video"/"Pause video") — zbog pristupačnosti (WCAG 2.2.2).
8. `.vercelignore` i `.gitignore` ignorišu samo root `/video` (originale), `public/video/` mora ići u git i na Vercel — provjeri.
9. Lint, tsc, build, provjeri desktop + mobilni (screenshot), Lighthouse mobilni za naslovnu (cilj: bez pada u odnosu na sada).
10. README: sekcija "Hero video" (kako je napravljen, ffmpeg komande ispod, kako zamijeniti).
11. Commit i push na main (Vercel automatski deploy-uje), pa provjeri https://www.vila4masline.com.

ffmpeg komande kojima su fajlovi napravljeni (za README):
```
ffmpeg -ss 22.5 -t 12 -i "video/VILA 4 MASLINE 2.mp4" -an -vf "crop=1080:608:0:800,scale=1280:720:flags=lanczos,fps=25,format=yuv420p" -c:v libx264 -preset veryfast -crf 27 -profile:v high -movflags +faststart public/video/hero-desktop.mp4
ffmpeg -ss 22.5 -t 12 -i "video/VILA 4 MASLINE 2.mp4" -an -vf "scale=720:1280:flags=lanczos,fps=25,format=yuv420p" -c:v libx264 -preset veryfast -crf 28 -profile:v high -movflags +faststart public/video/hero-mobile.mp4
```
