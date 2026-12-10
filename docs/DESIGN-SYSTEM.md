# Design System „Resiliente Klarheit“

Gestaltungsgrundlage des Grundschutz-Lernpfads ab Version 1.25.0. Das System verbindet sachliche Struktur für den IT-Grundschutz, ruhige Kontinuität für das Business Continuity Management und klare Impulse für das Lernen: helle Flächen mit kontrolliertem Kontrast, Stahlblau und Petrol als tragende Systemfarben, Terrakotta als gezielter Akzent für die Hauptaktion und hervorgehobene Zustände.

Umsetzung: alle Tokens am Anfang von [`css/app.css`](../css/app.css). Die Layout-Prüfung (`tests/layout-check.mjs`) lässt nur die hier genannten Farben zu.

## 1. Farbrollen

Jede Farbe hat genau eine Aufgabe.

| Rolle | Token | Wert | Einsatz |
| --- | --- | --- | --- |
| App-Hintergrund | `--bg-app` | `#EDF2F7` | Fläche hinter allen Karten |
| Karten, Panels, Kopfzeile | `--bg-surface` | `#FFFFFF` | mit Kontur `--border-subtle`, ohne Schatten |
| Dezente Innenfläche | `--bg-surface-subtle` | `#F7FAFC` | Tabellenköpfe, Profil-Streifen, Hover |
| Getönte Innenfläche | `--bg-surface-muted` | `#E6EDF5` | Hinweisboxen, Eingabe/Ergebnis, Kennzahlen |
| Kontur fein | `--border-subtle` | `#CBD5E1` | Karten, Trennlinien |
| Kontur kräftig | `--border-strong` | `#94A3B8` | aktive Gruppe in der Seitenleiste, Diagramme |
| **Struktur** (Stahlblau) | `--color-structure` | `#1E3A5F` | Überschriften, Links, aktive Reiter, Funktionsleiste, Labels, Badge „sehr hoch“ |
| **Kontinuität** (Petrol) | `--color-continuity` | `#0D6C68` | Fortschrittsbalken, abgeschlossene Stationen, Auswahl in Radios und Checkboxen |
| **Fokus & Interaktion** (Terrakotta) | `--color-accent` | `#D95338` | Fokusrahmen, aktive Station in der Seitenleiste, Diagramm-Hervorhebung |
| Hauptaktion | `--color-action` | `#BD432A` | Primär-Button (weiße Schrift) |

Text: `--text-primary` `#0F172A`, `--text-secondary` `#334155`, `--text-muted` `#64748B`, `--text-inverse` `#FFFFFF`.

Weiche Varianten und Hover: `--color-structure-hover` `#162C48`, `--color-structure-soft` `#E8EFF7`, `--color-continuity-hover` `#095451`, `--color-continuity-soft` `#E6F4F3`, `--color-accent-hover` `#BD432A`, `--color-accent-soft` `#FDF0ED`, `--color-accent-border` `#E89989`, `--color-action-hover` `#A23822`.

## 2. Badges

Einheitliche Pills (Status) und Tags (Schutzbedarf, Risiko, Kennungen), überall gleich: Seitenleiste, Stationskopf, Tabellen, Animationen.

| Badge | Grund | Schrift | Kontur |
| --- | --- | --- | --- |
| neutral, Schutzbedarf „normal“ | `#E2E8F0` | `#1E293B` | – |
| Schutzbedarf/Risiko „hoch“, Status „Aktuell“ | `#FDF0ED` | `#B83B22` | `#E89989` |
| Schutzbedarf/Risiko „sehr hoch“ | `#1E3A5F` | `#FFFFFF` | – |
| „Abgeschlossen“, Risiko „gering“ | `#E6F4F3` | `#0D6C68` | `#99D1CE` |
| „In Bearbeitung“ | `#E8EFF7` | `#1E3A5F` | `#CBD5E1` |
| „Offen“ | `#FFFFFF` | `#334155` | `#CBD5E1` |
| „Geplant“ | `#F7FAFC` | `#334155` | `#CBD5E1` gestrichelt |

