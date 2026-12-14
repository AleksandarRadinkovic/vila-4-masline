/** Datenschutzerklärung (/de/datenschutz) — übersetzt aus content/sr/privacy.ts, gleiche Schlüssel. */
import type { PrivacySection } from "@/content/sr/privacy";
import { site } from "@/lib/site";

export const privacy = {
  eyebrow: "Datenschutz",
  title: "Datenschutz- und Cookie-Erklärung",
  updatedLabel: "Zuletzt aktualisiert",
  updated: "14. Dezember 2026",
  intro:
    "Wir verwenden Ihre Daten nur, soweit es nötig ist, um Ihre Anfrage zu beantworten und Ihren Aufenthalt zu organisieren. Wir verkaufen sie nicht, nutzen sie nicht für Werbung und erheben nichts, was wir nicht brauchen. Hier erklären wir einfach, was mit Ihren Daten geschieht, wenn Sie diese Website nutzen.",
  contents: "Inhalt",
  sections: [
    {
      id: "rukovalac",
      title: "Wer für Ihre Daten verantwortlich ist",
      blocks: [
        `Verantwortlich ist ${site.name}, ${site.location.village}, ${site.location.municipality}, Bosnien und Herzegowina.`,
        `Bei Fragen zu Ihren Daten rufen Sie uns an oder schreiben Sie uns auf Viber oder WhatsApp: ${site.phone.display}.`,
      ],
    },
    {
      id: "podaci",
      title: "Welche Daten wir erheben und warum",
      blocks: [
        {
          list: [
            "Anfrageformular: Vor- und Nachname, Telefonnummer, E-Mail (freiwillig), gewähltes Paket oder gewählte Leistung, Wunschdatum, Anzahl der Gäste und Ihre Nachricht. Wir verwenden diese Angaben nur, um Ihnen zu antworten, ein Angebot zu senden und Ihren Aufenthalt zu vereinbaren. Die Anfrage erreicht uns per E-Mail.",
            "WhatsApp und Viber: Die Schaltfläche öffnet die App mit einer vorbereiteten Nachricht — es wird nichts gesendet, bevor Sie die Nachricht selbst abschicken. Das Gespräch läuft dann über den jeweiligen Dienst und nach dessen Datenschutzregeln.",
            "Telefonanrufe: Wir sehen Ihre Nummer wie bei jedem Anruf und nutzen sie nur zur Absprache Ihres Aufenthalts.",
            "Besucherstatistik (Google Analytics 4) — nur wenn Sie auf „Akzeptieren“ klicken: welche Seiten aufgerufen werden, woher der Besuch kommt (z. B. Google-Suche oder soziale Netzwerke), Geräte- und Browsertyp, ungefährer Standort (Stadt oder Land) sowie Klicks auf die Schaltflächen für Anruf, Viber, WhatsApp und Anfrage. Diese Daten sind zusammengefasst und verraten uns nicht, wer Sie sind. Google Analytics 4 speichert keine IP-Adressen, und Werbe-Cookies sind immer deaktiviert.",
            "Technische Daten: Der Server, auf dem die Website läuft (Vercel), protokolliert grundlegende Angaben zu Anfragen — IP-Adresse, Uhrzeit und Browsertyp — für die Sicherheit und den Betrieb der Website. Diese Protokolle werden nur kurz aufbewahrt, und wir nutzen sie nicht, um Sie zu identifizieren.",
            "Karte: Google Maps wird geladen, wenn Sie den Abschnitt „Lage“ erreichen. Google erhält dann Ihre IP-Adresse und kann eigene Cookies setzen, wie auf jeder Website mit eingebetteter Karte.",
          ],
        },
      ],
    },
    {
      id: "osnov",
      title: "Rechtsgrundlage",
      blocks: [
        {
          list: [
            "Anfragen, Anrufe und Nachrichten — Ihre Anfrage: Die Verarbeitung ist nötig, um zu antworten und Ihre Buchung vorzubereiten.",
            "Besucherstatistik — Ihre Einwilligung, die Sie jederzeit widerrufen können (Schaltfläche unten im Abschnitt Cookies).",
            "Technische Daten — unser berechtigtes Interesse an einer sicheren und funktionierenden Website.",
          ],
        },
      ],
    },
    {
      id: "cuvanje",
      title: "Wie lange wir Daten speichern",
      blocks: [
        {
          list: [
            "Anfragen und Korrespondenz bewahren wir auf, solange wir Ihren Aufenthalt abstimmen, und höchstens 12 Monate nach dem letzten Kontakt, sofern gesetzliche Vorschriften keine längere Aufbewahrung verlangen.",
            "Daten in Google Analytics werden höchstens 14 Monate gespeichert und dann automatisch gelöscht.",
            "Ihre Cookie-Auswahl bleibt in Ihrem Browser, bis Sie sie ändern oder löschen.",
          ],
        },
      ],
    },
    {
      id: "primaoci",
      title: "Wer außerdem Zugriff hat",
      blocks: [
        "Wir verkaufen Ihre Daten nicht und geben sie nicht an Dritte für deren eigene Zwecke weiter. Wir nutzen vertrauenswürdige Dienste, die die Daten nur in unserem Auftrag verarbeiten oder wenn Sie diese Dienste selbst wählen:",
        {
          list: [
            "Vercel — Hosting der Website",
            "Resend — Zustellung der Formularanfragen an unser E-Mail-Postfach",
            "Google — Besucherstatistik (nur mit Einwilligung) und Karte",
            "Meta (WhatsApp) und Rakuten Viber — nur wenn Sie uns über diese Apps schreiben",
          ],
        },
        "Einige dieser Dienste verarbeiten Daten auch außerhalb von Bosnien und Herzegowina (z. B. in der EU und in den USA), mit den von ihnen vorgesehenen Garantien wie Standardvertragsklauseln.",
      ],
    },
    {
      id: "kolacici",
      title: "Cookies",
      blocks: [
        "Cookies sind kleine Dateien, die eine Website in Ihrem Browser speichert. Diese Website funktioniert auch ohne sie — Analyse-Cookies werden erst gesetzt, wenn Sie auf „Akzeptieren“ klicken. Wenn Sie auf „Ablehnen“ klicken, wird das Google-Analytics-Skript gar nicht geladen.",
        {
          table: {
            head: ["Name", "Zweck", "Dauer", "Wann gesetzt"],
            rows: [
              ["v4m-consent", "Speichert Ihre Auswahl (Akzeptieren / Ablehnen)", "Bis Sie sie löschen", "Bei Ihrer Auswahl; im Browser gespeichert (localStorage), wird nirgendwohin gesendet"],
              ["_ga", "Google Analytics: unterscheidet Besucher", "2 Jahre", "Nur nach „Akzeptieren“"],
              ["_ga_<ID>", "Google Analytics: merkt sich den aktuellen Besuch", "2 Jahre", "Nur nach „Akzeptieren“"],
              ["Google Maps", "Funktion der eingebetteten Karte", "Gemäß den Richtlinien von Google", "Wenn die Karte geladen wird"],
            ],
          },
        },
        { cookieButton: "Cookie-Einstellungen ändern" },
      ],
    },
    {
      id: "prava",
      title: "Ihre Rechte",
      blocks: [
        "Sie können jederzeit Auskunft darüber verlangen, welche Daten wir über Sie haben, und diese berichtigen oder löschen lassen, die Verarbeitung einschränken, die Daten herausverlangen oder der Verarbeitung widersprechen. Die Einwilligung zur Statistik können Sie mit der Schaltfläche oben ohne Nachteile widerrufen.",
        `Kontaktieren Sie uns unter ${site.phone.display} (Anruf, Viber oder WhatsApp) — wir antworten spätestens innerhalb von 30 Tagen. Wenn Sie der Meinung sind, dass Ihre Daten nicht korrekt verarbeitet wurden, können Sie sich an die Agentur für den Schutz personenbezogener Daten in Bosnien und Herzegowina wenden (azlp.ba).`,
      ],
    },
    {
      id: "sigurnost",
      title: "Sicherheit",
      blocks: [
        "Die Website läuft ausschließlich über eine verschlüsselte Verbindung (HTTPS). Auf Anfragen haben nur die Eigentümer der Villa Zugriff. Die Website richtet sich nicht an Personen unter 16 Jahren.",
      ],
    },
    {
      id: "izmjene",
      title: "Änderungen dieser Erklärung",
      blocks: ["Wenn wir ändern, wie wir Daten verwenden, aktualisieren wir diese Seite und das Datum „Zuletzt aktualisiert“ oben."],
    },
  ] satisfies PrivacySection[],
};
