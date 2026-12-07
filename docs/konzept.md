# Konzept

## Ziel

Lernanwendung, die die Kernschritte der Standard-Absicherung nach BSI-Standard 200-2 (Kap. 8) interaktiv vermittelt. Initiierung, Organisation, Dokumentation, Umsetzung und Aufrechterhaltung sind nicht Teil des Umfangs; sie erscheinen nur zur Einordnung in der Prozessleiste.

## Stationen

| # | Station | Interaktion | Ergebnis |
|---|---|---|---|
| 4 | Strukturanalyse | Gruppenbildung aus Rohinventar; Matrix Anwendung ↔ IT-System; Abhängigkeitsgraph | Objektlisten mit Abhängigkeiten |
| 5 | Schutzbedarfsfeststellung | V/I/V setzen, Vererbung (Maximumprinzip), Kumulations-/Verteilungseffekt mit Begründung | Schutzbedarfstabelle |
| 6 | Modellierung | Bausteine Zielobjekten zuordnen | Modellierungstabelle |
| 7 | IT-Grundschutz-Check | Umsetzungsstatus ja / teilweise / nein / entbehrlich | Defizitliste |
| 8 | Risikoanalyse (200-3) | G 0.x einstufen, 4×4-Matrix, Behandlung A–D, Vorher-Nachher | Risikobewertung |

Jede Station: Grundlagen → Übung(en) mit Musterlösung → Ergebnis → Quiz.

## Fallbeispiel

Brandtwerk Hydraulik GmbH (fiktiv), 180 Mitarbeitende, ein Standort. Geltungsbereich: Verwaltung mit den Prozessen Auftragsabwicklung und Personalabrechnung. Fertigung/ICS ausgeklammert.

## Meilensteine

| MS | Inhalt | Stand |
|---|---|---|
| M1 | Gerüst, Navigation, Fallbeispiel, Station 4 | umgesetzt |
| M2 | Station 5 | umgesetzt |
| M3 | Stationen 6 und 7 | umgesetzt |
| M4 | Station 8, Fachprüfung gegen 200-2/200-3 | umgesetzt (fachliche Abnahme offen) |

## Später

Basis- und Kern-Absicherung (200-2 Kap. 6/7) sowie BSI 300-1 als eigene Vorgehensweisen.

## Musterlösung Station 5 (Kurzfassung)

- Prozesse und Anwendungen: Vertraulichkeit und Integrität überwiegend hoch, Verfügbarkeit normal; Ausnahme Verzeichnisdienst A4 (Verfügbarkeit hoch), E-Mail A2 durchgehend normal.
- Kumulationseffekt: Datenbankserver S2 (ERP und Lohn gleichzeitig betroffen) → Verfügbarkeit hoch.
- Verteilungseffekt: Clients C1–C3 → Verfügbarkeit normal trotz A4.
- Firewall N1 erbt über die Lohndatenübermittlung (A3) Vertraulichkeit und Integrität hoch.
- Kritische Verbindungen: K1 (Außenverbindung, Übertragungsverbot), K2 (Außenverbindung, hohe Vertraulichkeit und Integrität).

## Musterlösung Stationen 6–8 (Kurzfassung)

- Modellierung: 16 Zielobjekte (inkl. Informationsverbund), 30 modellierte Bausteine; ERP und Lohnbuchhaltung nur über APP.6 → Kandidaten für die Risikoanalyse.
- IT-Grundschutz-Check: 11 Anforderungen (4 ja, 3 teilweise, 3 nein, 1 entbehrlich), Anforderungstexte sinngemäß, Nummerierung vereinfacht.
- Risikoanalyse: Gefährdungsübersicht für S2 (8 elementare Gefährdungen + G z.1), 4 Risiken RS1–RS4 nach Matrix aus 200-3 Abb. 3, 6 Entscheidungen zu den Optionen A–D, Risikoregister vorher/nachher.