Ein Badge trägt immer ein Wort; die Farbe allein trägt keine Bedeutung.

## 3. Typografie

- **IBM Plex Sans** für Oberfläche und Fließtext, **IBM Plex Mono** für Kennungen, Standardnummern und Labels (lokal unter `fonts/`, SIL Open Font License).
- Skala: `--text-xs` 12 px, `--text-sm` 14 px, `--text-base` 16 px, `--text-lg` 18 px, `--text-xl` 24 px.
- Zeilenhöhen: `--leading-tight` 1,25 (Überschriften), `--leading-snug` 1,4 (Badges, kleine Texte), `--leading-normal` 1,55 (Fließtext).
- Überschriften in Stahlblau, Halbfett.

## 4. Abstände, Radien, Maße

- Abstände im 4-px-Raster: `--space-1` 4 px bis `--space-6` 24 px; Ergänzung `--space-7` 32 px und `--space-8` 48 px für Seitenränder.
- Radien: `--radius-sm` 6 px (Bedienelemente, Tags), `--radius-md` 10 px (Innenflächen, Gruppen der Seitenleiste), `--radius-lg` 12 px (Karten), `--radius-pill` für Status-Pills.
- Maße: Seitenleiste `--sidebar-width` 280 px, Marken- und Fortschrittsleiste `--header-height` 64 px, Funktionsleiste `--subnav-height` 48 px; Z-Ebenen `--z-sticky` 20, `--z-header` 30.
- Keine Schatten. Flächen grenzen sich durch Kontur und Tönung ab.

## 5. Aufbau

1. **Kopfzeile in zwei Ebenen**
   - Marken- und Fortschrittsleiste: Monogramm „gs“, Titel, Untertitel (aktive Vorgehensweise); rechts Gesamtfortschritt über alle Vorgehensweisen und der Vortragsmodus.
   - Funktionsleiste: Lernpfad, Fallbeispiel (Brandtwerk), Methoden & Standards, Glossar, Dokumentenmappe. Der aktive Bereich ist in Stahlblau unterstrichen.
2. **Lernpfad-Seitenleiste** (280 px): Fortschritt der aktiven Vorgehensweise, Gesamtpfad, je Vorgehensweise eine einklappbare Gruppe mit Stationen. Jede Station hat einen Status-Punkt (Nummer, ✓ wenn abgeschlossen) und ein Status-Badge. Die aktuelle Station ist mit Terrakotta umrandet.
3. **Seitenkopf**: Brotkrümelpfad, Prozessleiste, Titel „Station n: …“, Tags für Vorgehensweise und Quelle, Status-Badge rechts.
4. **Arbeitsbereich**: links die Karte „Referenz & Kontext“ (Fallbeispiel, Eingabe, Ergebnis, Lernziele), rechts Reiterleiste und Übung. Ab 1500 px Fensterbreite stehen beide Spalten nebeneinander, die Referenzkarte bleibt beim Scrollen stehen; darunter stehen sie untereinander.

Unter 900 px wird die Seitenleiste zum Menü (☰); die Funktionsleiste steht dann oben im Menü.

## 6. Bausteine

- **Buttons**: ein Primär-Button je Ansicht (`--color-action`, weiße Schrift); Sekundär weiß mit Kontur `--border-control` und Schrift in Stahlblau; Text-Button als Link. Mindesthöhe 44 px.
- **Reiter**: waagerechte Leiste, aktiver Reiter halbfett in Stahlblau mit 2 px Unterstreichung.
- **Karten**: weiß, Kontur `--border-subtle`, Radius 12 px, Innenabstand 20/24 px, Abstand 20 px.
- **Tabellen**: Kopf auf `--bg-surface-subtle`, Plex Sans halbfett 12 px; Zeilen durch `--border-subtle` getrennt.
- **Formulare**: Konturen `--border-control`; Auswahl in Petrol (`accent-color`).
- **Fokus**: 2 px Terrakotta mit 2 px Abstand.

