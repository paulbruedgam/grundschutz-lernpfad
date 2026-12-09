/*
 * Rahmenschritte der Basis-Absicherung nach BSI-Standard 200-2:
 * Initiierung (Kap. 3), Organisation (Kap. 4), Dokumentation (Kap. 5), Aufrechterhaltung (Kap. 10),
 * zugeschnitten auf den Einstieg mit der Basis-Absicherung (Kap. 3.3.1, Kap. 6).
 * Gleiches Fallbeispiel (Brandtwerk Hydraulik GmbH, fiktiv). Texte sind eigene Zusammenfassungen, keine Zitate.
 */
window.GS = window.GS || {};

GS.basisRahmen = {
  /* Station 1, Übung 1: Was gehört in die Ersterfassung? (Kap. 3.2.4) */
  ersterfassung: [
    { id: "E1", titel: "Die Geschäftsprozesse Auftragsabwicklung und Personalabrechnung mit der jeweils fachverantwortlichen Stelle", loesung: "dazu",
      begruendung: "Ausgangspunkt der Ersterfassung sind die wesentlichen Geschäftsprozesse mit Name und fachverantwortlicher Stelle." },
    { id: "E2", titel: "ERP-System, E-Mail, Lohnbuchhaltung und Verzeichnisdienst mit dem jeweils zugehörigen Geschäftsprozess", loesung: "dazu",
      begruendung: "Anwendungen werden mit Name und zugehörigem Geschäftsprozess erfasst." },
    { id: "E3", titel: "Server, Firewall, Clients und Notebooks als Gruppen mit Plattform und Aufstellungsort", loesung: "dazu",
      begruendung: "IT-Systeme werden mit Name, Plattform und, wo sinnvoll, Aufstellungsort erfasst; ähnliche Objekte werden zu Gruppen zusammengefasst." },
    { id: "E4", titel: "Der Serverraum mit Raumnummer und Gebäude", loesung: "dazu",
      begruendung: "Räume, die für den Betrieb wesentlich sind und ein höheres Sicherheitsniveau erfordern, werden erfasst." },
    { id: "E5", titel: "Eine einfache Netzübersicht mit Servern, Clients, aktiven Netzkomponenten und den Verbindungen nach außen", loesung: "dazu",
      begruendung: "Ein rudimentärer Netzplan genügt; er zeigt, ob wesentliche Systeme fehlen. Vollständigkeit und Form sind nicht entscheidend." },
    { id: "E6", titel: "Kennzeichnung der Objekte, für die voraussichtlich ein höheres Sicherheitsniveau als „normal“ nötig ist", loesung: "dazu",
      begruendung: "Eine grobe Abschätzung des Sicherheitsniveaus wird in der Tabelle markiert; sie hilft bei der Wahl der Vorgehensweise." },
    { id: "E7", titel: "Eine Liste aller Büroräume der Verwaltung", loesung: "nicht",
      begruendung: "Typische Büroräume werden in der Ersterfassung nicht aufgelistet, Serverräume dagegen schon." },
    { id: "E8", titel: "Eine begründete Schutzbedarfsfeststellung je Objekt für Vertraulichkeit, Integrität und Verfügbarkeit", loesung: "nicht",
      begruendung: "Die eigentliche Schutzbedarfsfeststellung folgt später, in der Standard-Absicherung; die Ersterfassung schätzt nur grob ab." },
    { id: "E9", titel: "Seriennummer und Patchstand jedes einzelnen Clients", loesung: "nicht",
      begruendung: "Erfasst werden nur die wesentlichen Objekte, nicht jede einzelne IT-Komponente." }
  ],

  /* Station 1, Übung 2: Passt die Basis-Absicherung? (Kap. 3.3.1) */
  kriterien: [
    { id: "B1", titel: "Brandtwerk steht am Anfang: Es gibt weder ein Sicherheitskonzept noch Sicherheitsrichtlinien.", loesung: "fuer",
      begruendung: "Die Basis-Absicherung ist ein Einstieg in den Sicherheitsprozess und eignet sich besonders für Institutionen, die noch am Anfang stehen." },
    { id: "B2", titel: "Nach dem Vorfall beim Zulieferer sollen die größten Risiken schnell und über alle Bereiche hinweg gesenkt werden.", loesung: "fuer",
      begruendung: "Ziel der Basis-Absicherung ist eine breite, grundlegende Erst-Absicherung, um schnellstmöglich die größten Risiken zu senken." },
    { id: "B3", titel: "Kleinere Sicherheitsvorfälle, die Geld kosten, aber nicht existenzbedrohend sind, kann das Unternehmen tragen.", loesung: "fuer",
      begruendung: "Das ist eines der vier Kriterien für die Basis-Absicherung (Kap. 3.3.1)." },
    { id: "B4", titel: "Die meisten Geschäftsprozesse der Verwaltung haben nach der Grobeinschätzung kein deutlich erhöhtes Gefährdungspotenzial.", loesung: "fuer",
      begruendung: "Kein deutlich erhöhtes Gefährdungspotenzial und ein normales angestrebtes Sicherheitsniveau sprechen für die Basis-Absicherung." },
    { id: "B5", titel: "Gelangte der Gesamtbestand der Konstruktionszeichnungen und Kalkulationen zu einem Wettbewerber, wäre das existenzbedrohend.", loesung: "gegen",
      begruendung: "Die Basis-Absicherung setzt voraus, dass es keine Assets mit existenzbedrohendem Schadenspotenzial gibt. Diese Kronjuwelen brauchen später die Kern-Absicherung." }
  ],

  /* Station 1, Ergebnis: Managemententscheidung (Kap. 3.3.5) */
  entscheidung: [
    ["Vorgehensweise", "Basis-Absicherung als schneller Einstieg in der Breite"],
    ["Begründung", "Kein Sicherheitskonzept vorhanden, Risiken sollen nach dem Vorfall beim Zulieferer schnell sinken, kleinere Vorfälle sind tragbar."],
    ["Bewusste Abweichung", "Die Konstruktions- und Kalkulationsdaten sind existenzwichtig. Sie werden direkt nach der Basis-Absicherung mit der Kern-Absicherung geschützt."],
    ["Geltungsbereich", "Verwaltung am Standort; die genaue Abgrenzung folgt in Station 4."],
    ["Ziel", "Mittelfristig ein Sicherheitskonzept nach der Standard-Absicherung"],
    ["Ressourcen", "ISB mit einem Fünftel der Arbeitszeit, Budget für die Pakete der Realisierung nach Freigabe des Realisierungsplans"]
  ],

  /* Station 2, Übung 1: Wie viel Organisation braucht der Einstieg? (Kap. 4) */
  organisation: [
    { id: "O1", titel: "Ein ISB, direkt der Geschäftsführung zugeordnet, mit Vortragsrecht", loesung: "jetzt",
      begruendung: "Ohne zentrale Rolle gibt es keinen Sicherheitsprozess – auch nicht in der Basis-Absicherung." },
    { id: "O2", titel: "Eine qualifizierte Vertretung des ISB", loesung: "jetzt",
      begruendung: "Auch der ISB braucht einen qualifizierten Vertreter (Kap. 4.4)." },
    { id: "O3", titel: "Ansprechpartner für jeden Geschäftsprozess im Geltungsbereich", loesung: "jetzt",
      begruendung: "Die Fachverantwortlichen liefern Ersterfassung und Interviews im Check; ihre Benennung gehört zu den ersten Aktionspunkten (Kap. 3.2)." },
    { id: "O4", titel: "Einbindung des ISB in Beschaffungen und IT-Projekte", loesung: "jetzt",
      begruendung: "Informationssicherheit gehört von Anfang an in die Abläufe der Institution (Kap. 4.1)." },
    { id: "O5", titel: "Ein IS-Management-Team aus ISB, IT-Leitung, Datenschutz und Personalleitung", loesung: "spaeter",
      begruendung: "In kleinen und mittelgroßen Institutionen kann der ISB die Aufgaben des Teams zunächst selbst wahrnehmen (Kap. 4.2, 4.5); das Team wächst mit dem Sicherheitsprozess." },
    { id: "O6", titel: "Ein IS-Koordinierungsausschuss", loesung: "spaeter",
      begruendung: "Er ist keine Dauereinrichtung und wird bei Bedarf einberufen, etwa für größere Projekte wie die Kern-Absicherung (Kap. 4.8)." },
    { id: "O7", titel: "Eigene Sicherheitsbeauftragte für jede Abteilung", loesung: "nicht",
      begruendung: "Bereichs-Sicherheitsbeauftragte sind für große Institutionen mit eigenständigen Bereichen gedacht; bei 180 Beschäftigten an einem Standort genügt der ISB." }
  ],

  /* Station 2, Übung 2: Wer macht was in der Basis-Absicherung? */
  aufgaben: [
    { id: "W1", titel: "Vorgehensweise und Geltungsbereich festlegen", loesung: "leitung", begruendung: "Managemententscheidung (Kap. 3.3.5)." },
    { id: "W2", titel: "Modellierung und IT-Grundschutz-Check koordinieren, Interviews führen", loesung: "isb", begruendung: "Der ISB steuert den Sicherheitsprozess und erstellt die Sicherheitskonzeption." },
    { id: "W3", titel: "Auskunft geben, wie Austritte von Beschäftigten ablaufen", loesung: "fach", begruendung: "Die Personalleitung kennt den Prozess und ist Interviewpartnerin im Check." },
    { id: "W4", titel: "Die VPN-Konten ausgeschiedener Personen sperren", loesung: "it", begruendung: "Sofortmaßnahme M3, operativ umgesetzt von der Administration." },
    { id: "W5", titel: "Den Realisierungsplan mit Budget freigeben", loesung: "leitung", begruendung: "Nur die Leitung kann Ressourcen zusagen." },
    { id: "W6", titel: "Den Fortschritt der Maßnahmenpakete verfolgen und berichten", loesung: "isb", begruendung: "Der ISB prüft die Realisierung und berichtet der Leitung." },
    { id: "W7", titel: "Die Austritts-Checkliste um IT- und VPN-Zugänge erweitern", loesung: "fach", begruendung: "Paket M1 liegt bei der Personalleitung, die IT-Leitung wirkt mit." }
  ],

  /* Station 3, Übung 1: Welche Dokumente entstehen? (Kap. 5, 6) */
  dokumente: [
    { id: "D1", titel: "Leitlinie zur Informationssicherheit", loesung: "basis", begruendung: "Sie entsteht in der Initiierung – unabhängig von der Vorgehensweise." },
    { id: "D2", titel: "Ersterfassung mit einfacher Netzübersicht", loesung: "basis", begruendung: "Grundlage für die Wahl der Vorgehensweise und für die Modellierung in der Basis-Absicherung." },
    { id: "D3", titel: "Beschreibung des Geltungsbereichs mit seinen Schnittstellen", loesung: "basis", begruendung: "Ergebnis von Station 4 (Kap. 6.1)." },
    { id: "D4", titel: "Modellierung mit Umsetzungsreihenfolge R1–R3", loesung: "basis", begruendung: "Ergebnis von Station 5 (Kap. 6.2)." },
    { id: "D5", titel: "Ergebnisse des IT-Grundschutz-Checks für die Basis-Anforderungen", loesung: "basis", begruendung: "Ergebnis von Station 6 (Kap. 6.3); übernahmefähig dokumentieren." },
    { id: "D6", titel: "Realisierungsplan mit Maßnahmenpaketen, Aufwand und Verantwortlichen", loesung: "basis", begruendung: "Ergebnis von Station 7 (Kap. 6.4)." },
    { id: "D7", titel: "Schutzbedarfsfeststellung der Geschäftsprozesse und Objekte", loesung: "spaeter", begruendung: "Die Basis-Absicherung kommt ohne Schutzbedarfsfeststellung aus." },
    { id: "D8", titel: "Bereinigter Netzplan und Strukturanalyse mit Gruppenbildung", loesung: "spaeter", begruendung: "Die Strukturanalyse ist Teil der Standard-Absicherung; die Ersterfassung reicht für die Basis-Absicherung." },
    { id: "D9", titel: "Risikoanalyse nach BSI-Standard 200-3", loesung: "spaeter", begruendung: "Sie ist für erhöhten Schutzbedarf gedacht und gehört zur Kern- oder Standard-Absicherung." }
  ],

  /* Station 3, Übung 2: Bericht an die Geschäftsführung nach der Basis-Absicherung (Kap. 5.2.1) */
  bericht: [
    { id: "MB1", titel: "Umsetzungsgrad der Basis-Anforderungen, aufgeschlüsselt nach R1, R2 und R3", loesung: "bericht", begruendung: "Status und Umsetzungsgrad gehören in jeden Bericht an die Leitung." },
    { id: "MB2", titel: "Fünf Defizite, gebündelt in drei Maßnahmenpaketen mit Aufwand", loesung: "bericht", begruendung: "Verdichtet und entscheidungsorientiert." },
    { id: "MB3", titel: "Entscheidungsbedarf: Freigabe von rund 2.500 € für das E-Learning", loesung: "bericht", begruendung: "Die Leitung entscheidet über Ressourcen." },
    { id: "MB4", titel: "Empfehlung zur folgenden Vorgehensweise: Kern-Absicherung für die Konstruktions- und Kalkulationsdaten", loesung: "bericht", begruendung: "Die Leitung muss über den nächsten Schritt entscheiden (Station 9)." },
    { id: "MB5", titel: "Die Protokolle aller Interviews aus dem IT-Grundschutz-Check", loesung: "technik", begruendung: "Arbeitsunterlagen; im Bericht erscheint nur das Ergebnis." },
    { id: "MB6", titel: "Die vollständige Liste der Firewall-Regeln", loesung: "technik", begruendung: "Technische Details gehören in die Betriebsdokumentation." },
    { id: "MB7", titel: "Seriennummern der Notebooks im Außendienst", loesung: "technik", begruendung: "Inventardaten ohne Entscheidungsbezug." }
  ],

  /* Station 8, Übung: Kennzahlen und Prüfungen (Kap. 10) */
  pruefung: [
    { id: "K1", titel: "Anteil der erfüllten Basis-Anforderungen, quartalsweise aus der Check-Tabelle", loesung: "geeignet", begruendung: "Messbar, aus vorhandenen Daten, zeigt den Fortschritt der Basis-Absicherung." },
    { id: "K2", titel: "Zeit vom Austritt einer Person bis zur Sperrung aller ihrer Zugänge", loesung: "geeignet", begruendung: "Misst direkt die Wirkung von Paket M1." },
    { id: "K3", titel: "Teilnahmequote an der Phishing-Sensibilisierung", loesung: "geeignet", begruendung: "Messbar und mit Bezug zum Anlass der Basis-Absicherung." },
    { id: "K4", titel: "Jährliches internes Audit eines Bausteins durch das Qualitätsmanagement", loesung: "geeignet", begruendung: "Unabhängige Prüfung durch Personen, die die Vorgaben nicht selbst entwickelt haben." },
    { id: "K5", titel: "Anzahl der Seiten im Sicherheitskonzept", loesung: "ungeeignet", begruendung: "Sagt nichts darüber aus, ob die Ziele erreicht werden." },
    { id: "K6", titel: "Anzahl der gekauften Sicherheitsprodukte", loesung: "ungeeignet", begruendung: "Misst Ausgaben, nicht Wirksamkeit." },
    { id: "K7", titel: "Die Administration prüft die von ihr selbst umgesetzten Maßnahmen und meldet „alles erledigt“", loesung: "ungeeignet", begruendung: "Prüfer und Umsetzende sollen getrennt sein." }
  ],

  messplan: [
    ["Anteil erfüllter Basis-Anforderungen", "ISB", "quartalsweise"],
    ["Zeit bis zur Sperrung der Zugänge nach Austritt", "Personalleitung mit Administration", "bei jedem Austritt, Auswertung quartalsweise"],
    ["Teilnahmequote der Sensibilisierung", "ISB", "halbjährlich"],
    ["Internes Audit eines Bausteins", "Qualitätsmanagement", "jährlich"],
    ["Sicherheitsvorfälle nach Art und Auswirkung", "ISB", "quartalsweise"]
  ]
};

