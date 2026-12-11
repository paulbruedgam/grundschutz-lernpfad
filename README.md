# Grundschutz-Lernpfad

Interaktiver Lernpfad zu den BSI-Vorgehensweisen für Sicherheitskonzepte – statisch, offline nutzbar, ohne Build.

Aktuell umgesetzt sind die Kernschritte der **Standard-Absicherung** nach BSI-Standard 200-2 einschließlich der Risikoanalyse nach BSI-Standard 200-3:

| Station | Schritt | Quelle | Stand |
|---|---|---|---|
| 4 | Strukturanalyse | 200-2 Kap. 8.1 | verfügbar |
| 5 | Schutzbedarfsfeststellung | 200-2 Kap. 8.2 | verfügbar |
| 6 | Modellierung | 200-2 Kap. 8.3 | verfügbar |
| 7 | IT-Grundschutz-Check | 200-2 Kap. 8.4 | verfügbar |
| 8 | Risikoanalyse | 200-2 Kap. 8.5, 200-3 | verfügbar |

Ein durchgehendes, **fiktives** Fallbeispiel (Brandtwerk Hydraulik GmbH) verbindet die Stationen.

## Roadmap

- [x] Standard-Absicherung nach BSI 200-2 (Stationen 1–10: Initiierung, Organisation, Dokumentation, Kernschritte nach Kap. 8, Umsetzung, Aufrechterhaltung) mit Risikoanalyse nach BSI 200-3
- [x] Basis-Absicherung nach BSI 200-2 (Kap. 6, mit den Rahmenschritten Kap. 3–5 und 10)
- [x] Kern-Absicherung nach BSI 200-2 (Rahmenschritte Initiierung, Organisation, Dokumentation und Aufrechterhaltung; Stationen 4–11 nach Kap. 7.2–7.9: Geltungsbereich, Kronjuwelen, Strukturanalyse, Schutzbedarf, Modellierung, Check, Risikoanalyse, Umsetzung)
- [x] Vorgehen nach BSI-Standard 300-1 (Grundschutz++) als eigene Vorgehensweise – PS1 bis PS5
- [x] Vergleichsansicht BSI-Standard 200-2 ↔ 300-1 und ISMS ↔ BCM (`#/vergleich`)
- [x] Release 1.0: Barrierefreiheit (WCAG 2.2 AA, automatisiert geprüft), Druckansicht, Import und Export des Lernstands
- [x] Business Continuity Management nach BSI-Standard 200-4 (10 Stationen: Initiierung, Konzeption, BAO, BIA, Soll-Ist-Vergleich, Risikoanalyse, Strategien, Pläne, Üben, Verbesserung)
- [x] Schrittweise Animationen: Schutzbedarfsvererbung (1.9), BIA-Zeitachse (1.10), Risikobehandlung und Abschottung (1.11), Gruppenbildung, GS++-Hierarchie, Vergleich (1.12)
- [x] Glossar mit verlinkten Fachbegriffen (`#/glossar`)
- [x] Änderungsprotokoll in der App (`#/aenderungen`)
- [x] Abschlusstest und Wiederholungsmodus je Vorgehensweise
- [x] Dokumentenmappe je Vorgehensweise (Druck/PDF)
- [x] Vortragsmodus für Schulungen und Webinare (Knopf „Vortrag“ oder `?vortrag`)
- [x] Lernziele und Zeitbedarf je Station, Wegempfehlung für den Einstieg
- [x] Gesamtpfad Basis → Kern → Standard mit Übergaben und gemeinsamer Mappe
- [x] Auditübung „Fehler finden“ je Vorgehensweise
- [x] Lernbegleiter „Schildi“ mit Audit-Stempel nach Lernfortschritt und fünf versteckten Praxis-Fundstücken
- [ ] Suche in der Funktionsleiste

## Nutzung

