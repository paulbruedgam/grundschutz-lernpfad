# Changelog

Versionierung nach [Semantic Versioning](https://semver.org/lang/de/). Ab 0.4.0 erhält jede Version ein Tag `v<Version>` und ein GitHub-Release; die Versionen 0.1.0 bis 0.3.0 wurden nicht getaggt.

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