GS.inhalte = GS.inhalte || {};

GS.inhalte.basisInitiierung = {
  ziel:
    "Auch die Basis-Absicherung beginnt bei der Leitung: Sie übernimmt die Verantwortung, benennt einen Verantwortlichen für Informationssicherheit und lässt Rahmenbedingungen, Ziele und eine Ersterfassung erarbeiten. " +
    "Auf dieser Grundlage wählt sie die Vorgehensweise. Für die Basis-Absicherung ist die Ersterfassung zugleich die Grundlage der Modellierung – eine Strukturanalyse entfällt.",
  vorgehen: [
    { titel: "Verantwortung übernehmen", text: "Die Leitung initiiert den Sicherheitsprozess, stellt Ressourcen bereit und benennt einen Verantwortlichen (Kap. 3.1)." },
    { titel: "Rahmenbedingungen und Ziele", text: "Gesetze, Verträge und Geschäftsziele ermitteln, allgemeine Sicherheitsziele formulieren, das Sicherheitsniveau der Geschäftsprozesse grob einschätzen (Kap. 3.2.1–3.2.3)." },
    { titel: "Ersterfassung", text: "Ausgehend von den wesentlichen Geschäftsprozessen Anwendungen, IT-Systeme, wesentliche Räume und eine einfache Netzübersicht erfassen; Objekte mit voraussichtlich höherem Sicherheitsniveau markieren (Kap. 3.2.4)." },
    { titel: "Vorgehensweise wählen", text: "Kriterien der Basis-Absicherung prüfen: kein deutlich erhöhtes Gefährdungspotenzial, normales Sicherheitsniveau, keine existenzbedrohenden Assets, kleinere Vorfälle tragbar (Kap. 3.3.1)." },
    { titel: "Entscheiden und Leitlinie", text: "Vorgehensweise und Geltungsbereich als Managemententscheidung festhalten (Kap. 3.3.5); Leitlinie verabschieden und bekannt geben (Kap. 3.4)." }
  ],
  praxistipps: [
    "Die Ersterfassung nur so vollständig machen, dass sie als Entscheidungshilfe taugt – sie ist bei Weitem nicht so umfangreich wie eine Strukturanalyse.",
    "Trifft ein Kriterium der Basis-Absicherung nicht zu, die Abweichung bewusst entscheiden und den Folgeschritt gleich mit festlegen.",
    "Die Leitlinie gilt auch nach dem Wechsel zur Kern- oder Standard-Absicherung weiter; die Strategie darin nennt den Weg."
  ],
  quiz: [
    {
      frage: "Wie umfangreich soll die Ersterfassung sein?",
      optionen: ["So vollständig wie eine Strukturanalyse", "So vollständig, dass sie als Entscheidungshilfe für die Vorgehensweise taugt", "Sie umfasst nur die Geschäftsprozesse", "Sie enthält alle IT-Komponenten mit Seriennummer"],
      richtig: 1,
      erklaerung: "Die Ersterfassung ist eine schnell erstellbare Übersicht; die Strukturanalyse der Standard-Absicherung baut später darauf auf (Kap. 3.2.4)."
    },
    {
      frage: "Welche Lage spricht laut BSI-Standard 200-2 gegen die Basis-Absicherung als alleinige Vorgehensweise?",
      optionen: ["Die Institution steht am Anfang des Sicherheitsprozesses", "Kleinere Vorfälle sind tragbar", "Es gibt Assets, deren Kompromittierung existenzbedrohend wäre", "Das angestrebte Sicherheitsniveau ist normal"],
      richtig: 2,
      erklaerung: "Existenzbedrohende Assets sind ein Kriterium gegen die Basis-Absicherung; sie werden mit der Kern- oder Standard-Absicherung geschützt (Kap. 3.3.1, 3.3.2)."
    },
    {
      frage: "Wer entscheidet über die Vorgehensweise?",
      optionen: ["Der ISB", "Die IT-Leitung", "Die Leitungsebene", "Das BSI"],
      richtig: 2,
      erklaerung: "Die Wahl der Vorgehensweise und des Geltungsbereichs ist eine Managemententscheidung (Kap. 3.3.5)."
    }
  ]
};

