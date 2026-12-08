/**
 * Politika privatnosti (/privatnost). Kad se nešto promijeni (novi servis, email adresa…),
 * ažurirati tekst i datum `updated`. Engleska verzija: content/en/privacy.ts (isti ključevi).
 */
import { site } from "@/lib/site";

export type PrivacyBlock = string | { list: string[] } | { table: { head: string[]; rows: string[][] } } | { cookieButton: string };
export type PrivacySection = { id: string; title: string; blocks: PrivacyBlock[] };

export const privacy = {
  eyebrow: "Privatnost",
  title: "Politika privatnosti i kolačića",
  updatedLabel: "Posljednja izmjena",
  updated: "8. decembar 2026.",
  intro:
    "Vaše podatke koristimo samo onoliko koliko je potrebno da odgovorimo na upit i organizujemo vaš boravak. Ne prodajemo ih, ne koristimo ih za reklame i ne prikupljamo ništa što nam ne treba. Ovdje je jednostavno objašnjeno šta se dešava sa podacima kad koristite ovaj sajt.",
  contents: "Sadržaj",
  sections: [
    {
      id: "rukovalac",
      title: "Ko je odgovoran za vaše podatke",
      blocks: [
        `Rukovalac podacima je ${site.name}, ${site.location.village}, ${site.location.municipality}, ${site.location.country}.`,
        `Za sva pitanja o vašim podacima pozovite nas ili pišite na Viber i WhatsApp: ${site.phone.display}.`,
      ],
    },
    {
      id: "podaci",
      title: "Koje podatke prikupljamo i zašto",
      blocks: [
        {
          list: [
            "Upit preko forme: ime i prezime, broj telefona, email (nije obavezan), izabrani paket ili usluga, željeni datum, broj gostiju i poruka. Koristimo ih samo da vam odgovorimo, pošaljemo ponudu i dogovorimo boravak. Upit nam stiže kao email.",
            "WhatsApp i Viber: dugme otvara aplikaciju sa već napisanom porukom — ništa se ne šalje dok poruku sami ne pošaljete. Razgovor tada ide preko tog servisa, prema njegovim pravilima privatnosti.",
            "Telefonski poziv: vaš broj vidimo kao i kod svakog poziva i koristimo ga samo za dogovor oko boravka.",
            "Statistika posjeta (Google Analytics 4) — samo ako kliknete „Prihvatam“: koje stranice se otvaraju, odakle dolazi posjeta (npr. Google pretraga ili društvene mreže), vrsta uređaja i browsera, približna lokacija (grad ili država) i klikovi na dugmad za poziv, Viber, WhatsApp i slanje upita. Ovi podaci su zbirni i ne govore nam ko ste. Google Analytics 4 ne čuva IP adrese, a reklamni kolačići su uvijek isključeni.",
            "Tehnički podaci: server na kojem je sajt (Vercel) bilježi osnovne podatke o zahtjevima — IP adresu, vrijeme i vrstu browsera — radi sigurnosti i ispravnog rada sajta. Ti zapisi se čuvaju kratko i ne koristimo ih da bismo vas prepoznali.",
            "Mapa: Google Maps se učitava kad dođete do sekcije „Lokacija“. Google tada prima vašu IP adresu i može postaviti svoje kolačiće, kao na svakom sajtu sa ugrađenom mapom.",
          ],
        },
      ],
    },
    {
      id: "osnov",
      title: "Na osnovu čega ih obrađujemo",
      blocks: [
        {
          list: [
            "Upit, poziv i poruke — vaš zahtjev: obrada je potrebna da bismo odgovorili i pripremili rezervaciju.",
            "Statistika posjeta — vaša saglasnost, koju možete povući u bilo kom trenutku (dugme ispod, u dijelu o kolačićima).",
            "Tehnički podaci — naš opravdani interes da sajt bude siguran i da radi.",
          ],
        },
      ],
    },
    {
      id: "cuvanje",
      title: "Koliko dugo čuvamo podatke",
      blocks: [
        {
          list: [
            "Upite i prepisku čuvamo dok traje dogovor oko boravka i najduže 12 mjeseci nakon posljednjeg kontakta, osim kad propisi nalažu duže čuvanje.",
            "Podaci u Google Analytics-u čuvaju se najduže 14 mjeseci, a zatim se automatski brišu.",
            "Vaš izbor za kolačiće ostaje u vašem browseru dok ga ne promijenite ili obrišete.",
          ],
        },
      ],
    },
    {
      id: "primaoci",
      title: "Ko još ima pristup podacima",
      blocks: [
        "Podatke ne prodajemo i ne ustupamo drugima za njihove potrebe. Koristimo provjerene servise koji ih obrađuju samo za nas, odnosno kad ih vi sami izaberete:",
        {
          list: [
            "Vercel — hosting sajta",
            "Resend — dostava upita sa forme na naš email",
            "Google — statistika posjeta (samo uz saglasnost) i mapa",
            "Meta (WhatsApp) i Rakuten Viber — samo ako nam pišete preko tih aplikacija",
          ],
        },
        "Neki od ovih servisa podatke obrađuju i van Bosne i Hercegovine (npr. u EU i SAD), uz mjere zaštite koje propisuju, kao što su standardne ugovorne klauzule.",
      ],
    },
    {
      id: "kolacici",
      title: "Kolačići",
      blocks: [
        "Kolačići su male datoteke koje sajt ostavlja u vašem browseru. Sajt radi i bez njih — analitički kolačići se postavljaju tek kada kliknete „Prihvatam“. Ako kliknete „Odbijam“, skripta Google Analytics-a se uopšte ne učitava.",
        {
          table: {
            head: ["Naziv", "Svrha", "Trajanje", "Kada se postavlja"],
            rows: [
              ["v4m-consent", "Pamti vaš izbor (Prihvatam / Odbijam)", "Dok ga ne obrišete", "Kad izaberete; čuva se u browseru (localStorage), ne šalje se nikome"],
              ["_ga", "Google Analytics: razlikuje posjetioce", "2 godine", "Samo uz „Prihvatam“"],
              ["_ga_<ID>", "Google Analytics: pamti trenutnu posjetu", "2 godine", "Samo uz „Prihvatam“"],
              ["Google Maps", "Rad ugrađene mape", "Prema pravilima Google-a", "Kad se učita mapa"],
            ],
          },
        },
        { cookieButton: "Promijenite podešavanja kolačića" },
      ],
    },
    {
      id: "prava",
      title: "Vaša prava",
      blocks: [
        "U svakom trenutku možete tražiti da vam kažemo koje podatke o vama imamo, da ih ispravimo ili obrišemo, da ograničimo njihovu obradu, da vam ih predamo, ili da uložite prigovor na obradu. Saglasnost za statistiku možete povući dugmetom iznad, bez ikakvih posljedica.",
        `Javite nam se na ${site.phone.display} (poziv, Viber ili WhatsApp) — odgovorićemo najkasnije u roku od 30 dana. Ako smatrate da vaši podaci nisu pravilno obrađeni, možete se obratiti Agenciji za zaštitu ličnih podataka u Bosni i Hercegovini (azlp.ba).`,
      ],
    },
    {
      id: "sigurnost",
      title: "Sigurnost",
      blocks: [
        "Sajt radi isključivo preko šifrovane veze (HTTPS). Upitima pristupaju samo vlasnici vile. Sajt nije namijenjen osobama mlađim od 16 godina.",
      ],
    },
    {
      id: "izmjene",
      title: "Izmjene ove politike",
      blocks: [
        "Ako promijenimo način na koji koristimo podatke, ažuriraćemo ovu stranicu i datum posljednje izmjene na vrhu.",
      ],
    },
  ] satisfies PrivacySection[],
};
