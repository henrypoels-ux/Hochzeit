// Startdaten – werden einmalig angelegt, wenn die Datenbank leer ist
const C = (chapter, kategorie, bezeichnung, geplant, notizen = "", extra = {}) =>
  ({ kind: "kosten", chapter, data: { kategorie, bezeichnung, geplant, notizen, richtwert: true, ...extra } });
const T = (chapter, titel, faellig, zustaendig = "Beide", notizen = "") =>
  ({ kind: "aufgaben", chapter, data: { titel, faellig, zustaendig, erledigt: false, notizen } });

export function seedItems() {
  const S = "standesamt", F = "trauung";
  return [
    // Kapitel-Einstellungen
    { kind: "kapitel", chapter: S, data: {
      titel: "Standesamt Sölden", datum: "2027-11-27", ort: "Gemeindeamt Sölden, Tirol", gaeste_plan: 12,
      notiz: "Kleiner Kreis, engste Familie. Trauung vormittags → Sekt-Empfang + einfacher Lunch → abends Dinner im Hotel. Alternativtermin Fr 26.11.2027. Danach ein paar Tage Getaway im Hotel." } },
    { kind: "kapitel", chapter: F, data: {
      titel: "Freie Trauung", datum: "", jahr: "2028", ort: "", gaeste_plan: 90,
      notiz: "Größere Feier mit freier Trauung. Datum und Location noch offen." } },
    // Spartopf
    { kind: "sparplan", chapter: "gemeinsam", data: { monatsrate: "", sparstart: "2027-01-01", sparziel: "" } },

    // Locations Standesamt
    { kind: "locations", chapter: S, data: {
      name: "Gemeindeamt Sölden – Trausaal", art: "Trauung", status: "idee", ort: "Gemeindestraße 1, 6450 Sölden",
      kapazitaet: 60, kontakt: "Standesbeamtin Susanne Gritsch (Stand 2026), +43 5254 2225 116, standesamt@soelden.gv.at",
      notizen: "Kein Wohnsitz in Österreich nötig, kein Aufgebot. Trauung innerhalb von 6 Monaten nach Anmeldung. Offen: Samstag möglich? Gebühren?" } },
    { kind: "locations", chapter: S, data: {
      name: "Hotel Enzian, Hochsölden", art: "Hotel & Dinner", status: "idee", ort: "Hochsöldenstraße 7, Hochsölden (2.090 m)",
      url: "https://www.hotel-enzian.at", kontakt: "+43 5254 2252, info@hotel-enzian.at",
      notizen: "2026 offen ab ca. 20.11. → Öffnung Ende Nov. 2027 bestätigen lassen. Zimmerkontingent ~12 Pers., privates Dinner anfragen. Schneekettenpflicht – Transfer für ältere Gäste." } },
    { kind: "locations", chapter: S, data: {
      name: "ice Q, Gaislachkogl", art: "Empfang & Essen", status: "idee", ort: "Gaislachkogl, Sölden",
      notizen: "Ort des Antrags. Sekt-Empfang und evtl. Lunch für 12 Pers. anfragen. Plan B im Tal bei Sturm/Bahnstillstand. Alternative: Sekt vor dem Gemeindeamt, Lunch im Dorf." } },

    // Locations Freie Trauung
    { kind: "locations", chapter: F, data: {
      name: "Schloss Walbeck", art: "Komplett (Trauung + Feier)", status: "angefragt", ort: "Am Schloß Walbeck 31, 47608 Geldern",
      url: "https://www.schloss-walbeck.de", kapazitaet: 110,
      kontakt: "info@schloss-walbeck.de, Tel. 02831 9132920 (auf der Hochzeitsseite steht abweichend 02831 1327743)",
      preise_web:
`Recherche vom 06.12.2026. Konkrete Preise nennt die offizielle Website nicht.
• Freie Trauung möglich: Rittersaal (70–80), Kaminzimmer (ca. 40), Innenhof, Wiese, Waldtrauung
• Feier: bis ca. 110 Pers. beim Essen; Saal „Robin Hood“ max. 101, Innenhof max. 350
• Übernachtung: Hotel- und Familienzimmer vor Ort; laut Bridebook 26 Zimmer, Brautpaar-Zimmer in der Raummiete enthalten
• Getränkepauschalen gibt es, Preise nicht öffentlich
• Nur Drittportal (Bridebook, ohne Jahr, unsicher): Raummiete 0–4.000 €, Catering 30–99 € p. P., Pakete 99–250 € p. P., ab 40 Gästen, externer Caterer nicht erlaubt
• AGB (Stand 2019): 20 % Anzahlung, Rest 14 Tage vorher; Storno bis 90 Tage vorher 25 %
Preise stehen evtl. in der Hochzeitsbroschüre 2025 (PDF auf der Website).
Quellen: schloss-walbeck.de/hochzeit, /feiern/raeumlichkeiten, /agb; bridebook.com`,
      notizen: "Bei der Besichtigung fragen: Raummiete 2028, Mindestumsatz, Endzeit/Sperrstunde, eigener DJ erlaubt, Preise Zimmer." } },
    { kind: "locations", chapter: F, data: {"name": "Neimeshof", "art": "Komplett (Trauung + Feier)", "status": "angefragt", "ort": "Stadtfeld 32, 47906 Kempen-St. Hubert", "url": "https://www.neimeshof.de", "kapazitaet": 85, "kontakt": "info@neimeshof.de, 02152 961710 (Annekatrin & Alexander Louven)", "preise_web": "Recherche vom 06.12.2026 (neimeshof.de/location/preise und /location-konzept)\n• Raummiete 4.750 € inkl. MwSt. (gilt für neue Buchungen ab 15.11.2026). Enthalten: freie Trauung auf der Streuobstwiese, Mobiliar, Gläser, Kaffeeservice, Musikanlage, Kühlhaus, Endreinigung\n• Caterer und Getränke frei wählbar, kein Kork- oder Krümelgeld. Richtwerte der Location: Buffet 45–60 € p. P., Getränke unter 15 € p. P.\n• Service Pflicht: 48 € pro Stunde und Kraft, 1 Kraft je 20 Gäste\n• Preisbeispiel der Location: 80 Gäste ≈ 11.870 € (≈ 148 € p. P.), 60 Gäste ≈ 10.090 €; Deko vom Hof ca. 1.900 € extra, DJ extern\n• Max. 85 Gäste inkl. Kinder (jeder braucht einen Sitzplatz)\n• Musik bis 4 Uhr, kein Feuerwerk, kein Konfetti; Aufbau ab 9 Uhr am Tag, Abholung bis 14 Uhr am Folgetag\n• Exklusiv nur für euch, denkmalgeschützter Vierkanthof mit Wassergraben, keine Übernachtung vor Ort", "notizen": "Achtung: max. 85 Gäste inkl. Kinder – geplant sind ca. 90."} },
    { kind: "locations", chapter: F, data: {"name": "Wasserschloss Haus Neersdonk", "art": "Trauung", "status": "angefragt", "ort": "Haus Neersdonk 1, 47918 Tönisvorst", "url": "https://www.haus-neersdonk.de/hochzeit", "kontakt": "verwaltung@haus-neersdonk.de, 02156 7102 oder 0151 23096969 (Mo 9–12 + 18–19, Di–Sa 9–12 Uhr)", "preise_web": "Recherche vom 06.12.2026 (haus-neersdonk.de/hochzeit). Gemeint war vermutlich dieses Wasserschloss – unter „Neeshof“ gibt es nichts.\n• Vor allem Trauort: standesamtliche Trauung im Festsaal (Standesamt Tönisvorst) ab 395 €, ab Jan. 2027 ab 495 € – 22 Sitzplätze, 1 Stunde, Musik digital\n• Verlängerung je angefangene 30 Min. 49 €; Fr/Sa-Termine, Candlelight- und Mittsommer-Trauung mit Aufpreis\n• Freie Trauung unter freiem Himmel möglich (Pyramiden-Pavillons, Festsaal als Schlechtwetter-Plan)\n• Optional: Sektempfang im Schlosshof (Getränke selbst mitbringen, Gläser gegen Gebühr), Stehtische, Pavillon mit Holzboden, Zelt, Kaffee & Kuchen – Preise auf Anfrage\n• Einen Saal für Dinner und Party mit 90 Gästen nennt die Website nicht", "notizen": "Eher Ort für die Trauung + Sektempfang; die Feier bräuchte vermutlich eine zweite Location. Bei der Besichtigung klären."} },

    // Kosten Standesamt (Richtwerte für ca. 12 Personen)
    C(S, "Trauung & Formalitäten", "Trauungsgebühr Standesamt Sölden", 300, "Gebühren beim Standesamt erfragen"),
    C(S, "Trauung & Formalitäten", "Ehefähigkeitszeugnis, Urkunden, Nachbeurkundung", 150),
    C(S, "Essen & Getränke", "Sekt-Empfang (12 Pers.)", 250),
    C(S, "Essen & Getränke", "Lunch (12 Pers.)", 600),
    C(S, "Essen & Getränke", "Dinner im Hotel inkl. Getränke (12 Pers.)", 1500),
    C(S, "Unterkunft & Reise", "Hotel Enzian – Zimmer Brautpaar (ca. 3 Nächte)", 900),
    C(S, "Unterkunft & Reise", "Zimmer Familie (falls übernommen)", 0, "optional", { optional: true }),
    C(S, "Unterkunft & Reise", "Transfer für Gäste (Schneeketten, ältere Gäste)", 300),
    C(S, "Unterkunft & Reise", "Anreise Brautpaar", 300),
    C(S, "Dienstleister", "Fotograf (halber Tag)", 1200),
    C(S, "Outfit & Styling", "Eheringe", 2500),
    C(S, "Outfit & Styling", "Outfit Paula", 1000),
    C(S, "Outfit & Styling", "Outfit Henry", 600),
    C(S, "Outfit & Styling", "Haare & Make-up", 250),
    C(S, "Deko & Blumen", "Brautstrauß & Anstecker", 200),
    C(S, "Essen & Getränke", "Kleine Torte / Dessert", 150),
    C(S, "Puffer", "Puffer für Unvorhergesehenes", 500),

    // Kosten Freie Trauung (Richtwerte für ca. 90 Gäste)
    C(F, "Location", "Raummiete / Location-Pauschale", 3000),
    C(F, "Location", "Übernachtung Brautpaar", 250),
    C(F, "Essen & Getränke", "Menü oder Buffet (ca. 95 € × 90)", 8500),
    C(F, "Essen & Getränke", "Getränkepauschale (ca. 45 € × 90)", 4000),
    C(F, "Essen & Getränke", "Sekt-Empfang & Fingerfood nach der Trauung", 900),
    C(F, "Essen & Getränke", "Mitternachtssnack", 700),
    C(F, "Essen & Getränke", "Hochzeitstorte", 650),
    C(F, "Dienstleister", "Trauredner/in", 1300),
    C(F, "Dienstleister", "Fotograf (ganzer Tag)", 2800),
    C(F, "Dienstleister", "Videograf", 2500),
    C(F, "Dienstleister", "DJ", 1500),
    C(F, "Dienstleister", "Fotobox", 450),
    C(F, "Dienstleister", "Technik & Musik bei der Trauung", 300),
    C(F, "Dienstleister", "Kinderbetreuung", 400, "optional", { optional: true }),
    C(F, "Deko & Blumen", "Floristik (Brautstrauß, Tische, Trauung)", 2200),
    C(F, "Deko & Blumen", "Deko & Verleih (Stühle, Bogen, Licht)", 1200),
    C(F, "Papeterie", "Save-the-Date & Einladungen inkl. Porto", 600),
    C(F, "Papeterie", "Menü-, Tisch- und Platzkarten", 200),
    C(F, "Outfit & Styling", "Brautkleid", 2000),
    C(F, "Outfit & Styling", "Anzug Henry", 800),
    C(F, "Outfit & Styling", "Haare & Make-up", 500),
    C(F, "Outfit & Styling", "Schuhe & Accessoires", 400),
    C(F, "Sonstiges", "Gastgeschenke", 300),
    C(F, "Sonstiges", "Shuttle für Gäste", 600),
    C(F, "Sonstiges", "Trinkgelder", 400),
    C(F, "Sonstiges", "Flitterwochen", 0, "optional – Betrag eintragen, falls aus dem Spartopf", { optional: true }),
    C(F, "Puffer", "Puffer (ca. 10 %)", 2000),

    // Aufgaben Standesamt
    T(S, "Standesamt Sölden: Termin 26./27.11.2027 anfragen (Samstag möglich? Gebühren?)", "2027-01-15", "Henry"),
    T(S, "Hotel Enzian: Öffnung Ende Nov. 2027, Zimmerkontingent ~12 Pers., privates Dinner anfragen", "2027-01-31"),
    T(S, "ice Q: Sekt-Empfang / Lunch für 12 Pers. anfragen", "2027-02-28"),
    T(S, "Familie informieren und einladen", "2027-03-31"),
    T(S, "Fotograf vor Ort anfragen", "2027-04-30"),
    T(S, "Namensführung klären", "2027-05-31"),
    T(S, "Ehefähigkeitszeugnis beim Standesamt Straelen beantragen (frühestens Juni 2027, 6 Monate gültig)", "2027-06-30", "Beide",
      "Unterlagen: Ausweis, Geburtsurkunde, Meldebescheinigung, ggf. Staatsangehörigkeitsnachweis"),
    T(S, "Eheringe aussuchen", "2027-08-31"),
    T(S, "Outfits besorgen", "2027-09-30"),
    T(S, "Transfer für ältere Gäste organisieren (Schneekettenpflicht)", "2027-10-15"),
    T(S, "Nachbeurkundung beim Standesamt Straelen", "2027-12-31"),

    // Aufgaben Freie Trauung (Fristen grob für Sommer 2028 – anpassen, sobald das Datum steht)
    T(F, "Locations besichtigen: Schloss Walbeck, Neimeshof, Haus Neersdonk", "2027-01-31"),
    T(F, "Datum festlegen", "2027-02-28"),
    T(F, "Location buchen", "2027-03-31"),
    T(F, "Trauredner/in buchen", "2027-06-30"),
    T(F, "Fotograf & Videograf buchen", "2027-06-30"),
    T(F, "DJ / Band buchen", "2027-06-30"),
    T(F, "Gästeliste festlegen (fragliche Gäste entscheiden)", "2027-09-30"),
    T(F, "Save-the-Date verschicken", "2027-10-31"),
    T(F, "Floristik & Deko festlegen", "2027-12-31"),
    T(F, "Outfits aussuchen", "2028-01-31"),
    T(F, "Einladungen verschicken", "2028-01-31"),
    T(F, "Probeessen & Menü festlegen", "2028-02-28"),
    T(F, "Torte bestellen", "2028-03-31"),
    T(F, "Zu- und Absagen einsammeln", ""),
    T(F, "Tischplan erstellen", ""),
    T(F, "Ablaufplan mit allen Dienstleistern abstimmen", ""),
  ];
}

export const VENDOR_DEFAULTS = {
  standesamt: ["Fotograf", "Videograf", "Floristik", "Torte", "Styling"],
  trauung: ["Fotograf", "Videograf", "DJ / Band", "Trauredner", "Floristik", "Torte", "Styling", "Papeterie", "Deko & Verleih"],
};