GS.inhalte.basisOrganisation = {
  ziel:
    "Für den Einstieg genügt eine schlanke Sicherheitsorganisation – aber nicht keine. Ein ISB mit Vertretung, direktem Draht zur Leitung und genügend Zeit sowie benannte Ansprechpartner in den Fachbereichen sind die Voraussetzung, " +
    "damit Ersterfassung, Check und Realisierung funktionieren. Weitere Gremien kommen hinzu, wenn der Sicherheitsprozess wächst.",
  vorgehen: [
    { titel: "Aufbauform wählen", text: "Größe der Institution berücksichtigen: In kleinen Institutionen nimmt der ISB alle Aufgaben wahr, in mittelgroßen sind IS-Management-Team und ISB zusammengefasst (Kap. 4.2)." },
    { titel: "ISB benennen", text: "Direkt der Leitung zugeordnet, mit Vortragsrecht, ausreichenden Ressourcen, Qualifikation und einer Vertretung (Kap. 4.4)." },
    { titel: "Ansprechpartner benennen", text: "Für jeden Geschäftsprozess eine fachverantwortliche Person, die Auskunft gibt und Maßnahmen mitträgt (Kap. 3.2)." },
    { titel: "In Abläufe integrieren", text: "Den ISB in Beschaffung, Projekte und Änderungen einbinden (Kap. 4.1)." }
  ],
  praxistipps: [
    "Die ISB-Rolle nicht der Administration geben – sie würde sich selbst kontrollieren.",
    "Zeitanteile schriftlich festlegen; „nebenbei“ scheitert spätestens im Check.",
    "Ein IS-Koordinierungsausschuss lohnt sich erst für größere Vorhaben, etwa die folgende Kern-Absicherung."
  ],
  quiz: [
    {
      frage: "Wie sieht die IS-Organisation in einer kleinen Institution nach BSI-Standard 200-2 aus?",
      optionen: ["Ein IS-Koordinierungsausschuss steuert alles", "Der ISB nimmt alle Aufgaben wahr", "Jede Abteilung hat einen eigenen Sicherheitsbeauftragten", "Die IT-Leitung übernimmt die Rolle nebenbei"],
      richtig: 1,
      erklaerung: "Abbildung 5 in Kap. 4.2 zeigt eine Struktur, in der alle Aufgaben beim ISB liegen."
    },
    {
      frage: "Was braucht auch der ISB?",
      optionen: ["Eine eigene Firewall", "Einen qualifizierten Vertreter", "Ein eigenes Budget ohne Abstimmung", "Ein Zertifikat des BSI"],
      richtig: 1,
      erklaerung: "Kap. 4.4: Auch der ISB benötigt einen qualifizierten Vertreter."
    },
    {
      frage: "Ist der IS-Koordinierungsausschuss eine Dauereinrichtung?",
      optionen: ["Ja, er tagt monatlich", "Nein, er wird bei Bedarf einberufen, etwa für größere Projekte", "Nur in Behörden", "Nur in der Basis-Absicherung"],
      richtig: 1,
      erklaerung: "Kap. 4.8: in der Regel keine Dauereinrichtung."
    }
  ]
};

