# Changelog

Versionierung nach [Semantic Versioning](https://semver.org/lang/de/). Ab 0.4.0 erhält jede Version ein Tag `v<Version>` und ein GitHub-Release; die Versionen 0.1.0 bis 0.3.0 wurden nicht getaggt.

## [1.32.0] – 2026-12-11

### Neu
- Standortgrafik im Fallbeispiel: Verwaltungsgebäude und Fertigungshalle mit ihren Geschäftsprozessen sowie die externen Partner (Lohnabrechnungsdienstleister, Spedition). Sie steht im Steckbrief auf der Seite „Fallbeispiel“.
- Auf der Übersicht und den Methodenseiten ersetzt die Grafik die Prozessliste. Die von der Vorgehensweise betrachteten Prozesse sind hervorgehoben, die übrigen ausgegraut; eine Legende und Hinweise für Screenreader nennen den Zustand.

### Technik
- `GS.fallbeispiel.gesamt` enthält die Lage der Prozesse (`gebaeude`) und die externen Partner (`extern`). Die Datenprüfung meldet Prozesse ohne oder mit doppeltem Gebäude und externe Partner, die nicht in den Ressourcen ihres Prozesses stehen.
- Die Grafik ist reines HTML/CSS mit Container-Query: Texte bleiben auf schmalen Bildschirmen lesbar, die Gebäude stehen dann untereinander.

## [1.31.0] – 2026-12-11

### Geändert
- Fallbeispiel vollständig und konsistent: Die Seite „Fallbeispiel“ zeigt das ganze Unternehmen mit allen vier Geschäftsprozessen (GP1 Auftragsabwicklung, GP2 Personalabrechnung, GP3 Konstruktion und Kalkulation, GP4 Fertigung und Versand), den Anwendungen A1–A6 und den Ressourcen der Fertigung sowie eine Übersicht, welche Vorgehensweise welchen Ausschnitt betrachtet.
- Standard-Absicherung: Der Geltungsbereich nennt GP1 und GP2 ausdrücklich und klammert GP3 (über die Kern-Absicherung abgesichert) und GP4 begründet aus.
- Steckbrief auf Methodenseiten und Referenzkarte der Stationen zeigen den Umfang der jeweiligen Vorgehensweise statt des Geltungsbereichs der Standard-Absicherung; neue Karte „Geschäftsprozesse von Brandtwerk“ mit „betrachtet“/„nicht betrachtet“.
- Die Kennzahlen „Informationsverbund auf einen Blick“ heißen jetzt „Informationsverbund der Standard-Absicherung“ und stehen nur noch bei der Standard-Absicherung.

### Prüfung
- Datenprüfung: Gesamtbild, Umfänge je Vorgehensweise und Prozessnamen des BCM müssen zueinander passen.

## [1.30.0] – 2026-12-11

### Neu
- Seite „Änderungen“ (`#/aenderungen`): zeigt das Änderungsprotokoll in der App, neueste Version zuerst, die drei jüngsten aufgeklappt. Erreichbar über die Versionsnummer in der Fußzeile.
- `tools/changelog.js` erzeugt `data/changelog.js` aus `CHANGELOG.md`; die Datenprüfung meldet eine veraltete Datei.

### Geändert
- Die Versionsnummer in der Fußzeile verweist auf die Seite „Änderungen“ statt auf `CHANGELOG.md` bei GitHub.

## [1.29.0] – 2026-12-11

### Geändert
- Keine Veröffentlichung mehr über GitHub Pages: `.github/workflows/pages.yml` entfällt.
- Der Release-Workflow prüft die Daten, baut die App mit `tools/build-site.mjs` und hängt sie als `grundschutz-lernpfad-v<Version>.zip` mit SHA-256-Prüfsumme an das Release.
- README: Download über die Releases statt Online-Adresse; Abschnitt „Veröffentlichung“ beschreibt den Release-Weg.

## [1.28.0] – 2026-12-10

### Geändert
- Fußzeile nimmt den Lernbegleiter auf: Auf breiten Bildschirmen steht er rechts neben dem Text, auf schmalen darunter. Der leere Streifen unter der Fußzeile entfällt.
- Audit-Stempel: „Ungeprüft · Grüne Wiese“ statt „Grüner Tisch“.

### Neu
- Cache-Busting für GitHub Pages: `tools/build-site.mjs` stellt die Seite zusammen und versieht alle eigenen Dateien (Stylesheet, Skripte, Daten, Favicon, Logo, Schriften) mit `?v=<Version>`; dazu `version.json`.
- `js/aktualisierung.js` erkennt auf der veröffentlichten Seite ein neues Release und lädt einmal neu, falls der Browser noch eine alte `index.html` hält.

## [1.27.1] – 2026-12-10

### Gestaltung
- Monogramm „gs“ mit Lernpfad-Cursor: Der Cursorblock besteht aus drei Abschnitten (oben Terrakotta für die aktuelle Station, darunter zweimal Petrol hell für erledigte Stationen); Ecken auf den Kartenradius des Design Systems abgerundet (Radius 24 von 96).

## [1.27.0] – 2026-12-10

### Neu
- Lernbegleiter „Schildi“ unten rechts: Audit-Stempel nach dem Anteil erledigter Teilziele über alle Vorgehensweisen (Ungeprüft · Grüner Tisch, Basis-Absicherung, Fast auditreif, Zertifiziert, mit allen Fundstücken „Zertifiziert ★ Spürnase“), Zähler der Fundstücke und eine Sprechblase mit Sprüchen zum Stand. Ersetzt den geplanten XP-Zähler.
- Fünf versteckte Praxis-Fundstücke in Grundlagen-Texten: USB-Stick (Standard, Umsetzung), Kaffeeküche (Standard, Strukturanalyse), Post-it (Basis, Check), Kabelbinder (Kern, Strukturanalyse), Notfallhandbuch (BCM, Pläne).
- Fünf schnelle Klicks auf den Stempel schalten satirische Prüfnotizen frei.

### Geändert
- Mit Lernbegleiter steht die Versionsnummer in der Fußzeile statt unten rechts.
- Lernstand: bereichsübergreifende Werte (`begleiter/…`); „Fortschritt zurücksetzen“ leert auch die Fundstücke.

## [1.26.0] – 2026-12-10

### Geändert (Checkliste, erste Runde)
- Einleitungstexte (`.lead`) nutzen die volle Breite des Inhaltsbereichs; auf großen Bildschirmen bleibt rechts kein Leerraum mehr.
- Vergleich der Vorgehensweisen, Animation „Breite gegen Tiefe“: Basis-Anforderungen sind sichtbar eingefärbt (Petrol hell); leere Felder sind heller und umrandet.
- Grundschutz++, Station 2, Grundlagen und Hilfsmittel der Übungen: Zielobjektkategorien als Baum mit einem Kasten je Wurzelkategorie und Verbindungslinien statt einer eingerückten Liste.

### Behoben
- Karten direkt nach einer Tabelle hatten keinen Abstand, unter anderem „ISMS und Business Continuity Management“ (Vergleich), „Gestaltungsentscheidungen“ (GS++ Station 2), „Umsetzungsplan (korrigiert)“ (GS++ Station 3), „Weitere Schritte“ (Kern) und „Zeitkritische Ressourcen“ (BCM) sowie in den Mappen.
- Die Layout-Prüfung meldet jetzt jede Karte ohne Abstand zum Element davor, nicht nur zu einer anderen Karte.

## [1.25.1] – 2026-12-10

### Behoben
- Antwortoptionen in Einstiegsfragen, Quiz und Abschlusstest: Der Text steht wieder geschlossen neben dem Auswahlfeld. Angaben wie „BSI-Standard 200-2“ rutschten bisher in eine eigene Zeile.
- Layout-Prüfung erkennt Antwortoptionen, deren Text nicht als ein Block neben dem Auswahlfeld steht.

## [1.25.0] – 2026-12-10

### Gestaltung
- Neues Design System „Resiliente Klarheit“ (beschrieben in `docs/DESIGN-SYSTEM.md`): helle Flächen, Stahlblau für Struktur, Petrol für Fortschritt, Terrakotta für Hauptaktion und Fokus; Typoskala 12–24 px, Radien 6/10/12 px, Badges für Status, Schutzbedarf und Risiko.
- Kopfzeile in zwei Ebenen: Monogramm, Titel und Gesamtfortschritt über alle Vorgehensweisen; Funktionsleiste mit Lernpfad, Fallbeispiel, Methoden & Standards, Glossar und Dokumentenmappe.
- Seitenleiste mit Fortschritt der aktiven Vorgehensweise und Status je Station (Abgeschlossen, In Bearbeitung, Offen, Aktuell, Geplant).
- Stationen mit Brotkrümelpfad, Titel „Station n: …“, Tags für Vorgehensweise und Quelle, Status-Badge und einer Karte „Referenz & Kontext“; ab 1500 px Fensterbreite steht sie als eigene Spalte neben der Übung.
- Monogramm „gs“ in Stahlblau mit Cursor in Terrakotta.

### Neu
- Bereich „Fallbeispiel“ (`#/fallbeispiel`): Steckbrief, Kennzahlen, Geschäftsprozesse und Anwendungen der Brandtwerk Hydraulik GmbH.
- Übersicht der Dokumentenmappen aller Vorgehensweisen (`#/mappen`).

### Barrierefreiheit
- Primär-Button in `#BD432A` statt `#D95338` (Kontrast 5,3 : 1 statt 4,0 : 1); eigene Kontur für Bedienelemente (`#64748B`, 4,8 : 1).

### Prüfung
- Layout-Prüfung zusätzlich in 1680 px Breite; Farbprüfung auf die Tokens von „Resiliente Klarheit“ umgestellt; Terrakotta `#D95338` als Schriftfarbe wird gemeldet.

## [1.24.1] – 2026-12-10

### Gestaltung
- Eigenes Tool-Monogramm „gs“ für Kopfzeile und Favicon, abgeleitet vom Markenmonogramm „pb“ (gleiche Geometrie, IBM Plex Mono Medium, orangefarbener Cursorblock); Varianten hell, Bühne und einfarbig in `img/`.
- Markenmonogramm „pb“ aus dem Repository entfernt.

## [1.24.0] – 2026-12-09

### Gestaltung
- Corporate Design Paul Brüdgam: heller Lesebereich (Papierweiß, Nachtblau, Orange dunkel), Kopfzeile als Bühne mit Monogramm „pb“, Favicon.
- Schrift IBM Plex Sans und Mono, lokal eingebunden (SIL Open Font License); Typoskala des Design Systems, Labels in Plex Mono über den Überschriften.
- Formensprache F3: keine Schatten und keine Randbalken, getönte Flächen, Radien 8 px und 6 px, Abstände im 4-px-Raster.
- Buttons nach Baustein: ein Primär-Button je Ansicht, Mindesthöhe 44 px; Tabellenköpfe in Plex Mono; Status- und Risikofarben aus den Statustokens, immer mit Wort.
- Animationen und Diagramme in Nachtblau, Stahlblau und den Statusfarben.

### Prüfung
- Layout-Prüfung meldet Farben außerhalb des Design Systems, Schatten, Signalorange als Text im Lesebereich und mehr als einen Primär-Button je Ansicht.
- GitHub Pages veröffentlicht zusätzlich `fonts/` und `img/`.
- Barrierefreiheitsprüfung scrollt vor der Prüfung gelöster Übungen nach oben, damit Elemente unter der festen Kopfzeile nicht als verdeckt gelten.

## [1.23.2] – 2026-12-09

### Behoben
- Gesamtpfad: Abstand zwischen den Phasenkarten und der folgenden Karte (16 px wie bei allen Karten).
- Layout-Prüfung erkennt jetzt Karten ohne sichtbaren Abstand zur nächsten Karte.

## [1.23.1] – 2026-12-09

### Fachliche Korrekturen (Prüfdurchgang 2)
- Grundschutz++ PS1, Übung 3: Hilfsmittel mit den wesentlichen Inhalten aus Anhang 2 (Definition, vier Kriterien, Granularität, Quellen, Dokumentationsangaben).
- Grundschutz++: „hoch“ nach Kap. 2.6 beschrieben (beträchtliche Auswirkungen, Schadensszenarien als Hilfestellung).
- Grundschutz++: Praxistipp zur Freigabe des Restrisikos bei temporärer Nichterfüllung (Kap. 2.11); Bezugsfehler im Ziel von PS1 behoben; Sicherungsparameter des PDM-Servers an die Kern-Absicherung angeglichen.
- Standard-Absicherung: Eintrittshäufigkeit des Firewall-Risikos über die aktive Ausnutzung begründet.
- Kern-Absicherung: Schutzbedarf der Kronjuwelen „mindestens hoch, oft sehr hoch“.
- BCM: Begründung zum abzusichernden Zeitraum geschärft; BIA-Animation nennt den Wiederherstellungsplan als optional.
- Auditübung: Eintrag zum Verteilungseffekt nutzt C1 aus dem Fallbeispiel; ERP-Werte an das Fallbeispiel angeglichen.

## [1.23.0] – 2026-12-09

### Hinzugefügt
- Auditübung „Fehler finden“ (`#/<methode>/audit`, `data/audit.js`, `js/audit.js`): Auszüge aus einem absichtlich fehlerhaften Sicherheitskonzept des Fallbeispiels, je Auszug „in Ordnung“ oder „fehlerhaft“ mit Auflösung und Fundstelle.
  - BSI-Standard 200-2/200-3 (für Standard-, Basis- und Kern-Absicherung, 12 Auszüge): u. a. Leitlinie nicht von der Leitung verabschiedet, Maximumprinzip ohne Begründung unterlaufen, nicht modellierbares Objekt ohne Risikoanalyse, „entbehrlich“ ohne tragfähige Begründung, Status widerspricht Bemerkung, Risikoübernahme bei Basis-Anforderung, Restrisiko vom ISB statt von der Leitung übernommen.
  - BSI-Standard 300-1 (10 Auszüge): u. a. hoher Schutzbedarf ohne explizite Risikobetrachtung, übergeordnete Zielobjektkategorien fehlen, MUSS-Anforderung per Risikoakzeptanz übergangen, dauerhafte SOLLTE-Nichterfüllung ohne Risikobetrachtung, Risiko ohne Risikoeigentümer, Maßnahme ohne Mindestangaben.
  - BSI-Standard 200-4 (9 Auszüge): u. a. RTO über MTPD, BIA-Vorfilter im Standard-BCMS, Soll-Ist-Abweichung übersehen, Vertraulichkeitsrisiko in der BCM-Risikoanalyse, Reaktiv-BCMS nicht weiterentwickelt.
- Karte „Fehler finden“ auf der Seite jeder Vorgehensweise.
- Datenprüfung: gültige Lösungen, Fundstelle am Ende jeder Begründung, ausgewogenes Verhältnis von korrekten und fehlerhaften Auszügen. Layout-, Umbruch- und Barrierefreiheitstest prüfen die Auditseiten, auch mit eingeblendeter Lösung.

## [1.22.0] – 2026-12-09

### Hinzugefügt
- Gesamtpfad Basis → Kern → Standard (`#/pfad`, `data/pfad.js`, `js/pfad.js`) nach BSI-Standard 200-2, Kap. 3.3, 6.5, 7.1 und 7.9: drei Phasen mit Rolle, Ziel, Zeitbedarf, Fortschritt und Übergabe; Tabelle „Was wird übergeben?“ mit neun Arbeitsergebnissen (entsteht, übernommen, erweitert); Hinweis, wie die eigenständig aufgebaute Standard-Absicherung im Gesamtpfad als Ausbau zu lesen ist.
- Gemeinsame Mappe (`#/pfad/mappe`): Ergebnisse aller drei Vorgehensweisen in der Reihenfolge des Gesamtpfads, mit Deckblatt und Inhaltsverzeichnis, druckbar.
- Navigation, Startseite und die Lernpfade von Basis-, Kern- und Standard-Absicherung verweisen auf den Gesamtpfad; die Wegempfehlung verlinkt ihn bei den Empfehlungen „Basis → Kern → Standard“.
- Tests: Layout-, Umbruch- und Barrierefreiheitsprüfung decken die gemeinsame Mappe ab; der Gesamtpfad wird nicht als Vorgehensweise behandelt.
- Datenprüfung für den Gesamtpfad: Reihenfolge der Phasen, gültige Werte, jedes Ergebnis entsteht genau einmal und zuerst.

### Geändert
- `js/mappe.js`: Die Ergebnisse einer Vorgehensweise lassen sich unabhängig von der gerade geöffneten Vorgehensweise aufbauen (`GS.ui.mappeTeile`).

## [1.21.0] – 2026-12-09

### Hinzugefügt
- Lernziele je Station (`data/lernziele.js`): 1–3 prüfbare Lernziele („Du kannst …“) für alle 46 Stationen, aufklappbar im Stationskopf; Übungen und Quiz der Station prüfen sie.
- Zeitbedarf als Richtwert je Station und je Vorgehensweise (Lernpfad-Seite, Stationsliste). Er wird aus der Zahl der Übungen berechnet (Grundlagen und Ergebnis 10 Min., je Übung 12 Min., Quiz 5 Min.) und ist für umfangreiche Stationen (Strukturanalyse, Schutzbedarf, Risikoanalyse, BIA) fest angegeben.
- Wegempfehlung „Welcher Weg passt zu dir?“ auf der Startseite: drei Fragen (Ziel, Vorwissen, Lage), daraus ein Vorschlag für die Reihenfolge der Vorgehensweisen mit Begründung und Zeitbedarf; die Antworten bleiben im Browser gespeichert.
- Abschlusstest: Bei Stationen, deren Fragen nicht alle richtig beantwortet wurden, nennt die Auswertung die Lernziele dieser Station.
- Glossarbegriffe werden im Lernziele-Kasten nicht verlinkt (der Kasten ist anfangs zugeklappt).
- Datenprüfung: Lernziele für jede verfügbare Station, Form „Du kannst … .“, höchstens drei je Station; die Wegempfehlung hat für jede Antwortkombination eine Regel.

## [1.20.1] – 2026-12-09

### Geändert
- Übersicht: Quelle der Standard-Absicherung lautet jetzt „BSI-Standard 200-2, Kap. 3–5 und 8–10, Risikoanalyse nach BSI-Standard 200-3“, passend zu den Stationen (Rahmenschritte Kap. 3–5, 9, 10).

## [1.20.0] – 2026-12-09

### Hinzugefügt
- Kern-Absicherung mit Rahmenschritten nach BSI-Standard 200-2, zugeschnitten auf den Schritt von der Basis- zur Kern-Absicherung (`data/kern_rahmen.js`, `js/modules/kern_rahmen.js`). Neue Reihenfolge: 1 Initiierung, 2 Organisation, 3 Dokumentation, 4–11 Geltungsbereich bis Umsetzung, 12 Aufrechterhaltung.
  - Initiierung (Kap. 3, 7.1): Was aus der Basis-Absicherung wird übernommen, angepasst oder neu erstellt; Aussagen zur Entscheidung für die Kern-Absicherung (Kap. 3.3.2, 7.1, 7.2); Ergebnis Managemententscheidung mit Zielen und Ressourcen.
  - Organisation (Kap. 4, 7.8): Projektorganisation mit IS-Management-Team, Koordinierungsausschuss, Fachverantwortung für die Kronjuwelen und externer Unterstützung für die Risikoanalyse; Wer macht was im Kern-Projekt.
  - Dokumentation (Kap. 5): Welche Dokumente neu hinzukommen, übernommen werden oder erst in der Standard-Absicherung entstehen; Bericht an die Geschäftsführung nach der Risikoanalyse.
  - Aufrechterhaltung (Kap. 7.9, 10): Kennzahlen für die Kronjuwelen und Anlässe für eine Überprüfung außerhalb des Routinetermins; Messplan und Weg zur Standard-Absicherung.
  - Je Station Grundlagen, Ergebnis und Quiz; Datenprüfung für die neuen Übungen und die Stationsnummern, die Regel „Stationen nach Kap. 7.2–7.9“ gilt jetzt für die Stationen 4–11.

### Geändert
- Kern-Absicherung: Ausgangslage endet mit der Absicht der Geschäftsführung, die Entscheidung fällt in Station 1; die Prozessleiste zeigt keine vorgelagerten Schritte mehr, Quelle der Vorgehensweise „Kap. 3–5, 7 und 10“. Gespeicherter Lernstand und Adressen der bisherigen Stationen bleiben gültig.

## [1.19.0] – 2026-12-09

### Hinzugefügt
- Basis-Absicherung mit Rahmenschritten nach BSI-Standard 200-2, zugeschnitten auf den Einstieg (`data/basis_rahmen.js`, `js/modules/basis_rahmen.js`). Neue Reihenfolge: 1 Initiierung, 2 Organisation, 3 Dokumentation, 4–7 Geltungsbereich bis Realisierung, 8 Aufrechterhaltung, 9 Folgende Vorgehensweise.
  - Initiierung (Kap. 3): Übung „Was gehört in die Ersterfassung?“ (Kap. 3.2.4) und „Passt die Basis-Absicherung?“ mit den Kriterien aus Kap. 3.3.1 – die Kronjuwelen sprechen dagegen, die Geschäftsführung wählt die Basis bewusst als Einstieg und legt die Kern-Absicherung als nächsten Schritt fest; Ergebnis Managemententscheidung (Kap. 3.3.5).
  - Organisation (Kap. 4): Wie viel Organisation braucht der Einstieg (Kap. 4.1, 4.2, 4.4, 4.5, 4.8) und wer macht was in der Basis-Absicherung.
  - Dokumentation (Kap. 5): Welche Dokumente entstehen in der Basis-Absicherung, welche erst in Kern- oder Standard-Absicherung; Inhalte des Berichts an die Geschäftsführung (Kap. 5.2.1).
  - Aufrechterhaltung (Kap. 10): Kennzahlen und Prüfungen für die Basis-Absicherung mit Messplan.
  - Je Station Grundlagen, Ergebnis und Quiz; Datenprüfung für die neuen Übungen, die Stationsnummern und die Zahl der Defizite im Bericht.

### Geändert
- Basis-Absicherung: Ausgangslage beginnt jetzt mit der Initiierung; die Prozessleiste zeigt keine vorgelagerten Schritte mehr, Quelle der Vorgehensweise „Kap. 3–6 und 10“. Gespeicherter Lernstand und Adressen der bisherigen Stationen bleiben gültig.

## [1.18.1] – 2026-12-09

### Geändert
- Fachliche Prüfung aller Stationen gegen BSI 200-2, 200-3, 200-4, 300-1, Kompendium 2023 und Anwenderkatalog GS++; Korrekturen:
  - Basis, Station Check, Übung 2: „ja“ heißt vollständig umgesetzt, auch die SOLLTE-Sätze (BSI 200-2, Kap. 8.4). INF.1.A5 Handfeuerlöscher ist ohne Einweisung der Beschäftigten jetzt „teilweise“ und ein Defizit; es wird in Station Realisierung dem Paket M2 zugeordnet (jetzt fünf Defizite). Praxistipp entsprechend angepasst.
  - „Entbehrlich“ umfasst auch die gleichwertige Alternative (Standard, Praxistipp Soll-Ist-Vergleich; Kern, Begründung zu nicht benötigten Diensten).
  - Glossar: BIA, MTPD, RTO, RPO und Notbetrieb verweisen auf 200-4 Kap. 7 statt Kap. 6 (BIA-Vorfilter); Basis-Anforderung auf 200-2 Kap. 8.4; elementare Gefährdung auf 200-3 Kap. 3 und 4; Geschäftsfortführungsplan auf Kap. 11, Wiederanlaufplan auf Kap. 12.
  - Vergleich und GS++: Mindestkriterium 32 mit Anhang 3; Hinweis, dass der Anwenderkatalog derzeit einzelne SOLLTE-Anforderungen mit Niveau „erhöht“ enthält; KONF.11.8 bleibt optional und wird bei GP3 als Maßnahme aus der Risikobehandlung übernommen.

## [1.18.0] – 2026-12-08

### Hinzugefügt
- Vortragsmodus für Schulungen und Webinare (`js/vortrag.js`): Knopf „Vortrag“ in der Kopfzeile oder Adresse mit `?vortrag`.
  - Große Schrift, volle Breite ohne Seitenleiste und Prozessleiste, Animationen und ihre Schritttexte groß.
  - Blättern mit Pfeiltasten, Bild auf/ab oder Leertaste (auch mit Präsentations-Clickern): erst durch die Schritte der sichtbaren Animation, dann durch die Reiter, dann zur nächsten oder vorherigen Station.
  - Taste L blendet die Lösung der Übung ein und wieder aus; V oder Esc beendet den Modus.
  - Eigener, flüchtiger Stand: Antworten und eingeblendete Lösungen im Vortrag verändern den gespeicherten Lernstand nicht.
- Barrierefreiheitstest prüft den Vortragsmodus mit Animation und mit eingeblendeter Lösung.

## [1.17.1] – 2026-12-08

### Hinzugefügt
- Umbruchprüfung als fester Test (`tests/umbruch-check.mjs`, `npm run test:umbruch`): Alle Seiten und Reiter werden in 360 px und in 412 px mit 125 % Schrift geprüft; schlägt fehl, wenn zusammengehörige Angaben wie „BSI-Standard 200-4“, „Kap. 3“, „24 Std.“ oder „z. B.“ über zwei Zeilen laufen. Läuft in der CI im Job „Layout- und Barrierefreiheitstest“, die erforderlichen Prüfungen der Branch-Protection bleiben unverändert.

## [1.17.0] – 2026-12-08

### Hinzugefügt
- BCM, Station 1 (Grundlagen): BCMS-Stufen in zwei Dimensionen (Methodik vollständig oder vereinfacht, Umfang eingeschränkt oder alle Geschäftsprozesse) mit Vor- und Nachteilen; Animation „Die BCMS-Stufen und die Wege zum Standard-BCMS“ mit den Übergängen a, b und c; Übersicht, welche Prozessschritte in welcher Stufe gelten (nach Abbildung 11 von BSI-Standard 200-4).
- Alle BCM-Stationen: Angabe „Gilt für“ im Kopf, aufklappbar mit der Geltung je Teilschritt für Reaktiv-, Aufbau- und Standard-BCMS und dem, was das Reaktiv-BCMS stattdessen tut (z. B. keine BCM-Risikoanalyse und keine BC-Strategien, einfache Geschäftsfortführungsplanung, einfache Übungsarten, Weiterentwicklung in die nächste Stufe).
- BCM, Station 1, Übung 1: Hilfsmittel mit Stufen, Vor- und Nachteilen und der Gegenüberstellung der Stufen anhand der Auswahlkriterien (Kap. 2.6.1, Tabelle 3).
- Quizfragen zu den zwei Dimensionen (Station 1) und zur Geltung der BCM-Risikoanalyse (Station 6); Glossarbegriff „BCMS-Stufe“.
- Datenprüfung: jede BCM-Station hat eine gültige Stufenangabe; Stationen, die im Reaktiv-BCMS entfallen, nennen die Alternative.

### Geändert
- Übung 1, Fall I2 (kommunaler Versorger): ausdrücklich ohne gesetzliche oder regulatorische BCM-Vorgaben, damit die Lösung eindeutig ist.
- Übung 1, Fall I4: Brandtwerk durch ein eindeutiges Beispiel für das Standard-BCMS ersetzt (Klinikum mit gesetzlichen Vorgaben). Nach Tabelle 3 wären für Brandtwerk Aufbau- und Standard-BCMS vertretbar; die Entscheidung der Geschäftsführung für das Standard-BCMS steht mit Begründung und Alternative im Ergebnis von Station 1.

## [1.16.0] – 2026-12-08

### Hinzugefügt
- Grundschutz++, PS2 (Reiter Ergebnis): Animation „Wie der Schutzbedarf der Geschäftsprozesse auf die Assets wirkt“ – das Fallbeispiel als Hierarchie (Geschäftsprozesse oben, Räume unten) in sechs Schritten: Schutzbedarf nur je Geschäftsprozess, immer zu dokumentierende Abhängigkeiten, Zugehörigkeit zum Prozess nur bei hohem Schutzbedarf, Ressourcenpfad von GP3, Folgen für Anforderungsniveau und Risikobetrachtung sowie – als Auslegung gekennzeichnet – Assets, die sich mehrere Prozesse teilen (Serverraum R1, Firewall N1). Objekte, Abhängigkeiten, Ressourcenpfad und geteilte Assets werden aus den Falldaten berechnet.
- Glossar: Begriff „Ressourcenpfad“.

## [1.15.1] – 2026-12-08

### Behoben
- Mobile Ansicht: Zusammengehörige Angaben werden nicht mehr auseinandergerissen, z. B. „BSI-Standard 200-4“ (bisher Umbruch nach „200-“), „Kap. 3“, „Station 9“, „G 0.30“, „24 Std.“, „60 %“, „3 von 7“, „7.2–7.9“ und „z. B.“. Umgesetzt als Typografie-Durchgang (`js/typografie.js`), der solche Angaben ohne Änderung des Textes in nicht umbrechende Bereiche fasst – auch in Übungen, die sich beim Bearbeiten neu aufbauen.
- Kopfzeile: Der Untertitel bleibt einzeilig; auf schmalen Bildschirmen entfällt die Angabe des Standards, statt dass der Text abgeschnitten über zwei Zeilen läuft.
- Prozessleiste über den Stationen: Auf schmalen Bildschirmen einzeilig und seitlich verschiebbar, die aktuelle Station wird in die Mitte geholt. Bisher belegten die Stationsschilder bis zu neun Zeilen, lange Titel brachen innerhalb der Pfeilform um.
- Seitentitel sind auf schmalen Bildschirmen etwas kleiner, damit lange Komposita wie „Schutzbedarfsfeststellung“ nicht getrennt werden müssen.
- Die Versionsnummer liegt auf schmalen Bildschirmen nicht mehr über dem Inhalt, sondern steht in der Fußzeile.

## [1.15.0] – 2026-12-08

### Hinzugefügt
- Dokumentenmappe je Vorgehensweise (`#/<methode>/mappe`, verlinkt auf der Startseite der Vorgehensweise): alle Ergebnis-Reiter der Stationen als ein Dokument mit Deckblatt (Fallbeispiel, Grundlage, Stand, Version) und Inhaltsverzeichnis. Bedienelemente, Hilfsmittel und Animationen werden ausgeblendet; beim Drucken beginnt jede Station auf einer neuen Seite. Die Mappe enthält die Musterlösungen und ist als Lernbeispiel gekennzeichnet.

### Behoben
- Druckansicht: Der Fokusrahmen des Inhaltsbereichs wurde auf jeder gedruckten Seite als Linie mitgedruckt.

## [1.14.0] – 2026-12-08

### Hinzugefügt
- Abschlusstest je Vorgehensweise (`#/<methode>/abschlusstest`): zwölf gemischte Fragen aus den Quizzen aller Stationen; Auswertung mit Ergebnis je Station und Link zu den Grundlagen der Stationen mit Fehlern. „Andere Fragen“ und „Neuen Test zusammenstellen“ mischen neu; die Auswahl bleibt im Lernstand gespeichert.
- Wiederholungsmodus (`#/<methode>/wiederholen`): sammelt alle in Stationsquizzen und im Abschlusstest falsch beantworteten Fragen; eine richtig beantwortete Frage verlässt die Liste.
- Startseite jeder Vorgehensweise: Karte „Lernkontrolle“ mit Abschlusstest und Anzahl der Fragen zum Wiederholen.
- Layout- und Barrierefreiheitstest prüfen Abschlusstest (offen und ausgewertet) und Wiederholungsmodus aller Vorgehensweisen.

## [1.13.0] – 2026-12-08

### Hinzugefügt
- Glossar (`#/glossar`, im Menü unter „Vergleich der Vorgehensweisen“): 47 Fachbegriffe aus IT-Grundschutz, Grundschutz++ und BCM mit kurzer Erklärung und Quellenangabe, alphabetisch gruppiert und durchsuchbar.
- Fachbegriffe in Grundlagen, Ergebnissen und Übersichtsseiten sind beim ersten Vorkommen je Seite anklickbar und zeigen die Erklärung direkt am Begriff (Schließen mit Escape oder Klick daneben, Link zum Glossar). Übungen, Überschriften, Bedienelemente und Grafiken bleiben unverändert.
- Datenprüfung: eindeutige Kennungen und Schreibweisen im Glossar. Barrierefreiheitstest: geöffnete Erklärung und Schließen per Tastatur.

## [1.12.0] – 2026-12-08

### Hinzugefügt
- Standard-Absicherung, Station 4 (Reiter Ergebnis): Animation „Vom Rohinventar zu Gruppen“ – die Geräte aus dem Rohinventar wandern nach den Kriterien für die Gruppenbildung in die Gruppen C1–C3; die Datenprüfung gleicht die Gerätezahlen des Rohinventars mit den Gruppen der Strukturanalyse ab.
- Grundschutz++, PS2 (Reiter Ergebnis): Animation „Wie Anforderungen über die Zielobjektkategorien zu den Assets kommen“ – Zuordnung der Assets, Vererbung von KONF.2.3 von IT-Systemen auf Hostsysteme, GEB.6.2.1 nur für Hostsysteme, ARCH.3.4 ohne zugeordnetes Asset nicht im Paket.
- Vergleichsseite: Animation „Basis-, Kern- und Standard-Absicherung – Breite gegen Tiefe“ (schematisch) mit den beiden Wegen zur Standard-Absicherung.

## [1.11.0] – 2026-12-08

### Hinzugefügt
- Standard-Absicherung, Station 8 (Reiter Risikoregister): Animation „Risiken vor und nach der Behandlung“ – die vier Risiken des Fallbeispiels erscheinen in der Risikomatrix nach BSI-Standard 200-3 und wandern, vom höchsten Risiko an, nach der Behandlung in ihr neues Feld; je Schritt Behandlungsoption, Maßnahme und Restrisiko aus dem Risikoregister.
- Kern-Absicherung, Station 1 (Reiter Ergebnis): Animation „Die Kronjuwelen abschotten“ – Kronjuwelen im ERP mit Zugriff aller 53 Clients, neues Segment hinter der Firewall, Umzug ins PDM-System, nur noch sechs Konstruktionsarbeitsplätze, eine einzige Schnittstelle K3. Zahlen aus den Falldaten.

## [1.10.0] – 2026-12-08

### Hinzugefügt
- BCM, Station 4 (Business-Impact-Analyse): Animation „Von der BIA zu MTPD, RTO und Notbetrieb“ in zehn Schritten am Prozess GP4 Fertigung und Versand – Schadensverlauf je Zeithorizont, Untragbarkeitsniveau, MTPD, lineare Zeitachse mit BAO-Reaktionszeit, RTO = MTPD − Reaktionszeit, Notbetriebsniveau, Rückkehr zum Normalbetrieb und Ausblick auf die Lücke zwischen RTA und RTO im Soll-Ist-Vergleich. Alle Werte stammen aus den Falldaten (BIA, BAO, Soll-Ist-Vergleich); die Leistungskurve ist als schematisch gekennzeichnet.

## [1.9.0] – 2026-12-08

### Hinzugefügt
- Schrittweise Animationen als wiederverwendbarer Baustein (`js/animation.js`, Definitionen in `data/animationen.js`): SVG mit CSS-Übergängen, ohne Bibliothek. Bedienung über „Von vorn“, „Zurück“, „Weiter“ und „Abspielen/Anhalten“; der Text des aktuellen Schritts wird für Screenreader angesagt (`aria-live`), alle Schritte stehen zusätzlich als Liste bereit. Bei „Bewegung reduzieren“ entfallen die Übergänge. Auf schmalen Bildschirmen lässt sich die Grafik seitlich verschieben.
- Erste Animation in Station 5 der Standard-Absicherung: Vererbung des Schutzbedarfs am Fallbeispiel in zehn Schritten – vom Geschäftsprozess über Anwendungen, IT-Systeme und Host bis zu den Räumen, mit Maximumprinzip, Kumulations- und Verteilungseffekt. Die Werte stammen aus den Lösungen der Übungen.
- Datenprüfung: Jede Animation wird aus den Daten aufgebaut; alle Schritte müssen auf vorhandene Elemente verweisen, und eingebundene Animationen müssen existieren.
- Barrierefreiheitstest: Animationen werden per Tastatur bis zum letzten Schritt durchlaufen und dort erneut geprüft.

## [1.8.0] – 2026-12-08

### Geändert
- Kern-Absicherung in acht Stationen analog zur Standard-Absicherung, je Station ein Abschnitt aus BSI-Standard 200-2, Kap. 7.2–7.9: Geltungsbereich, Kronjuwelen, Strukturanalyse, Schutzbedarfsfeststellung, Modellierung, IT-Grundschutz-Check, Risikoanalyse sowie Umsetzung und weitere Schritte. Bisher waren Strukturanalyse und Schutzbedarf, Modellierung und Check sowie Risikoanalyse und Umsetzung jeweils zusammengefasst.
- Jede Station hat eigene Grundlagen, Übungen mit Hilfsmitteln, ein Ergebnis und ein Quiz.
- Lernfortschritt: Die Teilziele „Schutzbedarf“ (bisher Station 3) werden der neuen Station 4 zugeordnet und müssen einmal neu abgeschlossen werden; die Antworten bleiben erhalten.

### Hinzugefügt
- Station 5 „Modellierung“: Übung „Bausteine zuordnen“ mit 13 Bausteinen, darunter fünf, die im Kern-Verbund nicht modelliert werden.
- Station 8 „Umsetzung und weitere Schritte“: Übung zur Umsetzungsreihenfolge nach Kap. 9 (Basis, Standard, zusätzliche Maßnahmen) und Übung zu Aufrechterhaltung, Ausweitung und Zertifizierung; Ergebnis als Umsetzungsplan in drei Wellen.
- Datenprüfung: acht Kern-Stationen mit Quelle Kap. 7.2–7.9, Modellierungsübung passend zur Modellierung, Wellenfolge nach Kap. 9.

## [1.7.0] – 2026-12-08

### Geändert
- Menü links als Akkordeon: Je Vorgehensweise eine Kopfzeile mit Titel, Standard und Gesamtfortschritt; nur die aktive Vorgehensweise ist aufgeklappt, weitere lassen sich per Pfeil aufklappen (Zustand wird im Browser gemerkt). Statt 39 Stationen sind auf einer Stationsseite höchstens die zehn der aktiven Vorgehensweise sichtbar.
- Mobiles Menü: Menüknopf mit `aria-expanded`, abgedunkelter Hintergrund zum Schließen, Schließen mit Escape, Fokus springt beim Öffnen ins Menü; die aktive Seite ist mit `aria-current` gekennzeichnet.

## [1.6.2] – 2026-12-08

### Behoben
- Risikomatrix (BSI-Standard 200-3): gleich breite Spalten in allen Ansichten; die Achsenbeschriftung verzerrte bisher die Spaltenbreiten. In den Grundlagen steht die Matrix in einer eigenen Karte, im Risikoregister passen sich die beiden Matrizen der Breite an.
- Übung „Risikoeinstufung“: Die Kategorien der Eintrittshäufigkeit und der Schadenshöhe (mit den Euro-Grenzen des Fallbeispiels) stehen jetzt direkt in der Übung.
- Abhängigkeitsmatrix der Strukturanalyse: gleich breite Spalten.

### Hinzugefügt
- Alle Übungen zeigen die zur Lösung nötigen Hilfsmittel als aufklappbaren, standardmäßig geöffneten Block: Kategorien, Definitionen, Kriterien und Regeln aus den Standards bzw. Festlegungen des Fallbeispiels (u. a. Vertraulichkeitsstufen, Umsetzungsstatus, Gruppenbildung, Maximum-/Kumulations-/Verteilungseffekt mit Schutzbedarfskategorien, Optionen der Risikobehandlung, R1–R3, Kronjuwelen, Auslöser der Risikobetrachtung, Hierarchie der Zielobjektkategorien, Pflichtaspekte von Managementbewertung, Leitlinie BCMS und Geschäftsfortführungsplan, BIA-Regeln, Übungsarten).
- BCM-Risikoanalyse: Bei jeder Gefährdung werden die hauptsächlich betroffenen Grundwerte angezeigt.

## [1.6.1] – 2026-12-08

### Geändert
- Der Workflow „Prüfungen“ (Datenprüfung, Layout- und Barrierefreiheitstest) läuft nur noch für Pull Requests und manuell, nicht mehr bei Pushes auf main oder Feature-Branches; doppelte Läufe je PR entfallen.
- Der Job zur Datenprüfung heißt jetzt „Datenprüfung“; beide Jobs sind die erforderlichen Prüfungen für den geschützten Branch main.

## [1.6.0] – 2026-12-08

Damit ist das Business Continuity Management nach BSI-Standard 200-4 mit allen zehn Stationen verfügbar.

### Hinzugefügt
- BCM Station 9 „Üben und Testen“ (BSI-Standard 200-4, Kap. 13): Übung zur Wahl der Übungsart (Planbesprechung, Stabsübung, Stabsrahmenübung, Alarmierungsübung, Funktionstest); Jahresübungsplan; Quiz.
- BCM Station 10 „Leistungsüberprüfung und Verbesserung“ (Kap. 14, 15): Kennzahl Abdeckungsgrad vor und nach den BC-Strategien, Übung zu den Inhalten des Berichts zur Managementbewertung, Übung Korrekturbedarf oder Verbesserungsmöglichkeit; BCM-Maßnahmenplan mit Rückkopplung in den nächsten Zyklus; Quiz.
- Vergleichsseite: neuer Abschnitt „ISMS und Business Continuity Management“ mit sechs Aspekten, Quellen und Bezug zum Fallbeispiel; Link auch von der BCM-Startseite; Navigationseintrag heißt jetzt „Vergleich der Vorgehensweisen“.
- Datenprüfung für Stationen 9 und 10 und für den Vergleich ISMS ↔ BCM.

## [1.5.0] – 2026-12-08

### Hinzugefügt
- BCM Station 7 „BC-Strategien und -Lösungen“ (BSI-Standard 200-4, Kap. 10): Bewertung von sieben Strategievorschlägen für die Lücken aus dem Soll-Ist-Vergleich (RTA/RPA, Notbetriebsniveau, gemeinsames Restrisiko), Zuordnung von Vorsorgemaßnahmen, BC-Lösungen und Notfallmaßnahmen; Ergebnis mit Auswahl der Geschäftsführung und Lücken nach Umsetzung; Quiz.
- BCM Station 8 „Geschäftsfortführungs- und Wiederanlaufpläne“ (Kap. 11, 12): Zuordnung von Maßnahmen zu GFP, WAP oder Wiederherstellung, Prüfung der Inhalte eines GFP; Planlandkarte mit Freigaben; Quiz.
- Datenprüfung: Bewertung der Strategien aus RTA/RPA, Kapazität und gemeinsamem Restrisiko abgeleitet; jede Lücke hat eine geeignete Strategie; jeder zeitkritische Prozess hat einen GFP.

## [1.4.0] – 2026-12-08

### Hinzugefügt
- BCM Station 5 „Soll-Ist-Vergleich“ (BSI-Standard 200-4, Kap. 8): Übung zum Vergleich von RTO mit RTA und RPO mit dem Sicherungszyklus für die zeitkritischen Ressourcen von Brandtwerk, einschließlich unbekannter RTA beim Dienstleister; Ergebnis mit Abweichungstabelle und Kenntnisnahme durch die Leitung; Quiz.
- BCM Station 6 „BCM-Risikoanalyse“ (Kap. 9): Übung zur Auswahl der verfügbarkeitsrelevanten elementaren Gefährdungen, Übung zur Risikobehandlung (mit eingeschränkter Eignung des Transfers im BCM); Risikoübersicht; Quiz.
- Datenprüfung: Soll-Werte stimmen mit der BIA überein, Abweichung genau dann, wenn Ist > Soll, alle zeitkritischen Ressourcen verglichen; Relevanz der Gefährdungen aus den betroffenen Grundwerten abgeleitet.

## [1.3.0] – 2026-12-08

### Hinzugefügt
- BCM Station 4 „Business-Impact-Analyse“ (BSI-Standard 200-4, Kap. 6 und 7): BIA-Parameter von Brandtwerk (sechs Zeithorizonte bis 30 Tage, fünf Schadensszenarien, vier Schadenskategorien, Untragbarkeitsniveau „hoch“); Übung zur Zeitkritikalität und MTPD von GP1–GP4, Rechenübung zur RTO (MTPD minus BAO-Reaktionszeit) einschließlich Prozessabhängigkeit, Übung zur RTO der Ressourcen nach dem Minimalprinzip; Ergebnis mit BIA-Gesamtübersicht (MTPD, RTO, Notbetriebsniveau, Ressourcen mit RTO und RPO, Single Points of Failure); Quiz.
- Datenprüfung rechnet die BIA nach: MTPD aus dem Schadensprofil, RTO aus MTPD und BAO-Reaktionszeit, Ressourcen-RTO nach dem Minimalprinzip, längster Zeithorizont gleich abzusicherndem Zeitraum.

## [1.2.0] – 2026-12-08

### Hinzugefügt
- BCM Station 3 „Aufbau und Befähigung der BAO“ (BSI-Standard 200-4, Kap. 5): Übung zum Stabsaufbau (Kernteam, situative Erweiterung, Stabsassistenz, Bewältigungsteams), Übung zur Behandlung von Ereignismeldungen durch die zentrale Entscheidungsinstanz (Störung, Alarmierung der BAO, Sofortmaßnahmen), Ergebnis mit Alarmierungs- und Eskalationsschema, Stabsbesetzung und BAO-Reaktionszeit (6 Stunden einschließlich Puffer); Quiz.
- Datenprüfung für Station 3 (Kernteam mit Stabsleitung, Stabsassistenz mit Protokollierung, Reaktionszeit mit Puffer).

## [1.1.0] – 2026-12-08

### Hinzugefügt
- Neue Vorgehensweise „Business Continuity Management“ nach BSI-Standard 200-4 mit zehn Stationen; das Fallbeispiel wird um GP4 Fertigung und Versand ergänzt, Brandtwerk baut ein Standard-BCMS auf.
- Station 1 „Initiierung durch die Leitung“ (Kap. 2.6, 3): Übung zur BCMS-Stufe (Reaktiv, Aufbau, Standard), Prüfung der Entscheidungsvorlage (Ziel, abzusichernder Zeitraum, Geltungsbereich, Verantwortung, BC-Beauftragte), Ergebnis und Quiz.
- Station 2 „Konzeption und Planung“ (Kap. 4): Übungen zu Störung, Notfall und Krise, zu den Rollen der BC-Aufbauorganisation und zu den Inhalten der Leitlinie BCMS; Ergebnis mit Gliederung der Leitlinie; Quiz.
- Stationen 3–10 als geplant mit Meilensteinen v1.2 bis v1.6.
- Datenprüfung für das BCM (Stationen, Lösungen, Fallbeispiel-Festlegungen).

## [1.0.0] – 2026-12-08

Erste stabile Version. Der Lernpfad umfasst Basis-, Kern- und Standard-Absicherung nach BSI-Standard 200-2 (mit Risikoanalyse nach 200-3), das Vorgehen nach BSI-Standard 300-1 (Grundschutz++) mit PS1–PS5 und den Vergleich beider Standards – alles an einem durchgehenden Fallbeispiel.

### Hinzugefügt
- Barrierefreiheitstest mit axe-core über alle Ansichten (WCAG 2.0–2.2 A/AA und Best Practices, jeweils auch mit angezeigter Lösung) einschließlich Tastaturbedienung der Reiter; läuft in der CI.
- Reiter nach ARIA-Muster: `tabpanel` mit Bezug zum Reiter, Pfeiltasten, Pos1 und Ende, Roving-Tabindex.
- Druck-Stylesheet und Knopf „Ergebnis drucken oder als PDF speichern“ auf allen Ergebnisseiten und im Vergleich.
- Import eines exportierten Lernstands (JSON) mit Rückfrage und Prüfung der Datei.
- Unsichtbare Hauptüberschrift, beschriftete Seitenleiste, sichtbarer Fokusrahmen, Unterstützung von `prefers-reduced-motion`.

### Geändert
- Kontraste angehoben (Warnfarbe, Prozessleiste, leere Zellen, Risikomatrix).
- Auswahlgruppen der Übungen tragen die Kennung und den Titel des Eintrags als Namen.
- Scrollbare Tabellen sind per Tastatur erreichbar und benannt.
- Versionsanzeige steht im Fußbereich; ihr zugänglicher Name beginnt mit dem sichtbaren Text.
- Abhängigkeitsgraph als Gruppe statt Bild ausgezeichnet, weil er bedienbare Knoten enthält.

### Behoben
- Reiter in Basis-, Kern-Absicherung und Grundschutz++ führten auf eine ungültige Route, weil statt der Stations-ID der Modulname verwendet wurde (betraf Klick, Tastatur und „Weiter“-Knöpfe).

## [0.14.0] – 2026-12-08

### Hinzugefügt
- Vergleichsseite BSI-Standard 200-2 ↔ 300-1 (`#/vergleich`) mit zehn Aspekten von Ablauf bis Verbesserung, jeweils mit Quellenangabe und Bezug zum Fallbeispiel; verlinkt in Navigation, Übersicht und auf den Seiten der Standard-Absicherung und von Grundschutz++.
- Übung „Welche Vorgehensweise?“ mit neun Aussagen und eigenem Lernstand.
- Datenprüfung für den Vergleich (Pflichtfelder, Quellen, Schutzbedarfskategorien).

## [0.13.0] – 2026-12-08

### Hinzugefügt
- Grundschutz++ PS4 „Überwachung“ (BSI-Standard 300-1, Kap. 5): Übung zur Zuordnung von Leistungsbewertung, internem Audit, Managementbewertung, Monitoring und Validierung; Übung zu den Pflichtaspekten des Managementberichts (Kap. 5.3); Ergebnis mit Berichtsgliederung und den drei Monitoring-Verfahren; Quiz.
- Grundschutz++ PS5 „Kontinuierliche Verbesserung“ (Kap. 6): Ursachenanalyse zur Abweichung bei M-03, Zuordnung der Verbesserungsschritte (6.1–6.4), Korrektur- und Verbesserungsplan mit Rückkopplung in Risikobetrachtung und nächsten PDCA-Zyklus; Quiz.
- Damit sind alle fünf Prozessschritte nach BSI-Standard 300-1 verfügbar.
- Datenprüfung für PS4 und PS5 (Aspekte aus Kap. 5.3, Bezüge, Korrektur an der zugrunde liegenden Ursache, Rollentrennung).

## [0.12.0] – 2026-12-08

### Hinzugefügt
- Grundschutz++ PS3 „Realisierung“, Teil 2 (BSI-Standard 300-1, Kap. 4.2–4.5): Übung zur Risikobehandlungsoption (MK 23) für fünf Risiken der Konstruktionsumgebung und Übung zur Prüfung des Umsetzungsplans (Datum, Rollenkonflikt, Verknüpfung).
- Ergebnis-Tab um Risikoregister mit den Mindestangaben nach MK 15, korrigierten Umsetzungsplan und Freigaben (MK 30, MK 31, Kap. 4.4) erweitert; zwei neue Quizfragen.
- Datenprüfung: Mindestangaben im Risikoregister, Akzeptanz nur innerhalb der Akzeptanzkriterien, Maßnahmen für zu behandelnde Risiken, Plausibilität der Planbefunde.

## [0.11.0] – 2026-12-08

### Hinzugefügt
- Grundschutz++ PS3 „Realisierung“, Teil 1 (BSI-Standard 300-1, Kap. 4.1): Übung zum Umsetzungsstatus (erfüllt / nicht erfüllt / nicht anwendbar) und zur Bewertung fehlender Umsetzungen nach MUSS, SOLLTE (temporär/dauerhaft) und KANN, Ergebnistabelle mit Folgen und Quiz.
- Datenprüfung: Konsistenz von Modalverb und Folge, nur nicht erfüllte Anforderungen werden bewertet.

## [0.10.0] – 2026-12-07

Grundschutz++ PS2 Anforderungsanalyse (BSI-Standard 300-1, Kap. 3).

- Fallbeispiel: erster Informationsverbund ist die Konstruktionsumgebung für GP3 Konstruktion und Kalkulation (hoher Schutzbedarf)
- Vier Übungen: Abhängigkeiten bei normalem und hohem Schutzbedarf, Zielobjektkategorien für zehn Assets, Vererbung der Kategorien am Serverraum, Weg von zehn Katalog-Anforderungen ins Anforderungspaket (Methodik, ohne Kategorie, über Kategorie, optional KANN, nicht im Paket)
- Ergebnis: Assets mit Kategorie und geerbten Elternknoten, festgelegte Parameter (Gestaltungsentscheidungen), Zusammensetzung des Anforderungspakets
- Grundlagen mit Ausschnitt der Kategorienhierarchie; Anforderungen wörtlich aus dem Anwenderkatalog Grundschutz++ (Stand-der-Technik-Bibliothek, Stand 19.11.2026)
- Datenprüfung: Hierarchie konsistent, Vererbungslösung aus der Hierarchie abgeleitet, Paket-Zuordnung passt zu Modalverb und zugeordneten Kategorien

## [0.9.0] – 2026-12-07

Grundschutz++ nach BSI-Standard 300-1 (Version 1.0) als vierte Vorgehensweise – zunächst mit Prozessschritt PS1.

- Vorgehensweise „Grundschutz++“ verfügbar; Prozessschritte PS1–PS5 angelegt, PS2–PS5 als geplant mit Zielversion
- PS1 Erhebung und Planung (Kap. 2) am Fallbeispiel: Ein Großkunde verlangt vertraglich ein ISMS
- Fünf Übungen: externe und interne Kontextfaktoren, verbindliche Verpflichtungen vs. Erwartungen interessierter Parteien, Geschäftsprozesse nach der vereinfachten Analyse (Anhang 2), Schutzbedarf mit den zwei Kategorien normal und hoch, Auslöser einer expliziten Risikobetrachtung (Mindestkriterien 32–34, MUSS-Anforderungen)
- Ergebnis: Anwendungsbereich, Geschäftsprozesse mit Schutzbedarf (GP1 und GP2 normal, GP3 Konstruktion und Kalkulation hoch), messbare Ziele, Organisation und Risikorahmen, Freigaben der Geschäftsführung
- Datenprüfung: Lösungswerte von PS1, Inhalte und Quiz für alle verfügbaren Stationen aller Vorgehensweisen, Meilenstein für geplante Stationen

## [0.8.0] – 2026-12-07

Rahmenschritte der Standard-Absicherung nach BSI-Standard 200-2: Der Lernpfad umfasst jetzt alle Schritte von 1 bis 10.

- Neue Stationen: 1 Initiierung (Kap. 3), 2 Organisation (Kap. 4), 3 Dokumentation (Kap. 5), 9 Umsetzung (Kap. 9), 10 Aufrechterhaltung (Kap. 10); die bisher nur angezeigten äußeren Prozessschritte entfallen
- Acht Übungen: Inhalte der Leitlinie, Aufgaben von Leitung und Verantwortlichem, ISB-Besetzung (Unabhängigkeit, Personalunion, Interessenkonflikte), Rollen, Vertraulichkeitsstufen, Managementbericht, Umsetzungswellen Basis – Standard – zusätzliche Maßnahmen, Kennzahlen und Prüfmethoden
- Ergebnisse am Fallbeispiel: Kurzfassung der Leitlinie, Sicherheitsorganisation, Klassifikationsschema, Realisierungsplan mit Defiziten aus Station 7 und Maßnahmen aus Station 8, Messplan für die Managementbewertung
- Datenprüfung: Lösungswerte der Rahmenschritte, Inhalte und Quiz je verfügbarer Station; Kompendium-Abgleich prüft die Umsetzungswelle gegen den Anforderungstyp

## [0.7.0] – 2026-12-07

Kern-Absicherung nach BSI-Standard 200-2, Kap. 7 – mit demselben Fallbeispiel und Anschluss an die Entscheidung aus der Basis-Absicherung.

- Fünf Stationen: Geltungsbereich (7.2), Kronjuwelen (7.3), Strukturanalyse und Schutzbedarf (7.4/7.5), Modellierung und Check (7.6/7.7), Risikoanalyse und Umsetzung (7.8/7.9)
- Fallbeispiel: Konstruktions- und Kalkulationsdaten werden in eine abgeschottete Konstruktionsumgebung verlagert (PDM-System, eigener Server und Netzsegment, sechs Arbeitsplätze, Bandsicherung)
- Sieben Übungen: Bereich abgrenzen, Kronjuwelen von wichtigen Informationen und von Objekten unterscheiden, Objekte des Kern-Verbunds, Schutzbedarf je Grundwert, Check- vs. Risikoanalyse-Anforderungen, Soll-Ist-Vergleich mit Basis- und Standard-Anforderungen (einschließlich unzulässigem „entbehrlich“ bei übernommenem Risiko), Maßnahmen aus Check oder Risikoanalyse
- Datenprüfung und Kompendium-Abgleich decken die Kern-Daten ab

## [0.6.0] – 2026-12-07

Basis-Absicherung nach BSI-Standard 200-2, Kap. 6 – mit demselben Fallbeispiel.

- Fünf Stationen: Geltungsbereich (6.1), Auswahl und Priorisierung (6.2), IT-Grundschutz-Check nur mit Basis-Anforderungen (6.3), Realisierung (6.4), Folgende Vorgehensweise (6.5 mit Kriterien aus 3.3)
- Acht Übungen, u. a. Vorschläge für den Geltungsbereich bewerten, R1–R3 einschätzen, Basis- von Standard-Anforderungen unterscheiden, Soll-Ist-Vergleich mit neun Basis-Anforderungen, Defizite zu Maßnahmenpaketen konsolidieren, Kern- oder Standard-Absicherung als nächster Schritt
- Bausteine tragen die Umsetzungsreihenfolge R1–R3 aus der Modellierungstabelle des Kompendiums; neun weitere Bausteine im Auszug (CON.1, CON.6, CON.9, OPS.1.1.2, OPS.1.1.5, OPS.1.2.5, APP.7, NET.3.1, INF.12)
- Wiederverwendbare Übung „Einordnen“ (`GS.ui.einordnen`) und Grundlagen-Tab (`GS.ui.grundlagen`) für weitere Vorgehensweisen
- Datenprüfung und Kompendium-Abgleich decken die Basis-Daten und die R-Kennzeichnung ab

## [0.5.0] – 2026-12-07

Architektur für mehrere Vorgehensweisen; keine neuen Lerninhalte.

- Vorgehensweisen in `data/methoden.js`: Standard-Absicherung (verfügbar), Basis-Absicherung, Kern-Absicherung und Grundschutz++ nach BSI 300-1 (in Vorbereitung)
- Neue Übersichtsseite mit Methodenauswahl und Fortschritt je Vorgehensweise; eigene Startseite je Vorgehensweise mit Lernpfad
- Routing `#/<methode>/station/<id>/<tab>`; alte Links `#/station/…` werden umgeleitet
- Lernstand getrennt je Vorgehensweise (Schema 2), vorhandener Lernstand wird der Standard-Absicherung zugeordnet; Zurücksetzen je Vorgehensweise oder gesamt
- Navigation gruppiert nach Vorgehensweise, Seitentitel und Kopfzeile nennen Vorgehensweise und Station
- Datenprüfung prüft die Methodendefinitionen
- CI: Layout-Test läuft auf `ubuntu-24.04`, weil Playwright 1.55 das neue `ubuntu-latest` (26.04) nicht unterstützt

## [0.4.1] – 2026-12-07

Fachliche Korrekturen nach Abgleich mit dem IT-Grundschutz-Kompendium Edition 2023 und BSI-Standard 200-3.

- Station 7: Check-Punkte tragen die echten Anforderungskennungen, Titel und Typen des Kompendiums statt K01–K11; je Punkt wird der geprüfte Kern der Anforderung angezeigt. CON.3.A15 (Testen der Datensicherungen) ist eine Basis-, keine Standard-Anforderung. Gespeicherte Antworten werden übernommen.
- Station 7: Beispiel „entbehrlich“ ist jetzt CON.3.A9 (Online-Datensicherung); für Live-Migration gibt es in Edition 2023 keine eigene Anforderung.
- Station 6: INF.9 Mobiler Arbeitsplatz wird laut Kompendium auf Räume angewendet. Neuer Raum R4 „Mobile Arbeitsplätze Außendienst“, an dem die Notebooks C3 genutzt werden; INF.9 dort statt bei C3.
- Station 6: APP.6 Allgemeine Software zusätzlich bei A2 und A4 (gilt grundsätzlich für jede Software); Hinweis, dass die Übung ein Ausschnitt der Modellierung ist.
- Station 5: R4 erbt den Schutzbedarf von C3 (Räume berücksichtigen auch dort genutzte Systeme).
- Station 8: RS3 – Entscheidung über den Risikotransfer und Akzeptanz des Restrisikos durch die Geschäftsführung ergänzt.
- Werkzeug `tools/check-kompendium.js` gleicht Bausteine und Anforderungen mit einem Kompendium-Volltext ab; Datenprüfung prüft Kennung, Typ und Eindeutigkeit der Check-Punkte.

## [0.4.0] – 2026-12-07

- Versionierung: Versionsnummer unten rechts in der App (`js/version.js`), Abgleich mit `package.json` und Changelog in der Datenprüfung, Tag und Release automatisch nach dem Merge auf `main` (`release.yml`)
- Test: Layout-Regressionstest mit Playwright (`npm run test:layout`) für alle Stationen und Tabs in drei Breiten (390/1040/1440 px), prüft Konsolenfehler, zusammengefallene Tabellen und waagerechten Überlauf; läuft als eigener CI-Job
- Fix: waagerechter Überlauf auf Startseite, Strukturanalyse-Ergebnis und Risikoanalyse bei schmalen Fenstern (Grid-Spalten mit `minmax(0, 1fr)`, Tabellen im Scroll-Container); Schutzbedarfs-Tabellen in Station 5 auf Smartphones mit festem Spaltenlayout, Auswahlfeld bleibt sichtbar
- Fix: Darstellung der Schutzbedarfs-Tabellen in Station 5 (Namenskonflikt der CSS-Klasse `gw` mit den Grundwert-Abzeichen aus Station 8)
- Workflows: eigener Checkout-Schritt mit Unterstützung für SHA-256-Repositories (ersetzt actions/checkout)
- Bereitstellung über GitHub Pages per GitHub Actions (`pages.yml`), Link in der README

## [0.3.0] – M3 und M4 (unveröffentlicht)

- Projektname „Grundschutz-Lernpfad“, Roadmap inkl. BSI 300-1, Lizenzen (Code MIT, Inhalte CC BY 4.0)

- Station 6 Modellierung: Schichtenmodell, Übung Bausteinzuordnung für 16 Zielobjekte, Modellierungstabelle, Quiz
- Station 7 IT-Grundschutz-Check: Umsetzungsstatus, Soll-Ist-Vergleich mit Interviewaussagen, Ergebnis mit Umsetzungsgrad und Defizitliste, Quiz
- Station 8 Risikoanalyse: Katalog G 0.1–G 0.47 mit Filter, Risikomatrix nach 200-3, Übungen Gefährdungsübersicht, Risikoeinstufung und Behandlungsoptionen, Risikoregister mit Vorher-Nachher-Matrix, Quiz
- Gemeinsamer Stationsrahmen `GS.ui.station`; Datenprüfung um Modellierung, Check und Risiko erweitert

## [0.2.0] – M2 (unveröffentlicht)

- Station 5 Schutzbedarfsfeststellung: Grundlagen, Schutzbedarfskategorien des Fallbeispiels, Übung Prozesse und Anwendungen, Übung IT-Systeme (Maximumprinzip, Kumulations- und Verteilungseffekt), Übung Räume und kritische Kommunikationsverbindungen, Ergebnis mit Vormerkung für die Risikoanalyse, Quiz
- Fallbeispiel: Lohnbuchhaltung (A3) nutzt zusätzlich die Firewall (N1) für die Lohndatenübermittlung
- Datenprüfung erweitert: Musterlösungen werden gegen Maximumprinzip und Effekte geprüft

## [0.1.0] – M1 (unveröffentlicht)

- App-Shell mit Navigation, Prozessleiste und Hash-Routing
- Startseite mit Steckbrief des Fallbeispiels und Lernpfad
- Station 4 Strukturanalyse: Grundlagen, Übung Gruppenbildung, Übung Abhängigkeiten mit Graph, Ergebnis, Quiz
- Lernstand im localStorage, Export als JSON
- Konsistenzprüfung der Daten (`tools/check-data.js`) inkl. GitHub-Actions-Workflow
