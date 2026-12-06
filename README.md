# Hochzeitsplaner Henry & Paula

Web-App für die Planung von Standesamt 2027 und freier Trauung 2028. Sie läuft im Browser auf Handy und Laptop.

**Inhalt:** Locations mit Status, Bewertung und Vergleich · Gästeliste (sicher/fraglich, Begleitung, Zusagen) · Dienstleister · Kosten · Aufgaben · Ideen · Tischplan · Budget & Spartopf

**Technik:** statische Seite auf GitHub Pages (kein Build nötig) + Supabase (Datenbank, Login, Dateiablage, Live-Sync).
Ohne Supabase-Zugang läuft die App im Demo-Modus mit Speicherung im Browser.

## Einrichtung (einmalig)

1. **Supabase-Projekt** anlegen (supabase.com, kostenlos, Region Europe).
2. In `schema.sql` die beiden E-Mail-Adressen eintragen. Danach die Datei komplett im Supabase **SQL Editor** ausführen.
3. **Authentication → URL Configuration**: Als *Site URL* die GitHub-Pages-Adresse eintragen, z. B. `https://henrypoels-ux.github.io/Hochzeit/`. Dieselbe Adresse auch unter *Redirect URLs* eintragen.
4. Optional mit Passwort statt Login-Link: **Authentication → Users → Add user**. Dort beide Nutzer mit E-Mail und Passwort anlegen und „Auto confirm“ anhaken.
5. In `config.js` die **Project URL** und den **anon public key** eintragen (zu finden unter Project Settings → API).
6. GitHub → Repo → **Settings → Pages**: als Quelle „Deploy from branch“ wählen, `main` / root.

## Aufs Handy

Seite in Safari bzw. Chrome öffnen und über **Teilen → Zum Home-Bildschirm** ablegen. Danach startet sie wie eine App.

## Daten

Alle Einträge liegen in der Tabelle `items` (`kind` = Bereich, `chapter` = standesamt | trauung | gemeinsam, `data` = Inhalt als JSON).
Wer einen Eintrag angelegt oder geändert hat, setzt die Datenbank selbst (`created_by`, `updated_by`).
Dateien (Angebote als PDF, Bilder) liegen im privaten Storage-Bucket `dokumente`.