GS.inhalte.basisDokumentation = {
  ziel:
    "Auch die Basis-Absicherung wird dokumentiert – schlanker als die Standard-Absicherung, aber nachvollziehbar und übernahmefähig. " +
    "Die Leitung erhält kurze, entscheidungsorientierte Berichte; Arbeitsunterlagen und technische Details bleiben in der Fachdokumentation.",
  vorgehen: [
    { titel: "Dokumente festlegen", text: "Leitlinie, Ersterfassung, Geltungsbereich, Modellierung, Check-Ergebnisse und Realisierungsplan – keine Schutzbedarfsfeststellung, keine Strukturanalyse, keine Risikoanalyse." },
    { titel: "Übernahmefähig dokumentieren", text: "Check-Ergebnisse so erfassen, dass die Standard-Anforderungen später ergänzt werden können." },
    { titel: "Klassifizieren", text: "Auch die Sicherheitsdokumentation selbst nach dem Schema der Institution einstufen (Kap. 5.1)." },
    { titel: "Berichten", text: "Status und Umsetzungsgrad, Vorfälle, Ergebnisse von Prüfungen und Entscheidungsbedarf an die Leitung (Kap. 5.2.1)." }
  ],
  praxistipps: [
    "Die Check-Tabelle ist das wichtigste Arbeitsdokument – mit Status, Verantwortlichen, Termin und Bemerkung je Anforderung.",
    "Im Bericht an die Leitung Zahlen verdichten und Entscheidungen mit Optionen und Kosten vorlegen.",
    "Die Check-Ergebnisse enthalten Schwachstellen – sie sind mindestens vertraulich."
  ],
  quiz: [
    {
      frage: "Welches Dokument entsteht in der Basis-Absicherung nicht?",
      optionen: ["Realisierungsplan", "Modellierung", "Schutzbedarfsfeststellung", "Ergebnisse des IT-Grundschutz-Checks"],
      richtig: 2,
      erklaerung: "Die Basis-Absicherung verzichtet auf Strukturanalyse und Schutzbedarfsfeststellung."
    },
    {
      frage: "Warum sollen die Check-Ergebnisse der Basis-Absicherung übernahmefähig sein?",
      optionen: ["Weil das BSI sie prüft", "Weil die Kern- oder Standard-Absicherung auf ihnen aufbaut", "Weil sie veröffentlicht werden", "Weil sie für die Zertifizierung reichen"],
      richtig: 1,
      erklaerung: "Beim Übergang werden die Ergebnisse übernommen und um weitere Anforderungen ergänzt."
    },
    {
      frage: "Was gehört in den Bericht an die Geschäftsführung?",
      optionen: ["Die Protokolle aller Interviews", "Umsetzungsgrad, Defizite und Entscheidungsbedarf", "Die Firewall-Regeln", "Die Seriennummern der Notebooks"],
      richtig: 1,
      erklaerung: "Berichte an die Leitung sind kurz und entscheidungsorientiert (Kap. 5.2.1)."
    }
  ]
};