**Download:** Jedes [Release](https://github.com/paulbruedgam/grundschutz-lernpfad/releases) enthält die fertige App als ZIP (`grundschutz-lernpfad-v<Version>.zip`) mit SHA-256-Prüfsumme. Entpacken und `index.html` öffnen oder den Ordner auf einen beliebigen Webserver legen.

Lokal ist keine Installation, kein Build und kein Server nötig:

- `index.html` im Browser öffnen (funktioniert auch über `file://`), oder
- lokal ausliefern, z. B. `python3 -m http.server` und `http://localhost:8000` aufrufen.

Der Lernstand wird ausschließlich im `localStorage` des Browsers gespeichert. Auf der Übersicht lässt er sich als JSON exportieren und wieder importieren, etwa für einen anderen Browser.

**Drucken:** Jede Ergebnisseite und der Vergleich haben den Knopf „Ergebnis drucken oder als PDF speichern“. Das Druck-Stylesheet blendet Navigation und Bedienelemente aus, bricht Tabellen nicht ab und schreibt externe Links aus.

**Barrierefreiheit:** Ziel ist WCAG 2.2 AA. Skip-Link, Landmarken, Reiter nach ARIA-Muster (Pfeiltasten, Pos1/Ende, Enter), beschriftete Auswahlgruppen, sichtbarer Fokus, tastaturbedienbare scrollbare Tabellen, ausreichende Kontraste und `prefers-reduced-motion` werden unterstützt. Ein automatischer Test (axe-core) prüft jede Ansicht; Hinweise auf verbleibende Barrieren bitte als Issue melden.

## Aufbau

```
index.html              App-Shell
css/app.css             Gestaltung (keine externen Ressourcen)
js/app.js               Navigation, Routing (#/<methode>/station/<id>/<tab>), Übersicht und Methodenseiten
js/store.js             Lernstand im localStorage, getrennt je Vorgehensweise
js/ui.js                Helfer (Escaping, Tabs, Quiz)
js/animation.js         Schrittweise Animationen (SVG, Steuerung, Barrierefreiheit)
js/typografie.js        Verhindert Umbrüche in Angaben wie „BSI-Standard 200-4“ oder „24 Std.“
js/glossar.js           Glossarseite und Verlinkung der Fachbegriffe
js/lernkontrolle.js     Abschlusstest und Wiederholungsmodus
js/mappe.js             Dokumentenmappe aus den Ergebnis-Reitern
js/lernpfad.js          Lernziele, Zeitbedarf und Wegempfehlung
js/pfad.js              Gesamtpfad Basis → Kern → Standard und gemeinsame Mappe
js/audit.js             Auditübung „Fehler finden“
data/audit.js           Auszüge für die Auditübung (200-2, 300-1, 200-4)
data/pfad.js            Phasen und Übergaben des Gesamtpfads
data/lernziele.js       Lernziele je Station, Fragen und Regeln der Wegempfehlung
js/vortrag.js           Vortragsmodus für Schulungen (Tastatur, eigener Stand)
js/begleiter.js         Lernbegleiter „Schildi“: Audit-Stempel, Fundstücke, Sprechblase
js/aktualisierung.js    Erkennt ein neues Release und lädt die Seite einmal neu
css/app.css             Gestaltung nach dem Design System „Resiliente Klarheit“ (Tokens am Anfang der Datei)
fonts/                  IBM Plex Sans und Mono (SIL Open Font License)
img/                    Monogramm „gs“ (Kopfzeile, Favicon; Varianten standard, einfarbig)
docs/DESIGN-SYSTEM.md   Beschreibung des Design Systems „Resiliente Klarheit“
js/modules/<station>.js Interaktive Module je Station (struktur, schutzbedarf, modellierung, check, risiko)
data/fallbeispiel.js    Fallbeispiel inkl. Musterlösungen (Stationen 4–5)
data/fall_*.js          Fallbeispiel-Daten für Modellierung, Check, Risikoanalyse
data/bausteine_auszug.js  Auszug Bausteinkennungen/-titel (abgeglichen mit Kompendium Edition 2023)
data/gefaehrdungen_g0.js  Elementare Gefährdungen G 0.1–G 0.47
data/stationen.js       Stationen der Standard-Absicherung, Texte, Quizfragen
data/rahmen.js          Rahmenschritte der Standard-Absicherung (Kap. 3–5, 9–10)
js/modules/rahmen.js    Module der Rahmenschritte
data/basis.js           Basis-Absicherung: Stationen, Übungen, Inhalte
js/modules/basis.js     Module der Basis-Absicherung
data/basis_rahmen.js    Rahmenschritte der Basis-Absicherung (Kap. 3–5, 10)
js/modules/basis_rahmen.js  Module der Rahmenschritte der Basis-Absicherung
data/kern.js            Kern-Absicherung: Stationen, Übungen, Inhalte
data/kern_rahmen.js     Rahmenschritte der Kern-Absicherung (Kap. 3–5, 7.9, 10)
js/modules/kern_rahmen.js  Module der Rahmenschritte der Kern-Absicherung
js/modules/kern.js      Module der Kern-Absicherung
data/gspp.js            Grundschutz++ (BSI 300-1): Prozessschritte PS1–PS5, Übungen, Inhalte
data/vergleich.js       Gegenüberstellung 200-2 ↔ 300-1 und Übung
data/animationen.js     Definitionen der Animationen (aus den Falldaten berechnet)
data/glossar.js         Glossarbegriffe mit Erklärung und Quelle
data/bcm.js             BCM nach BSI-Standard 200-4: Stationen, Fallbeispiel, Übungen, Inhalte
js/modules/gspp.js      Module von Grundschutz++
js/modules/bcm.js       Module des BCM (BSI-Standard 200-4)
data/methoden.js        Vorgehensweisen (Standard, Basis, Kern, Grundschutz++) mit ihren Stationen
js/version.js           Versionsnummer
tools/check-data.js     Konsistenzprüfung der Daten (Node, ohne Abhängigkeiten)
tools/build-site.mjs    App für das Release zusammenstellen, mit Versionsangabe an allen Dateien
tools/changelog.js      data/changelog.js aus CHANGELOG.md erzeugen (Seite „Änderungen“)
tools/check-kompendium.js  Abgleich mit einem Kompendium-Volltext (lokal)
tests/layout-check.mjs  Layout-Regressionstest (Playwright)
tests/a11y-check.mjs    Barrierefreiheitstest (Playwright, axe-core)
tests/umbruch-check.mjs Umbruchprüfung für schmale Bildschirme
docs/konzept.md         Konzept und Meilensteine
```

Bewusste Entscheidungen:

- **Kein Framework, keine ES-Module, kein `fetch()` für Inhalte** – damit die App per Doppelklick über `file://` läuft. Daten liegen als JS-Dateien vor (`window.GS`). Einzige Ausnahme ist die Versionsprüfung, wenn die App über einen Webserver ausgeliefert wird (siehe Veröffentlichung); lokal entfällt sie.
- **Inhalte und Logik getrennt** – neue Stationen oder Vorgehensweisen (Basis-, Kern-Absicherung, BSI 300-1) entstehen über neue Datendateien und Module.

## Veröffentlichung

Die App wird nur noch als Release ausgeliefert, nicht mehr über GitHub Pages. Nach jedem Merge auf `main` legt `.github/workflows/release.yml` für eine neue Version in `js/version.js` das Tag `v<Version>` und ein GitHub-Release an (Text aus dem CHANGELOG). Vorher prüft er die Daten und baut die App mit `node tools/build-site.mjs`:

- Alle eigenen Dateien in `index.html` (Stylesheet, Skripte, Daten, Favicon, Logo) und die Schriften in `css/app.css` erhalten `?v=<Version>`. Wer die App auf einem Webserver aktualisiert, bekommt damit neue Adressen; der Browser lädt jede Datei frisch statt aus dem Cache.
- `version.json` enthält die gebaute Version. `js/aktualisierung.js` vergleicht sie beim Start mit der geladenen Version. Hält der Browser noch eine alte `index.html`, lädt die Seite einmal mit `?v=<neue Version>` neu. Eine Sperre in `sessionStorage` verhindert Schleifen.
- Das Skript bricht ab, wenn ein eigener Verweis ohne Versionsangabe bleibt oder eine Datei fehlt.
- Der Ordner wird als `grundschutz-lernpfad-v<Version>.zip` gepackt und mit einer `.sha256`-Datei an das Release gehängt.

Lokal ausprobieren: `node tools/build-site.mjs /tmp/site && python3 -m http.server -d /tmp/site`.

## Entwicklung

```bash
node tools/check-data.js   # Datenkonsistenz prüfen (läuft auch in GitHub Actions)
node tools/changelog.js    # nach jeder Änderung an CHANGELOG.md: data/changelog.js neu erzeugen

node tools/check-kompendium.js <kompendium.txt>   # Fachdaten mit dem Kompendium-Volltext abgleichen (Text nicht im Repo)

npm ci                                  # einmalig: Playwright installieren
npx playwright install chromium         # einmalig: Browser laden
npm run test:layout                     # Layout-Regressionstest
npm run test:a11y                       # Barrierefreiheit (axe-core, WCAG 2.2 AA + Best Practices)
npm run test:umbruch                    # getrennte Angaben wie „200-|4“ auf Handybreiten
```

Der Layout-Test öffnet jede Station und jeden Tab in drei Breiten (390, 1040, 1440 px) und meldet Konsolenfehler, zusammengefallene Tabellen und waagerechten Überlauf. Er läuft in GitHub Actions als eigener Job für jeden Pull Request. Mit `CHROME_PATH=/pfad/zu/chrome` lässt sich ein lokal installierter Browser verwenden. Der CI-Runner nutzt breitere Ersatzschriften; `LAYOUT_FONT="DejaVu Sans" npm run test:layout` stellt das lokal nach.

Der Barrierefreiheitstest prüft jede Station und jeden Tab mit axe-core – einmal im Ausgangszustand und einmal mit angezeigter Lösung – und bedient je Station die Reiterleiste per Tastatur. Er läuft im selben CI-Job wie der Layout-Test.

Branch-Schutz: `main` ist geschützt. Änderungen kommen nur über Pull Requests; gemergt werden kann erst, wenn die Prüfungen „Datenprüfung“ und „Layout- und Barrierefreiheitstest“ (Workflow `check.yml`) erfolgreich waren. Beide laufen nur für Pull Requests, nicht auf `main`.

Release: Jeder Merge auf `main` mit neuer Version prüft die Daten, baut die App und legt ein GitHub-Release mit ZIP an (`.github/workflows/release.yml`). Im ZIP stecken nur `index.html`, `css/`, `js/`, `data/`, `fonts/`, `img/`, `version.json` und die Lizenzdateien.

Routen:

- `#/` – Übersicht mit Methodenauswahl
- `#/glossar`, `#/glossar/<begriff>` – Glossar
- `#/aenderungen` – Änderungen aller Versionen (über die Versionsnummer in der Fußzeile)
- `#/<methode>/abschlusstest`, `#/<methode>/wiederholen` – Lernkontrolle
- `#/<methode>/mappe` – Dokumentenmappe
- `#/<methode>` – Startseite einer Vorgehensweise (`standard`, `basis`, `kern`, `gspp`, `bcm`)
- `#/<methode>/station/<id>/<tab>` – Station; alte Links `#/station/…` werden auf `#/standard/station/…` umgeleitet
- `#/vergleich` – Vergleich BSI-Standard 200-2 ↔ 300-1 und ISMS ↔ BCM

Der Lernstand liegt im localStorage unter `gs-lernapp-v1` mit Schlüsseln `<methode>/<schlüssel>` (Schema 2). Ein Lernstand aus Version 0.4.x wird beim ersten Laden der Standard-Absicherung zugeordnet.

Neue Vorgehensweise hinzufügen: Eintrag in `data/methoden.js` mit eigener Stationsliste; `status: "verfuegbar"`, sobald mindestens eine Station umgesetzt ist.

Neue Station hinzufügen:

1. Station in der Stationsliste der Methode auf `status: "verfuegbar"` setzen und `modul` angeben.
2. Inhalte unter `GS.inhalte.<modul>` ergänzen.
3. Modul `js/modules/<modul>.js` mit `render(root, tab)` und `teilziele` anlegen (Rahmen: `GS.ui.station`) und in `index.html` einbinden.

## Versionierung

- [Semantic Versioning](https://semver.org/lang/de/): neue Inhalte oder Funktionen erhöhen die Nebenversion (0.5.0), reine Korrekturen die Patch-Version (0.4.1).
- Die Version steht in `js/version.js` und `package.json` und wird unten rechts in der App angezeigt. Jeder PR erhöht sie und ergänzt `CHANGELOG.md` mit einem Abschnitt `## [x.y.z] – Datum`; die Datenprüfung bricht ab, wenn die drei Stellen nicht übereinstimmen.
- Nach dem Merge auf `main` legt `.github/workflows/release.yml` das Tag `v<Version>` und ein GitHub-Release mit dem Changelog-Abschnitt an – für 1.0.0 also `v1.0.0`.

## Gestaltung

Die App folgt dem Design System „Resiliente Klarheit“, beschrieben in [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md): helle Flächen, Stahlblau für Struktur, Petrol für Fortschritt und Kontinuität, Terrakotta für die Hauptaktion und den Fokus; Schrift IBM Plex Sans und Mono; keine Schatten. Aufbau: Kopfzeile mit Gesamtfortschritt und Funktionsleiste, Lernpfad-Seitenleiste mit Status je Station, Brotkrümelpfad und auf breiten Bildschirmen ein zweispaltiger Arbeitsbereich (Referenz & Kontext links, Übung rechts). Alle Tokens stehen am Anfang von `css/app.css`. Die Layout-Prüfung meldet Farben außerhalb des Design Systems, Schatten, Terrakotta `#D95338` als Schriftfarbe und mehr als einen Primär-Button je Ansicht.

### Lernbegleiter

Unten rechts sitzt der Lernbegleiter „Schildi“. Er zeigt einen Audit-Stempel nach dem Anteil erledigter Teilziele über alle Vorgehensweisen (unter 25 % „Ungeprüft · Grüne Wiese“, ab 25 % „Basis-Absicherung“, ab 60 % „Fast auditreif“, 100 % „Zertifiziert (inoffiziell)“, mit allen Fundstücken „Zertifiziert ★ Spürnase“) und zählt gefundene Praxis-Fundstücke. In fünf Grundlagen-Texten steckt je ein unscheinbares Symbol; ein Klick darauf zeigt eine Anekdote aus der Praxis. Fünf schnelle Klicks auf den Stempel schalten eine Prüfnotiz frei. Ein Klick auf das Schild blendet die Sprechblase ein oder aus. Der Zustand liegt im Lernstand und wird mit „Fortschritt zurücksetzen“ geleert. Im Vortragsmodus und beim Drucken ist der Begleiter ausgeblendet.

## Hinweise

- Die Texte sind eigene Zusammenfassungen. Maßgeblich sind die BSI-Standards 200-1, 200-2, 200-3, 200-4, 300-1, das IT-Grundschutz-Kompendium und der Anwenderkatalog Grundschutz++.
- Kein offizielles Angebot des BSI.
- Unternehmen und Daten des Fallbeispiels sind frei erfunden.

## Lizenz

- **Code** (`index.html`, `css/`, `js/`, `tools/`, `.github/`): [MIT](LICENSE)
- **Lerninhalte** (`data/`, `docs/`): [CC BY 4.0](LICENSE-CONTENT)
- **Schriften** (`fonts/`): IBM Plex, [SIL Open Font License 1.1](fonts/OFL-IBM-Plex.txt)
- **Monogramm** (`img/`): Monogramm „gs“ des Grundschutz-Lernpfads, nicht Teil der MIT-Lizenz

Die BSI-Standards und das IT-Grundschutz-Kompendium sind nicht Teil dieser Lizenzen.