## 7. Barrierefreiheit (WCAG 2.2 AA)

Geprüfte Kontraste: Stahlblau auf `#EDF2F7` 10,2 : 1; `--text-secondary` auf `#EDF2F7` 9,2 : 1; Petrol auf Weiß 6,3 : 1; Weiß auf `--color-action` 5,3 : 1; Badge „hoch“ 5,1 : 1.

Abweichungen von der Vorlage, die das sichern:

| Vorlage | Problem | Umsetzung |
| --- | --- | --- |
| Primär-Button `#D95338` mit weißer Schrift | 4,0 : 1, unter 4,5 : 1 | Button in `#BD432A` (5,3 : 1); `#D95338` nur für Konturen, Fokus und Flächen. Die Layout-Prüfung meldet `#D95338` als Schriftfarbe. |
| `--text-muted` `#64748B` auf `#EDF2F7` | 4,2 : 1 | `--text-muted` nur auf Weiß und `#F7FAFC`; auf dem App-Hintergrund `--text-secondary` |
| Kontur `#CBD5E1` bzw. `#94A3B8` an Bedienelementen | 1,5 bzw. 2,6 : 1, unter 3 : 1 | neues Token `--border-control` `#64748B` (4,8 : 1) für Buttons, Felder und Auswahl |

Ergänzungen ohne Vorlage: `--warning` `#8A5A00` / `#FBF0D6` und `--error` `#A3123A` / `#F9E1E5` für Rückmeldungen in Übungen (teilweise, falsch).

## 8. Monogramm

„gs“ in IBM Plex Mono Medium mit Lernpfad-Cursor, Quadrat 96 × 96 mit Radius 24 (entspricht `--radius-md` bei 40 px Anzeigegröße). Der Cursor stammt aus dem Markenmonogramm „pb“ und besteht hier aus drei Abschnitten von je 10 × 9 mit 2,5 Abstand: oben die aktuelle Station in Terrakotta, darunter zwei erledigte Stationen in Petrol hell (`--badge-done-border`). Dateien in `img/`:

- `monogramm-gs-standard.svg`: Stahlblau, Schrift Weiß, Cursor Terrakotta und Petrol hell (Kopfzeile, Favicon)
- `monogramm-gs-einfarbig.svg`: Stahlblau, Schrift und alle drei Abschnitte Weiß

Das Monogramm ist nicht Teil der MIT-Lizenz.

## 9. Lernbegleiter

Schwebendes Element unten rechts (`.begleiter`, Z-Ebene `--z-sticky`), ersetzt den ursprünglich geplanten XP-Zähler.

- **Dock**: weiß, Kontur `--border-strong`, Radius `--radius-pill`. Darin das Schild (44 px, Stahlblau-Fläche mit weißem Haken), der Audit-Stempel und der Zähler „Fundstücke n/5“.
- **Audit-Stempel**: Button in Großbuchstaben, leicht gedreht (−2°), Farben aus den Badges: „Ungeprüft“ gestrichelt neutral, „Basis-Absicherung“ Stahlblau-hell, „Fast auditreif“ wie „hoch“, „Zertifiziert“ wie „Abgeschlossen“, „Spürnase“ wie „sehr hoch“.
- **Sprechblase**: weiße Karte mit Kontur `--border-strong`, Titel 12 px halbfett in Stahlblau, Text 14 px. Neue Meldungen werden über eine Live-Region vorgelesen.
- **Fundstück**: 24-px-Button mit Liniensymbol in `--border-control` (4,8 : 1), nach dem Fund in Petrol.

Mit Begleiter hält die Seite unten 80 px frei, und die Versionsnummer steht in der Fußzeile. Im Vortragsmodus und im Druck ist er ausgeblendet; unter 640 px entfällt der Zähler.

## 10. Noch offen

Eine Suche in der Funktionsleiste folgt in einem eigenen Schritt. Ein Nutzerkürzel ist nicht vorgesehen.