GS.inhalte.basisAufrechterhaltung = {
  ziel:
    "Auch nach der Basis-Absicherung muss Informationssicherheit gelebt und regelmäßig überprüft werden. Wenige, messbare Kennzahlen zeigen, ob die Pakete wirken; " +
    "die Leitung bewertet die Ergebnisse und entscheidet, wie es weitergeht – in Station 9 mit der Wahl der folgenden Vorgehensweise.",
  vorgehen: [
    { titel: "Messung festlegen", text: "WAS wird gemessen, WER ist verantwortlich, WANN wird ausgewertet – wenige Kennzahlen mit Bezug zu den Defiziten (Kap. 10.1.1)." },
    { titel: "Umsetzung prüfen", text: "Stichproben, Wiederholung des Checks für einzelne Bausteine, interne Audits – nicht durch die Umsetzenden selbst (Kap. 10.1.3)." },
    { titel: "Strategie überprüfen", text: "Passt die Basis-Absicherung noch, oder ist der nächste Schritt fällig (Kap. 10.2)?" },
    { titel: "Ergebnisse übernehmen", text: "Erkenntnisse in Realisierungsplan und Organisation einarbeiten; Beschlüsse dokumentieren (Kap. 10.3)." }
  ],
  praxistipps: [
    "Kennzahlen aus vorhandenen Daten gewinnen – etwa aus der Check-Tabelle oder dem Austrittsprozess.",
    "Den ersten Bewertungstermin gleich mit der Freigabe des Realisierungsplans festlegen.",
    "Die Bewertung ist der Anlass für die Entscheidung über Kern- oder Standard-Absicherung."
  ],
  quiz: [
    {
      frage: "Gilt die Aufrechterhaltung nach Kap. 10 auch für die Basis-Absicherung?",
      optionen: ["Nein, nur für die Standard-Absicherung", "Ja, für jede Vorgehensweise", "Nur nach einer Zertifizierung", "Nur bei hohem Schutzbedarf"],
      richtig: 1,
      erklaerung: "Der Sicherheitsprozess muss unabhängig von der Vorgehensweise regelmäßig überprüft und verbessert werden."
    },
    {
      frage: "Wer sollte die Umsetzung der Maßnahmen nicht prüfen?",
      optionen: ["Das Qualitätsmanagement", "Ein externer Auditor", "Die Personen, die die Maßnahmen selbst umgesetzt haben", "Der ISB eines anderen Standorts"],
      richtig: 2,
      erklaerung: "Prüfende und Umsetzende sollen getrennt sein."
    },
    {
      frage: "Was zeichnet eine gute Kennzahl aus?",
      optionen: ["Sie ist möglichst umfangreich", "Sie ist messbar, aussagekräftig für die Zielerreichung und möglichst automatisiert erhebbar", "Sie zählt gekaufte Produkte", "Sie wird nur einmal erhoben"],
      richtig: 1,
      erklaerung: "Kennzahlen sollen zeigen, ob die Ziele erreicht werden (Kap. 10.1.1)."
    }
  ]
};
