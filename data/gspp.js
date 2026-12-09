/*
 * Grundschutz++ nach BSI-Standard 300-1 (Methodik GS++, Version 1.0) – Stationen PS1–PS5, Übungen und Inhalte.
 * Gleiches Fallbeispiel (Brandtwerk Hydraulik GmbH, fiktiv). Texte sind eigene Zusammenfassungen, keine Zitate.
 * Umgesetzt: PS1 Erhebung und Planung. PS2–PS5 folgen.
 */
window.GS = window.GS || {};

GS.gspp = {
  prozess: { vorher: [], nachher: ["nächster PDCA-Zyklus"] },

  stationen: [
    {
      id: "ps1", nr: 1, titel: "Erhebung und Planung", quelle: "BSI-Standard 300-1, Kap. 2 (PS1)",
      status: "verfuegbar", modul: "gsppPs1",
      kurz: "Kontext, Pflichten, Anwendungsbereich, Geschäftsprozesse mit Schutzbedarf, Leitlinie, Organisation und Rahmen der Risikobetrachtung.",
      eingabe: "Entscheidung der Institutionsleitung für ein ISMS nach Grundschutz++",
      ergebnis: "Freigegebener Anwendungsbereich, Geschäftsprozesse mit Schutzbedarf, Leitlinie, Rollen, Risikorahmen"
    },
    {
      id: "ps2", nr: 2, titel: "Anforderungsanalyse", quelle: "BSI-Standard 300-1, Kap. 3 (PS2)",
      status: "verfuegbar", modul: "gsppPs2",
      kurz: "Informationsverbund abgrenzen, Assets erfassen, Zielobjektkategorien zuordnen, Anforderungspaket erstellen.",
      eingabe: "Geschäftsprozesse mit Schutzbedarf", ergebnis: "Individuelles Anforderungspaket mit Parametern"
    },
    {
      id: "ps3", nr: 3, titel: "Realisierung", quelle: "BSI-Standard 300-1, Kap. 4 (PS3)",
      status: "verfuegbar", modul: "gsppPs3",
      kurz: "Umsetzungsstatus ermitteln, Risikobetrachtung durchführen, Umsetzung planen und verfolgen.",
      eingabe: "Anforderungspaket", ergebnis: "Umsetzungsstatus, Risikoregister, Umsetzungsplan"
    },
    {
      id: "ps4", nr: 4, titel: "Überwachung", quelle: "BSI-Standard 300-1, Kap. 5 (PS4)",
      status: "verfuegbar", modul: "gsppPs4",
      kurz: "Leistung bewerten, intern auditieren, Managementbewertung, Monitoring, Anforderungen validieren.",
      eingabe: "Umgesetzte Maßnahmen", ergebnis: "Audit- und Managementbericht"
    },
    {
      id: "ps5", nr: 5, titel: "Kontinuierliche Verbesserung", quelle: "BSI-Standard 300-1, Kap. 6 (PS5)",
      status: "verfuegbar", modul: "gsppPs5",
      kurz: "Nicht-Konformitäten analysieren, Verbesserungen planen und ihre Wirksamkeit bewerten.",
      eingabe: "Ergebnisse der Überwachung", ergebnis: "Korrektur- und Verbesserungsplan"
    }
  ],

  ps1: {
    ausgangslage:
      "Ein Großkunde verlangt von Brandtwerk vertraglich den Nachweis eines ISMS. Die Geschäftsführung entscheidet sich für Grundschutz++, " +
      "weil die Methodik auf ISO/IEC 27001 abgebildet ist und das BSI einen großen Teil der Risikobetrachtung für den normalen Schutzbedarf bereits vorwegnimmt.",

    /* 2.1 Kontext: extern oder intern? */
    kontext: [
      { id: "F1", titel: "Ein Zulieferer wurde durch Ransomware lahmgelegt; die Lieferkette ist eng verflochten", loesung: "extern", begruendung: "Wirtschaftliche Bedingung im Marktumfeld: Abhängigkeit von Lieferketten." },
      { id: "F2", titel: "Die nationale Umsetzung von NIS-2 – Brandtwerk prüft, ob es betroffen ist", loesung: "extern", begruendung: "Rechtliche und regulatorische Rahmenbedingung." },
      { id: "F3", titel: "Phishing-Mails werden mithilfe von KI immer überzeugender", loesung: "extern", begruendung: "Technologische Entwicklung mit neuen Bedrohungsszenarien." },
      { id: "F4", titel: "Das Firmengelände liegt in der Nähe eines Flusses", loesung: "extern", begruendung: "Physische Umweltbedingung am Standort." },
      { id: "F5", titel: "Strategisches Ziel: Wachstum bei Sonderzylindern nach Kundenzeichnung", loesung: "intern", begruendung: "Institutionsziel und -strategie." },
      { id: "F6", titel: "Die IT besteht aus drei Personen, die vor allem den Betrieb sichern", loesung: "intern", begruendung: "Ressourcenmangel als interner Faktor." },
      { id: "F7", titel: "Passwörter kleben an manchen Bildschirmen; Sicherheitsregeln gelten als lästig", loesung: "intern", begruendung: "Institutionskultur und Einstellung zur Sicherheit." }
    ],

    /* 2.2/2.4 Compliance und interessierte Parteien */
    parteien: [
      { id: "P1", titel: "Datenschutz-Grundverordnung für Personal- und Kundendaten", meta: "Gesetzgeber, Aufsichtsbehörde", loesung: "pflicht", begruendung: "Gesetzliche Verpflichtung – wird als Anforderung ins ISMS übernommen." },
      { id: "P2", titel: "Vertragsklausel des Großkunden: Nachweis eines ISMS innerhalb von 18 Monaten", meta: "Kunde", loesung: "pflicht", begruendung: "Vertragliche Verpflichtung – Auslöser des Projekts." },
      { id: "P3", titel: "Bedingung der Cyberversicherung: Mehr-Faktor-Anmeldung für alle Fernzugänge", meta: "Versicherer", loesung: "pflicht", begruendung: "Vertragliche Verpflichtung aus dem Versicherungsvertrag." },
      { id: "P4", titel: "Mitbestimmung des Betriebsrats bei Technik, die Leistung oder Verhalten überwachen kann", meta: "Personalvertretung", loesung: "pflicht", begruendung: "Gesetzlich verankertes Recht – betrifft etwa Protokollierung und Monitoring." },
      { id: "P5", titel: "Beschäftigte wünschen sich mehr Möglichkeiten für mobiles Arbeiten", meta: "Mitarbeitende", loesung: "erwartung", begruendung: "Erwartung – wird bewertet und priorisiert, ist aber keine Verpflichtung." },
      { id: "P6", titel: "Der Hausbank ist wichtig, dass Brandtwerk Cyberrisiken im Griff hat", meta: "Geschäftspartner", loesung: "erwartung", begruendung: "Erwartung ohne vertragliche Bindung – Relevanz und Priorität festlegen." }
    ],

    /* 2.5 / Anhang 2: Ist das ein Geschäftsprozess? */
    prozesskandidaten: [
      { id: "GP1", titel: "Auftragsabwicklung: Angebote, Aufträge, Lieferscheine und Rechnungen für Industriekunden", loesung: "ja", begruendung: "Wiederkehrend, wesentlich, mit nachvollziehbarem Ergebnis, aus mehreren Tätigkeiten." },
      { id: "GP2", titel: "Personalabrechnung: monatliche Lohn- und Gehaltsabrechnung", loesung: "ja", begruendung: "Wiederkehrend, wesentlich, mit klarem Ergebnis." },
      { id: "GP3", titel: "Konstruktion und Kalkulation von Sonderzylindern nach Kundenvorgabe", loesung: "ja", begruendung: "Kernleistung des Unternehmens, wiederkehrend und ergebnisorientiert." },
      { id: "X1", titel: "Lieferschein ausdrucken", loesung: "nein", begruendung: "Einzelner Arbeitsschritt – Teil der Auftragsabwicklung." },
      { id: "X2", titel: "Weihnachtsfeier organisieren", loesung: "nein", begruendung: "Nicht wesentlich für den Auftrag oder die Leistungen der Institution." },
      { id: "X3", titel: "Nächtliche Datensicherung", loesung: "nein", begruendung: "Unterstützende IT-Tätigkeit – sie sichert Prozesse ab, ist aber selbst kein Geschäftsprozess." }
    ],

    /* 2.6 Schutzbedarf mit zwei Kategorien */
    schutzbedarf: [
      { id: "GP1", titel: "GP1 Auftragsabwicklung",
        text: "Ein Ausfall lässt sich drei Tage lang mit Telefon und Papier überbrücken. Fehler in Aufträgen kosten je Fall bis zu 150.000 €. Abfließende Preise kosten einzelne Folgeaufträge.",
        loesung: "normal",
        begruendung: "Die Schäden sind spürbar, aber begrenzt und überschaubar; keines der Szenarien für „hoch“ trifft zu. Bei BSI-Standard 200-2 hatte GP1 noch „hoch“ – Grundschutz++ setzt die Schwelle höher." },
      { id: "GP2", titel: "GP2 Personalabrechnung",
        text: "Ein Abfluss der Gehalts- und Bankdaten würde die 180 Beschäftigten treffen. Ein Reputationsschaden über das Unternehmen hinaus ist nicht zu erwarten; mögliche Bußgelder wären nicht existenzbedrohend.",
        loesung: "normal",
        begruendung: "Der Eingriff in das informationelle Selbstbestimmungsrecht führt hier nicht zu einem erheblichen Reputationsschaden – normal. Der Datenschutz bleibt über die gesetzlichen Pflichten trotzdem verbindlich." },
      { id: "GP3", titel: "GP3 Konstruktion und Kalkulation",
        text: "Gelangt der Gesamtbestand an Zeichnungen und Kalkulationsgrundlagen zu einem Wettbewerber, ist die Existenz bedroht. Unbemerkt geänderte Maße oder Druckangaben können bei Hydraulikzylindern zu Unfällen führen.",
        loesung: "hoch",
        begruendung: "Existenzbedrohende finanzielle Auswirkungen und mögliche Beeinträchtigung der persönlichen Unversehrtheit – hoch. Damit ist eine explizite Risikobetrachtung erforderlich." }
    ],

    /* 2.11 Wann ist eine explizite Risikobetrachtung nötig? */
    risikoAusloeser: [
      { id: "R1", titel: "GP3 Konstruktion und Kalkulation hat bei Vertraulichkeit und Integrität hohen Schutzbedarf", loesung: "ja",
        begruendung: "Hoher Schutzbedarf bei mindestens einem Schutzziel löst eine Risikobetrachtung aus (Mindestkriterium 32)." },
      { id: "R2", titel: "GP1 Auftragsabwicklung hat durchgehend normalen Schutzbedarf", loesung: "nein",
        begruendung: "Dem Anwenderkatalog liegt bereits eine allgemeine Risikobetrachtung des BSI zugrunde (implizit)." },
      { id: "R3", titel: "Der Hydraulik-Prüfstand mit eigener Steuersoftware passt zu keiner Zielobjektkategorie ausreichend", loesung: "ja",
        begruendung: "Ein relevantes Asset, das die Zielobjektkategorien nicht hinreichend abdecken, löst eine Risikobetrachtung aus (Mindestkriterium 33)." },
      { id: "R4", titel: "Eine anwendbare SOLLTE-Anforderung wird auf absehbare Zeit nicht erfüllt", loesung: "ja",
        begruendung: "Dauerhafte Nichterfüllung einer SOLLTE-Anforderung löst eine Risikobetrachtung aus (Mindestkriterium 34)." },
      { id: "R5", titel: "Eine MUSS-Anforderung ist nicht erfüllt; die IT-Leitung möchte das Risiko lieber bewerten als umsetzen", loesung: "nein",
        begruendung: "MUSS-Anforderungen sind verpflichtend. Eine Risikobetrachtung kann ihre Erfüllung nicht ersetzen, Risikoakzeptanz ist nicht möglich – es braucht Maßnahmen." }
    ],

    /* Ergebnis: Entscheidungsvorlagen und Festlegungen */
    anwendungsbereich:
      "Verwaltung am Standort mit Auftragsabwicklung, Personalabrechnung sowie Konstruktion und Kalkulation, einschließlich der dafür genutzten Anwendungen, IT-Systeme und Räume. " +
      "Ausgeschlossen: die Fertigungssteuerung in der Halle; ihre Netzanbindung und der Lohnabrechnungsdienstleister sind als Schnittstellen beschrieben.",
    freigaben: [
      "Anwendungsbereich des ISMS",
      "Schutzbedarf der Geschäftsprozesse: GP1 normal, GP2 normal, GP3 hoch",
      "Reihenfolge: zuerst GP3 als wichtigster Prozess der höchsten Kategorie, danach GP1 und GP2",
      "Ressourcen: ISB mit einem Fünftel der Arbeitszeit, externes Budget für die Risikobetrachtung",
      "Informationssicherheitsleitlinie",
      "Rahmen der Risikobetrachtung: Verfahren, Rollen, Kriterien, Risikoappetit und Akzeptanzkriterien"
    ],
    ziele: [
      "Bis Ende des Jahres sind 100 % der Fernzugänge mit Mehr-Faktor-Anmeldung abgesichert.",
      "Kritische Sicherheitsupdates werden auf Servern innerhalb von 14 Tagen installiert.",
      "Alle Beschäftigten nehmen jährlich an einer Sensibilisierung teil; die Klickrate bei Phishing-Tests sinkt unter 5 %."
    ]
  }
  ,

  /* Hierarchie der Zielobjektkategorien (Ausschnitt, nach Stand-der-Technik-Bibliothek; Elternknoten in "eltern") */
  zok: [
    { name: "Standorte" }, { name: "Gebäude", eltern: "Standorte" }, { name: "Räume", eltern: "Standorte" },
    { name: "Archiv", eltern: "Räume" }, { name: "Räume für technische Infrastruktur", eltern: "Räume" },
    { name: "Serverräume", eltern: "Räume für technische Infrastruktur" },
    { name: "Nutzende" }, { name: "Mitarbeitende", eltern: "Nutzende" }, { name: "Administrierende", eltern: "Mitarbeitende" },
    { name: "Führungskräfte", eltern: "Mitarbeitende" }, { name: "Institutionsleitung", eltern: "Führungskräfte" },
    { name: "Netze" }, { name: "Externe Netzanschlüsse", eltern: "Netze" }, { name: "Interne Netzsegmente", eltern: "Netze" },
    { name: "WLANs", eltern: "Interne Netzsegmente" },
    { name: "IT-Systeme" }, { name: "Hostsysteme", eltern: "IT-Systeme" }, { name: "Mobile Endgeräte", eltern: "IT-Systeme" },
    { name: "Informationen" }, { name: "Daten", eltern: "Informationen" },
    { name: "Einkäufe" }, { name: "Dienstleistungen", eltern: "Einkäufe" }, { name: "Outsourcing", eltern: "Dienstleistungen" },
    { name: "Cloud-Dienste", eltern: "Outsourcing" }, { name: "IT-Produkte", eltern: "Einkäufe" },
    { name: "Anwendungen" }, { name: "Dateiserver", eltern: "Anwendungen" }, { name: "Verzeichnisdienste", eltern: "Anwendungen" },
    { name: "Virtualisierungslösungen", eltern: "Anwendungen" }, { name: "Interpersonelle Kommunikation", eltern: "Anwendungen" },
    { name: "E-Mail", eltern: "Interpersonelle Kommunikation" }, { name: "Office-Anwendungen", eltern: "Anwendungen" }
  ],

  ps2: {
    ausgangslage:
      "Die Geschäftsführung hat entschieden, mit GP3 Konstruktion und Kalkulation (Schutzbedarf hoch) zu beginnen. Der Anwendungsbereich aus PS1 umfasst die gesamte Verwaltung; " +
      "als erster Informationsverbund wird die abgeschottete Konstruktionsumgebung betrachtet, die Brandtwerk für die Kronjuwelen eingerichtet hat.",

    /* 3.2 Welche Abhängigkeiten müssen dokumentiert werden? */
    abhaengigkeiten: [
      { id: "D1", titel: "Das PDM-System läuft auf dem PDM-Server", loesung: "immer", begruendung: "Abhängigkeit zwischen Anwendung und IT-System – auch bei normalem Schutzbedarf Pflicht." },
      { id: "D2", titel: "Der PDM-Server steht im Serverraum", loesung: "immer", begruendung: "Abhängigkeit zwischen IT-System und Raum – auch bei normalem Schutzbedarf Pflicht." },
      { id: "D3", titel: "Die Konstruktionsarbeitsplätze stehen im Konstruktionsbüro", loesung: "immer", begruendung: "IT-System und Raum – immer zu dokumentieren." },
      { id: "D4", titel: "GP3 nutzt das PDM-System", loesung: "hoch", begruendung: "Zugehörigkeit und Abhängigkeit der Assets zum Geschäftsprozess sind nur bei hohem Schutzbedarf zu dokumentieren – sie tragen die Risikobetrachtung entlang des Ressourcenpfads." },
      { id: "D5", titel: "Die Kalkulationsgrundlagen werden im PDM-System verarbeitet und gespeichert", loesung: "hoch", begruendung: "Bei normalem Schutzbedarf sind nur die Abhängigkeiten Anwendung–IT-System und IT-System–Raum Pflicht. Der Bezug der Informationen zum Geschäftsprozess gehört zur Dokumentation bei hohem Schutzbedarf." }
    ],

    /* 3.4.2 Assets der Konstruktionsumgebung und ihre (spezifischste) Zielobjektkategorie */
    assets: [
      { id: "A5", titel: "PDM-System (Konstruktions- und Kalkulationsarchiv)", loesung: "Anwendungen", begruendung: "Software, die fachliche Funktionen zur Verwaltung von Informationen bereitstellt; eine spezifischere Kategorie gibt es nicht." },
      { id: "S5", titel: "PDM-Server", loesung: "Hostsysteme", begruendung: "Stellt anderen IT-Systemen Dienste bereit; erbt die Anforderungen der IT-Systeme." },
      { id: "N1", titel: "Firewall", loesung: "Hostsysteme", begruendung: "Die Definition nennt Firewalls ausdrücklich als Beispiel für Hostsysteme." },
      { id: "C4", titel: "Konstruktionsarbeitsplätze (stationäre Windows-Clients)", loesung: "IT-Systeme", begruendung: "Stationäre Clients haben keine eigene Unterkategorie; sie sind IT-Systeme." },
      { id: "R5", titel: "Konstruktionsbüro", loesung: "Räume", begruendung: "Raum mit Arbeitsplätzen im Informationsverbund." },
      { id: "R1", titel: "Serverraum", loesung: "Serverräume", begruendung: "Raum für technische Infrastruktur, vorwiegend für Server – erbt Räume für technische Infrastruktur, Räume und Standorte." },
      { id: "I1", titel: "Konstruktionszeichnungen und Kalkulationsgrundlagen", loesung: "Daten", begruendung: "Schützenswerte Informationen, die automatisiert verarbeitet werden." },
      { id: "K4", titel: "Netzsegment der Konstruktionsumgebung", loesung: "Interne Netzsegmente", begruendung: "Segmentiertes LAN innerhalb des Informationsverbunds." },
      { id: "P1", titel: "Administratoren der Konstruktionsumgebung", loesung: "Administrierende", begruendung: "Mitarbeitende, die mit der Administration beauftragt sind; erben Mitarbeitende und Nutzende." },
      { id: "V1", titel: "Wartungsvertrag mit dem PDM-Hersteller", loesung: "Dienstleistungen", begruendung: "Eingekaufte Leistung im Zusammenhang mit Informationen der Institution – kein Outsourcing, weil kein substanzieller Teil des Prozesses ausgelagert wird." }
    ],

    /* 3.4.2 Vererbung am Beispiel Serverraum */
    vererbungAsset: "R1",
    vererbung: [
      { id: "Z1", titel: "Standorte", loesung: "ja" },
      { id: "Z2", titel: "Gebäude", loesung: "nein" },
      { id: "Z3", titel: "Räume", loesung: "ja" },
      { id: "Z4", titel: "Archiv", loesung: "nein" },
      { id: "Z5", titel: "Räume für technische Infrastruktur", loesung: "ja" },
      { id: "Z6", titel: "Serverräume", loesung: "ja" }
    ],

    /* 3.4 Anforderungspaket: Anforderungen aus dem Anwenderkatalog GS++ (wörtlich, gekürzt nur um das Subjekt) */
    anforderungen: [
      { id: "GC.7.1.2", praktik: "Governance und Compliance", modal: "MUSS", niveau: "normal-SdT", zok: "–",
        text: "eine Einstufung des Schutzbedarfs der relevanten Geschäftsprozesse oder Informationen unter Berücksichtigung der Geschäftsziele und in Absprache mit der Institutionsleitung festlegen", loesung: "methodik",
        begruendung: "Methodik-Anforderung (Praktik Governance und Compliance): gilt verpflichtend für jeden Informationsverbund, ein individuelles Vorgehen ist nicht vorgesehen." },
      { id: "STM.2.1.3", praktik: "Strukturmodellierung", modal: "MUSS", niveau: "normal-SdT", zok: "–",
        text: "allen relevanten Assets eine oder mehrere Zielobjektkategorien zuweisen", loesung: "methodik",
        begruendung: "Methodik-Anforderung (Praktik Strukturmodellierung) – verpflichtend." },
      { id: "DET.5.10", praktik: "Detektion", modal: "SOLLTE", niveau: "normal-SdT", zok: "–",
        text: "ein zeitnahes Patchmanagement verankern", loesung: "ohne",
        begruendung: "Technische Praktik ohne Zielobjektkategorie – wird verpflichtend in das Anforderungspaket aufgenommen." },
      { id: "NOT.4.6", praktik: "Notfallplanung", modal: "SOLLTE", niveau: "normal-SdT", zok: "–",
        text: "eine geschützte Aufbewahrung von Datensicherungen verankern", loesung: "ohne",
        begruendung: "Ohne Zielobjektkategorie – verpflichtend im Paket." },
      { id: "GEB.6.2.1", praktik: "Gebäudemanagement", modal: "SOLLTE", niveau: "normal-SdT", zok: "Hostsysteme",
        text: "diese ausschließlich in Serverräumen platzieren", loesung: "zok",
        begruendung: "Gilt für PDM-Server und Firewall, weil ihnen die Kategorie Hostsysteme zugeordnet ist." },
      { id: "KONF.2.3", praktik: "Konfiguration", modal: "SOLLTE", niveau: "normal-SdT", zok: "IT-Systeme",
        text: "die Änderung von Default-Zugangsdaten ausführen", loesung: "zok",
        begruendung: "Gilt für die Arbeitsplätze und über die Vererbung auch für PDM-Server und Firewall (Hostsysteme sind IT-Systeme)." },
      { id: "NOT.4.16.1", praktik: "Notfallplanung", modal: "SOLLTE", niveau: "normal-SdT", zok: "Daten",
        text: "die Wiederherstellung mindestens anhand von repräsentativen Stichproben [regelmäßig] überprüfen", loesung: "zok",
        begruendung: "Gilt über die Kategorie Daten für die Konstruktions- und Kalkulationsdaten; [regelmäßig] ist ein Parameter." },
      { id: "KONF.11.8", praktik: "Konfiguration", modal: "KANN", niveau: "erhöht", zok: "Anwendungen",
        text: "schützenswerte Daten bei der Speicherung (at-rest) verschlüsseln", loesung: "kann",
        begruendung: "Sicherheitsniveau „erhöht“ mit KANN – optional; bei GP3 mit hohem Schutzbedarf ein Kandidat für die Risikobetrachtung." },
      { id: "DET.4.5", praktik: "Detektion", modal: "KANN", niveau: "erhöht", zok: "–",
        text: "unerwünschte Datenabflüsse überwachen", loesung: "kann",
        begruendung: "Optional (erhöht); kann in der Risikobetrachtung zur Offenlegung der Kronjuwelen herangezogen werden." },
      { id: "ARCH.3.4", praktik: "Architektur", modal: "SOLLTE", niveau: "normal-SdT", zok: "WLANs",
        text: "die Netzanbindung [nach einem anerkannten Standard] verschlüsseln", loesung: "nicht",
        begruendung: "Die Konstruktionsumgebung hat kein WLAN – kein Asset ist der Kategorie WLANs zugeordnet, die Anforderung kommt nicht ins Paket." }
    ],

    /* 3.5 Gestaltungsentscheidungen: Parameter, die Brandtwerk festlegt */
    parameter: [
      { id: "BER.3.12", text: "Sperre bei Inaktivität nach [einer Frist] aktivieren", zok: "IT-Systeme", wert: "10 Minuten" },
      { id: "NOT.4.2", text: "Datensicherung der IT-Systeme [regelmäßig] ausführen", zok: "IT-Systeme", wert: "täglich vollständig, mit Wochen- und Monatsbändern" },
      { id: "NOT.4.16.1", text: "Wiederherstellung anhand von Stichproben [regelmäßig] überprüfen", zok: "Daten", wert: "halbjährlich" },
      { id: "DET.3.2", text: "Sicherheitsrelevante Ereignisse mindestens für [eine bestimmte Frist] protokollieren", zok: "IT-Systeme", wert: "90 Tage" }
    ]
  }
  ,

  ps3: {
    ausgangslage:
      "Das Anforderungspaket für die Konstruktionsumgebung steht. Der ISB ermittelt den Umsetzungsstatus mit Interviews, Dokumentenprüfung und einer automatisierten Konfigurationsprüfung der Clients.",

    /* 4.1.1 Umsetzungsstatus */
    status: [
      { id: "GC.7.1.2", modal: "MUSS", zok: "–", titel: "Einstufung des Schutzbedarfs der Geschäftsprozesse festlegen",
        text: "Der Schutzbedarf von GP1–GP3 ist dokumentiert und von der Geschäftsführung freigegeben (Protokoll der Sitzung liegt vor).",
        loesung: "erfuellt", begruendung: "Festlegung und Freigabe sind nachgewiesen." },
      { id: "GEB.6.2.1", modal: "SOLLTE", zok: "Hostsysteme", titel: "Hostsysteme ausschließlich in Serverräumen platzieren",
        text: "Begehung: PDM-Server und Firewall stehen im Serverraum R1.",
        loesung: "erfuellt", begruendung: "Durch Begehung bestätigt." },
      { id: "KONF.2.3", modal: "SOLLTE", zok: "IT-Systeme", titel: "Änderung von Default-Zugangsdaten ausführen",
        text: "Die automatisierte Konfigurationsprüfung findet auf keinem der acht Systeme ein Standardkennwort.",
        loesung: "erfuellt", begruendung: "Technisch geprüft; Werkzeug, Zeitpunkt und Ergebnis werden dokumentiert." },
      { id: "NOT.4.16.1", modal: "SOLLTE", zok: "Daten", titel: "Wiederherstellung anhand von Stichproben [halbjährlich] überprüfen",
        text: "Administrator: „Die Bänder laufen jede Nacht. Eine Rücksicherung haben wir noch nie getestet.“",
        loesung: "nicht", begruendung: "Ohne Test keine Erfüllung – Grundschutz++ kennt keinen Status „teilweise“." },
      { id: "DET.5.10", modal: "SOLLTE", zok: "–", titel: "Ein zeitnahes Patchmanagement verankern",
        text: "Die Clients patchen automatisch; der PDM-Server wurde seit vier Monaten nicht aktualisiert, ein Verfahren gibt es nicht.",
        loesung: "nicht", begruendung: "Ein Teil ist umgesetzt, die Anforderung als Ganzes nicht – der Status ist „nicht erfüllt“." },
      { id: "BER.3.12", modal: "SOLLTE", zok: "IT-Systeme", titel: "Sperre bei Inaktivität nach [10 Minuten] aktivieren",
        text: "Die Konfigurationsprüfung zeigt: Die Konstruktionsarbeitsplätze sperren sich erst nach 30 Minuten.",
        loesung: "nicht", begruendung: "Der festgelegte Parameter (10 Minuten) wird nicht eingehalten." },
      { id: "KONF.3.3", modal: "SOLLTE", zok: "IT-Systeme", titel: "Bei Mobilfunkanschluss eine SIM-PIN aktivieren",
        text: "Keines der Systeme in der Konstruktionsumgebung hat einen Mobilfunkanschluss.",
        loesung: "na", begruendung: "Die zugrunde liegende Komponente existiert nicht im Informationsverbund – „nicht anwendbar“, mit dokumentierter Begründung." }
    ],

    /* 4.1.2 Bewertung fehlender Umsetzungen */
    bewertung: [
      { id: "NOT.4.16.1", modal: "SOLLTE", titel: "Wiederherstellung testen",
        text: "Der erste Wiederherstellungstest ist für Februar eingeplant und mit Termin im Umsetzungsplan.",
        loesung: "temporaer", begruendung: "Erfüllung ist vorgesehen und absehbar: temporäre Nichterfüllung mit stichhaltiger Begründung. Das noch nicht mitigierte Risiko wird der Geschäftsführung mitgeteilt, die es bis dahin trägt." },
      { id: "DET.5.10", modal: "SOLLTE", titel: "Zeitnahes Patchmanagement",
        text: "Ein Patchprozess mit monatlichem Wartungsfenster wird bis Ende März eingeführt.",
        loesung: "temporaer", begruendung: "Temporär – keine Risikobetrachtung, aber Mitteilung des Risikos an die Leitung." },
      { id: "BER.3.12", modal: "SOLLTE", titel: "Sperre bei Inaktivität nach 10 Minuten",
        text: "Die CAD-Software verliert bei der Bildschirmsperre die Verbindung zum Lizenzserver und bricht Berechnungen ab. Der Hersteller plant keine Abhilfe; die Sperre bleibt auf Dauer bei 30 Minuten.",
        loesung: "dauerhaft", begruendung: "Auf absehbare Zeit keine Erfüllung: dauerhafte Nichterfüllung – Risikobetrachtung (Mindestkriterium 34), Restrisiko zur Freigabe an die Leitung (Mindestkriterium 30)." },
      { id: "GC.9.1.1.2", modal: "MUSS", titel: "Stellvertreterregelungen für alle relevanten Rollen im ISMS zuweisen",
        text: "Für den ISB gibt es keine Vertretung. Die IT-Leitung schlägt vor, das Risiko zu bewerten und zu akzeptieren.",
        loesung: "massnahme", begruendung: "MUSS-Anforderungen sind verpflichtend. Eine Risikobetrachtung ersetzt ihre Erfüllung nicht, Akzeptanz oder Ausnahme ist nicht möglich – eine Vertretung muss benannt werden." },
      { id: "UMS.4.1", modal: "MUSS", titel: "Ein realistisches Zieldatum für nicht umgesetzte Anforderungen festlegen",
        text: "Im Umsetzungsplan fehlen bei mehreren Maßnahmen die Zieldaten.",
        loesung: "massnahme", begruendung: "MUSS – die Zieldaten werden nachgetragen." },
      { id: "KONF.11.8", modal: "KANN", titel: "Schützenswerte Daten bei der Speicherung verschlüsseln",
        text: "Das PDM-System speichert die Daten unverschlüsselt.",
        loesung: "optional", begruendung: "KANN-Anforderungen sind optional und müssen nicht berücksichtigt werden. Wegen des hohen Schutzbedarfs von GP3 wird die Verschlüsselung aber in der Risikobetrachtung geprüft." }
    ],

    /* 4.2 Risikobetrachtung (Teil 2) */
    risikoRahmen:
      "Die Geschäftsführung hat in PS1 Verfahren, Kriterien, Risikoappetit und Akzeptanzkriterien autorisiert (MK 1–9). Akzeptabel ist ein Risiko bis zum Niveau „mittel“. " +
      "Risikoeigentümerin für GP3 ist die Leiterin Konstruktion als Geschäftsprozesseigentümerin. Auslöser der Risikobetrachtung: hoher Schutzbedarf von GP3 (MK 32) und die dauerhafte Nichterfüllung von BER.3.12 (MK 34).",
    risiken: [
      { id: "RI-1", objekt: "GP3", schutzziele: "V", gefaehrdungen: "G 0.14, G 0.19", niveau: "hoch",
        titel: "Abfluss von Konstruktionsdaten aus der unverschlüsselten PDM-Datenbank",
        text: "Ein Angreifer mit Zugriff auf den PDM-Server könnte Zeichnungen und Kalkulationen kopieren. Ein Abfluss könnte Folgeaufträge bis 300.000 € kosten. Niveau „hoch“ – über den Akzeptanzkriterien.",
        loesung: "reduktion", massnahmen: ["M-05"],
        begruendung: "Das Risiko liegt über den Akzeptanzkriterien und lässt sich mit vertretbarem Aufwand senken: Die KANN-Anforderung KONF.11.8 (Verschlüsselung) wird ins Anforderungspaket aufgenommen." },
      { id: "RI-2", objekt: "Konstruktionsarbeitsplätze (kritisches Asset)", schutzziele: "V, I", gefaehrdungen: "G 0.30", niveau: "mittel",
        titel: "Nutzung eines ungesperrten Arbeitsplatzes durch Unbefugte",
        text: "Folge der dauerhaften Nichterfüllung von BER.3.12: Die Sperre greift erst nach 30 Minuten. Besucher und Reinigungskräfte haben tagsüber Zugang zum Konstruktionsbüro.",
        loesung: "reduktion", massnahmen: ["M-04"],
        begruendung: "Ersatzmaßnahmen senken das Risiko: Zutritt zum Konstruktionsbüro nur für Berechtigte, Besucher in Begleitung, manuelles Sperren wird geschult. Das Restrisiko autorisiert die Geschäftsführung (MK 30)." },
      { id: "RI-3", objekt: "GP3", schutzziele: "V", gefaehrdungen: "G 0.19, G 0.20", niveau: "hoch",
        titel: "Hochladen von Zeichnungen in ein KI-Werkzeug eines Online-Anbieters",
        text: "Zwei Konstrukteure testen ein frei verfügbares KI-Werkzeug, in das sie Zeichnungen hochladen. Der fachliche Nutzen ist gering, die Nutzungsbedingungen erlauben dem Anbieter die Auswertung.",
        loesung: "vermeidung", massnahmen: ["M-06"],
        begruendung: "Die risikobehaftete Tätigkeit wird eingestellt – das ist Risikovermeidung. Bei geringem Nutzen ist das die naheliegende Option." },
      { id: "RI-4", objekt: "GP3", schutzziele: "I", gefaehrdungen: "G 0.39, G 0.45", niveau: "mittel",
        titel: "Finanzielle Folgen eines Ransomware-Angriffs auf die Konstruktionsumgebung",
        text: "Nach Umsetzung des Anforderungspakets bleiben hohe Kosten für Wiederherstellung und Lieferverzug möglich. Die Geschäftsführung schließt eine Cyberversicherung ab, die diese Kosten übernimmt.",
        loesung: "transfer", massnahmen: ["M-07"],
        begruendung: "Die finanziellen Folgen werden auf einen Dritten verlagert – Risikotransfer. Die technischen Anforderungen bleiben davon unberührt." },
      { id: "RI-5", objekt: "GP3", schutzziele: "V, I", gefaehrdungen: "G 0.1", niveau: "niedrig",
        titel: "Brand vernichtet Papierausdrucke im Konstruktionsbüro",
        text: "Ausdrucke sind nur Arbeitskopien; alle Daten liegen im gesicherten PDM-System. Niveau „niedrig“ – innerhalb der Akzeptanzkriterien.",
        loesung: "akzeptanz", massnahmen: [],
        begruendung: "Das Risiko erfüllt die Akzeptanzkriterien und wird akzeptiert. Akzeptierte Risiken werden dokumentiert (MK 29)." }
    ],

    /* 4.3–4.5 Umsetzungsplanung */
    plan: [
      { id: "M-01", massnahme: "Vertretung des ISB benennen und einarbeiten", anforderungen: "GC.9.1.1.2", risiko: "–",
        zustaendig: "Geschäftsführung", pruefer: "ISB", termin: "31.01.",
        loesung: "ok", begruendung: "Anforderung, Termin sowie zuständige und prüfende Person sind festgehalten." },
      { id: "M-02", massnahme: "Patchprozess mit monatlichem Wartungsfenster einführen", anforderungen: "DET.5.10", risiko: "–",
        zustaendig: "IT-Administration", pruefer: "ISB", termin: "„sobald Zeit ist“",
        loesung: "termin", begruendung: "Für jede Maßnahme ist ein Datum festzuhalten (4.3); UMS.4.1 verlangt ein realistisches Zieldatum. Ende März war zugesagt." },
      { id: "M-03", massnahme: "Halbjährlichen Wiederherstellungstest durchführen", anforderungen: "NOT.4.16.1", risiko: "–",
        zustaendig: "Administrator", pruefer: "Administrator", termin: "28.02.",
        loesung: "konflikt", begruendung: "Wer umsetzt, verfolgt nicht zugleich den Fortschritt – der Interessenkonflikt ist durch die Rollenverteilung zu verhindern (4.5). Prüfen sollte der ISB." },
      { id: "M-04", massnahme: "Zutrittsregelung Konstruktionsbüro, Begleitpflicht für Besucher, Schulung manuelles Sperren", anforderungen: "–", risiko: "–",
        zustaendig: "Leiterin Konstruktion", pruefer: "ISB", termin: "15.03.",
        loesung: "verknuepfung", begruendung: "Die Maßnahme behandelt RI-2 aus der dauerhaften Nichterfüllung von BER.3.12. Für jede Anforderung muss erkennbar sein, welche Maßnahme ihr zugeordnet ist; die Zuordnung zu Risiken ist zu dokumentieren (MK 25)." },
      { id: "M-05", massnahme: "Datenbankverschlüsselung des PDM-Systems aktivieren", anforderungen: "KONF.11.8", risiko: "RI-1",
        zustaendig: "IT-Dienstleister", pruefer: "ISB", termin: "30.04.",
        loesung: "ok", begruendung: "Vollständig – inklusive Verweis auf das behandelte Risiko." },
      { id: "M-06", massnahme: "Nutzung des KI-Werkzeugs untersagen, Zugriff am Proxy sperren", anforderungen: "–", risiko: "RI-3",
        zustaendig: "Leiterin Konstruktion", pruefer: "ISB", termin: "15.01.",
        loesung: "ok", begruendung: "Die Maßnahme ist dem Risiko RI-3 zugeordnet; Termin und Rollen sind festgelegt." },
      { id: "M-07", massnahme: "Cyberversicherung abschließen", anforderungen: "–", risiko: "RI-4",
        zustaendig: "Geschäftsführung", pruefer: "ISB", termin: "31.03.",
        loesung: "ok", begruendung: "Vollständig – der Transfer ist dem Risiko RI-4 zugeordnet." }
    ]
  }
  ,

  ps4: {
    ausgangslage:
      "Ein halbes Jahr nach Beginn der Umsetzung sind die Maßnahmen M-01 bis M-07 überwiegend abgeschlossen. Der ISB plant die Überwachung des ISMS für die Konstruktionsumgebung.",
    instrumente: [
      { id: "U1", titel: "Termintreue im Umsetzungsplan",
        text: "Quartalsweise ermittelt der ISB den Anteil der termingerecht abgeschlossenen Maßnahmen und legt die Kennzahl der Geschäftsführung vor.",
        loesung: "leistung", begruendung: "Leistungsbewertung (5.1): Sie zeigt den Fortschritt des ISMS und wird nachvollziehbar der Leitung vorgelegt. Die Kennzahlen kann die Institution frei gestalten." },
      { id: "U2", titel: "Stichprobe zum Wiederherstellungstest",
        text: "Eine Kollegin aus dem Qualitätsmanagement prüft im Mai nach Auditplan, ob M-03 wirksam umgesetzt ist, und sucht dabei nach Verbesserungspotenzial.",
        loesung: "audit", begruendung: "Internes Audit (5.2): Selbstkontrolle der Institution mit Fokus auf Verbesserungspotenziale. Eine Auditorin außerhalb der IT sichert die Unparteilichkeit." },
      { id: "U3", titel: "Jährliche Bewertung durch die Geschäftsführung",
        text: "Die Geschäftsführung prüft anhand des Managementberichts, ob das ISMS geeignet, angemessen und wirksam ist.",
        loesung: "management", begruendung: "Managementbewertung (5.3) – die Leitung übernimmt damit sichtbar Verantwortung für das ISMS." },
      { id: "U4", titel: "Kritische Schwachstelle im PDM-System",
        text: "Eine Herstellerwarnung meldet eine kritische Schwachstelle im PDM-System. Der ISB bewertet sie und nimmt sie in die Risikobetrachtung auf.",
        loesung: "monitoring", begruendung: "Monitoring (5.4): Pflichtverfahren für den Umgang mit Schwachstellen und ihre Berücksichtigung in der Risikobetrachtung." },
      { id: "U5", titel: "Schadprogramm-Meldung",
        text: "Der Virenschutz eines Konstruktionsrechners meldet ein Schadprogramm; die Meldung erreicht automatisch den ISB.",
        loesung: "monitoring", begruendung: "Monitoring (5.4): Pflichtverfahren zur Erkennung und Meldung von Sicherheitsvorfällen." },
      { id: "U6", titel: "Neuer Anwenderkatalog und neuer Cloud-Dienst",
        text: "Das BSI veröffentlicht eine neue Version des Anwenderkatalogs. Gleichzeitig führt die Konstruktion einen Cloud-Dienst für Simulationen ein. Der ISB prüft, ob das Anforderungspaket noch passt.",
        loesung: "validierung", begruendung: "Validierung der Anforderungen (5.5): Änderungen im Informationsverbund und in der Stand-der-Technik-Bibliothek führen zur Anpassung des Anforderungspakets." }
    ],
    monitoring: [
      "Verfahren zur Erkennung von Sicherheitsvorfällen",
      "Verfahren für den Umgang mit Schwachstellen und ihre Berücksichtigung in der Risikobetrachtung",
      "Verfahren für die Erfassung neu auftretender Bedrohungen und ihre Berücksichtigung in der Risikobetrachtung"
    ],
    /* 5.3 Managementbewertung */
    bericht: [
      { id: "MB1", titel: "Ergebnisse des internen Audits vom Mai", aspekt: "Ergebnisse von Audits", loesung: "pflicht",
        begruendung: "Ergebnisse von Audits sind ausdrücklich zu berücksichtigen." },
      { id: "MB2", titel: "Stand der Behandlung von RI-1 bis RI-5", aspekt: "Status der Risikobehandlung", loesung: "pflicht",
        begruendung: "Der Status der Risikobehandlung gehört in die Managementbewertung." },
      { id: "MB3", titel: "Schadprogramm-Fund auf einem Konstruktionsrechner", aspekt: "Sicherheitsvorfälle", loesung: "pflicht",
        begruendung: "Sicherheitsvorfälle sind zu berücksichtigen." },
      { id: "MB4", titel: "Stand der Cyberversicherung, die die Geschäftsführung beschlossen hat", aspekt: "Status früherer Managemententscheidungen", loesung: "pflicht",
        begruendung: "Der Status früherer Managemententscheidungen ist ein Pflichtaspekt." },
      { id: "MB5", titel: "Neuer Simulations-Cloud-Dienst und gestiegene Angriffe auf Lizenzserver", aspekt: "Änderung in der Institution oder in der Bedrohungslage", loesung: "pflicht",
        begruendung: "Änderungen in der Institution oder in der Bedrohungslage sind zu berücksichtigen." },
      { id: "MB6", titel: "Termintreue-Kennzahl aus der Leistungsbewertung", aspekt: "Ergebnisse der Leistungsbewertung des ISMS", loesung: "pflicht",
        begruendung: "Die Ergebnisse der Leistungsbewertung fließen ein." },
      { id: "MB7", titel: "Vollständige Konfigurationslisten aller Konstruktionsrechner", aspekt: "", loesung: "nein",
        begruendung: "Technische Detailnachweise gehören nicht in den Managementbericht. Die Leitung braucht verdichtete Aussagen." },
      { id: "MB8", titel: "Wortprotokolle der Interviews zum Umsetzungsstatus", aspekt: "", loesung: "nein",
        begruendung: "Arbeitsunterlagen des ISB. Der Bericht fasst nur deren Ergebnis zusammen." }
    ],
    berichtAspekte: ["Ergebnisse von Audits", "Ergebnisse der Leistungsbewertung des ISMS", "Sicherheitsvorfälle", "Status der Risikobehandlung",
      "Änderung in der Institution oder in der Bedrohungslage", "Status früherer Managemententscheidungen", "Regelmäßigkeit der Bewertung"]
  },

  ps5: {
    ausgangslage:
      "Das interne Audit stellt fest: Der für Februar geplante Wiederherstellungstest (M-03) hat nicht stattgefunden. Die Geschäftsführung beauftragt den ISB, die Abweichung aufzuarbeiten und die Verbesserung zu steuern.",
    ursachen: [
      { id: "UA1", titel: "Eine Rücksicherung des PDM-Systems ist weiterhin ungetestet.",
        loesung: "feststellung", begruendung: "Das ist die festgestellte Abweichung von NOT.4.16.1 und M-03 – noch keine Ursache." },
      { id: "UA2", titel: "Der Administrator war im Februar durch einen Serverumzug ausgelastet.",
        loesung: "unmittelbar", begruendung: "Unmittelbarer Anlass. Allein daran anzusetzen, würde die Abweichung beim nächsten Engpass wiederholen." },
      { id: "UA3", titel: "Bei der Umsetzungsplanung wurde für M-03 keine Arbeitszeit eingeplant und freigegeben.",
        loesung: "grund", begruendung: "Zugrunde liegende Ursache: Die Ressourcen wurden nicht bereitgestellt (4.4). Hier setzt die Korrektur an." },
      { id: "UA4", titel: "Die Fortschrittsverfolgung kannte keinen Eskalationspfad für verzögerte Maßnahmen.",
        loesung: "grund", begruendung: "Systemische Schwäche im ISMS: 4.5 sieht Eskalationspfade vor. Die Verzögerung blieb deshalb bis zum Audit unbemerkt." }
    ],
    schritte: [
      { id: "V1", titel: "Gleiche Ursache bei anderen Maßnahmen?",
        text: "Der ISB prüft, ob auch für M-02 (Patchprozess) keine Arbeitszeit eingeplant ist.",
        loesung: "nk", begruendung: "Teil der Überprüfung von Nicht-Konformitäten (6.1): Bestehen ähnliche Abweichungen in anderen Bereichen?" },
      { id: "V2", titel: "Vorschlag aus der Konstruktion",
        text: "Konstrukteure schlagen vor, Zeichnungen an Kunden künftig über das vorhandene Kundenportal statt per E-Mail auszutauschen.",
        loesung: "potenzial", begruendung: "Verbesserungspotenzial aus Vorschlägen der Mitarbeitenden (6.2); zu bewerten nach Risikoreduktion, Aufwand und Synergien." },
      { id: "V3", titel: "Angriffe auf Lizenzserver nehmen zu",
        text: "Die Bewertung der Bedrohungslage zeigt gezielte Angriffe auf Lizenzserver von CAD-Herstellern.",
        loesung: "potenzial", begruendung: "Die Bewertung der Bedrohungslage liefert Verbesserungspotenzial (6.2). Sie wird in der Risikobetrachtung berücksichtigt und löst dort einen neuen Zyklus aus." },
      { id: "V4", titel: "Priorisieren und einplanen",
        text: "Der ISB ordnet die Korrekturen nach Quick-Wins und verfügbaren Ressourcen und übernimmt sie mit Termin in den Umsetzungsplan.",
        loesung: "plan", begruendung: "Korrektur- und Verbesserungsplan (6.3) – er wird in den Umsetzungsplan aufgenommen." },
      { id: "V5", titel: "Wirkt die Zutrittsregelung?",
        text: "Drei Monate nach M-04 prüft der ISB in zehn Stichproben, ob Arbeitsplätze unbeaufsichtigt und ungesperrt sind. Kriterium: kein Fund.",
        loesung: "evaluation", begruendung: "Evaluation (6.4): messbares Wirksamkeitskriterium, gezielte Prüfung nach der Umsetzung, Ergebnis dokumentieren." }
    ],
    plan: [
      { id: "K-01", massnahme: "Wiederherstellungstest nachholen, Arbeitszeit fest einplanen", bezug: "M-03, NOT.4.16.1", ursache: "UA3", termin: "30.06.", zustaendig: "IT-Administration", pruefer: "ISB" },
      { id: "K-02", massnahme: "Eskalationspfad in der Fortschrittsverfolgung festlegen: Verzug > 2 Wochen an die Geschäftsführung", bezug: "Kap. 4.5", ursache: "UA4", termin: "15.06.", zustaendig: "ISB", pruefer: "Geschäftsführung" },
      { id: "K-03", massnahme: "Zeichnungsaustausch über das Kundenportal einführen", bezug: "V2", ursache: "", termin: "30.09.", zustaendig: "Leiterin Konstruktion", pruefer: "ISB" },
      { id: "K-04", massnahme: "Risikobetrachtung um Angriffe auf den Lizenzserver ergänzen", bezug: "V3, RI-2", ursache: "", termin: "31.07.", zustaendig: "ISB", pruefer: "Leiterin Konstruktion" }
    ]
  }
};

GS.inhalte = GS.inhalte || {};

GS.inhalte.gsppPs1 = {
  ziel:
    "Der erste Prozessschritt schafft die organisatorischen und rechtlichen Grundlagen des ISMS und ein gemeinsames Verständnis seines Zwecks. " +
    "Die Institutionsleitung legt fest, welche Bereiche das ISMS abdeckt. Der Schritt entspricht den Kapiteln 4 und 5 der ISO/IEC 27001.",
  vorgehen: [
    { titel: "Kontext feststellen", text: "Externe Faktoren (Geopolitik, Recht, Technik, Wirtschaft, Gesellschaft, Umwelt) und interne Faktoren (Strategie, Struktur, Prozesse, IT, Kultur, Ressourcen) knapp festhalten." },
    { titel: "Compliance einbinden", text: "Gesetze, Verträge und interne Regelwerke analysieren; die Pflichten fließen später ins Anforderungspaket." },
    { titel: "Anwendungsbereich festlegen", text: "Geschäftsprozesse vollständig, Institutionseinheiten, Standorte, Anwendungen, IT-Systeme; Ausschlüsse benennen." },
    { titel: "Interessierte Parteien", text: "Interne und externe Stakeholder und ihre Erwartungen ermitteln; mit der Leitung festlegen, welche Verpflichtungen ins ISMS eingehen." },
    { titel: "Geschäftsprozesse und Schutzbedarf", text: "Prozesse identifizieren und dokumentieren; Schutzbedarf je Prozess mit den Kategorien normal und hoch." },
    { titel: "Leitlinie, Organisation, Kommunikation", text: "Leitlinie mit messbaren Zielen, Rollen ohne Interessenkonflikte, Kommunikation und Dokumentenlenkung." },
    { titel: "Freigaben und Risikorahmen", text: "Die Leitung gibt Anwendungsbereich, Schutzbedarf, Reihenfolge, Ressourcen und Leitlinie frei und autorisiert den Rahmen der Risikobetrachtung." }
  ],
  praxistipps: [
    "Mit dem wichtigsten Geschäftsprozess aus der höchsten Schutzbedarfskategorie beginnen – nach und nach folgen alle Prozesse des Anwendungsbereichs.",
    "Prozesse so einfach wie möglich und so genau wie nötig dokumentieren: Kennung, Name, Verantwortliche, Kurzbeschreibung, wesentliche Anwendungen.",
    "Eigene Schutzbedarfskategorien sind erlaubt, müssen aber auf normal und hoch abgebildet werden."
  ],
  quiz: [
    {
      frage: "Wie viele Schutzbedarfskategorien gibt Grundschutz++ vor?",
      optionen: ["Eine", "Zwei: normal und hoch", "Drei: normal, hoch, sehr hoch", "Vier"],
      richtig: 1,
      erklaerung: "Normal steht für begrenzte, überschaubare Auswirkungen, hoch für möglicherweise beträchtliche."
    },
    {
      frage: "Wofür wird der Schutzbedarf in Grundschutz++ zuerst festgestellt?",
      optionen: ["Für jedes IT-System", "Für jeden Raum", "Für jeden Geschäftsprozess, anhand der verarbeiteten Informationen", "Für jede Anwendung"],
      richtig: 2,
      erklaerung: "Geschäftsprozesse sind die Grundlage für Schutzbedarf, Assets und Risikobetrachtung."
    },
    {
      frage: "Mit welchem Geschäftsprozess beginnt die erstmalige Umsetzung?",
      optionen: ["Mit dem einfachsten", "Mit dem wichtigsten Prozess aus der höchsten Schutzbedarfskategorie", "Mit der Personalabrechnung", "Mit allen gleichzeitig"],
      richtig: 1,
      erklaerung: "Bei mehreren Kandidaten wählt die Institutionsleitung den wichtigsten aus."
    },
    {
      frage: "Kann die Institutionsleitung die Verantwortung für das ISMS delegieren?",
      optionen: ["Ja, an den ISB", "Ja, an die IT-Leitung", "Nein, die Verantwortung bleibt bei ihr", "Nur bei normalem Schutzbedarf"],
      richtig: 2,
      erklaerung: "Sie trägt die relevanten Entscheidungen und gibt sie frei."
    }
  ]
};

GS.inhalte.gsppPs2 = {
  ziel:
    "In der Anforderungsanalyse wird der Informationsverbund abgegrenzt, seine Assets werden erfasst und Zielobjektkategorien zugeordnet. Daraus entsteht das " +
    "individuelle Anforderungspaket – die Ausgangslage für die Realisierung. Der Schritt entspricht den Kapiteln 6 und 10 der ISO/IEC 27001.",
  vorgehen: [
    { titel: "Informationsverbund abgrenzen", text: "Der Anwendungsbereich legt den formalen Rahmen fest; der Informationsverbund ist seine inhaltlich-technische Abbildung. Ein Anwendungsbereich kann mehrere Verbünde enthalten." },
    { titel: "Assets erfassen", text: "Organisatorisch, technisch, infrastrukturell, Outsourcing: Welche Assets braucht der Geschäftsprozess? Reihenfolge nach dem Schutzbedarf, Gruppierung ähnlicher Assets erlaubt." },
    { titel: "Abhängigkeiten dokumentieren", text: "Immer: Anwendungen–IT-Systeme und IT-Systeme–Räume. Bei hohem Schutzbedarf zusätzlich die Zugehörigkeit der Assets zum Geschäftsprozess." },
    { titel: "Zielobjektkategorien zuordnen", text: "Jedem Asset mindestens eine Kategorie zuweisen – die übergeordneten Kategorien (Elternknoten) gehören automatisch dazu." },
    { titel: "Blaupausen auswählen", text: "Vorgefertigte Anforderungskataloge für bestimmte Szenarien mit festgelegten Parametern; Auswahl, Version und Anpassung dokumentieren." },
    { titel: "Anforderungspaket bilden", text: "Methodik-Anforderungen und Anforderungen ohne Kategorie verpflichtend, dazu die Anforderungen der zugeordneten Kategorien; Dubletten nur einmal; eigene Anforderungen ergänzen." },
    { titel: "Parameter festlegen", text: "Platzhalter wie [regelmäßig] werden mit konkreten Werten belegt, sofern keine Blaupause sie vorgibt." }
  ],
  praxistipps: [
    "Vorhandene Quellen nutzen: CMDB, Asset-Register, Netzpläne, Betriebshandbücher – Doppelarbeit vermeiden.",
    "Anforderungen der Elternknoten haben meist konzeptionellen Charakter („Verfahren verankern“) und werden in der Umsetzung vorgezogen.",
    "KANN-Anforderungen (Niveau erhöht) sind optional, liefern aber gute Ideen für die Risikobetrachtung bei hohem Schutzbedarf."
  ],
  quiz: [
    {
      frage: "Wie verhalten sich Anwendungsbereich und Informationsverbund zueinander?",
      optionen: ["Sie sind immer identisch", "Der Anwendungsbereich ist der formale Rahmen; er kann einen oder mehrere Informationsverbünde als technisch-inhaltliche Abbildung enthalten", "Der Informationsverbund ist größer als der Anwendungsbereich", "Der Informationsverbund betrifft nur Räume"],
      richtig: 1,
      erklaerung: "Brandtwerk beginnt mit dem Verbund der Konstruktionsumgebung innerhalb des Anwendungsbereichs Verwaltung."
    },
    {
      frage: "Einem Asset wird die Kategorie Serverräume zugeordnet. Welche Anforderungen gelten?",
      optionen: ["Nur die der Kategorie Serverräume", "Die der Serverräume und aller übergeordneten Kategorien bis Standorte", "Nur die der Kategorie Standorte", "Die aller Raumkategorien einschließlich Archiv"],
      richtig: 1,
      erklaerung: "Übergeordnete Kategorien werden mit zugeordnet; Geschwisterknoten wie Archiv nicht."
    },
    {
      frage: "Was ist eine Blaupause?",
      optionen: ["Ein Netzplan", "Ein vorgefertigter Anforderungskatalog für ein bestimmtes Anwendungsszenario, mit vorgegebenen Parametern", "Eine Vorlage für die Leitlinie", "Ein Auditbericht"],
      richtig: 1,
      erklaerung: "Blaupausen treffen eine Vorauswahl; reichen sie nicht aus, werden sie ergänzt."
    },
    {
      frage: "Wie werden KANN-Anforderungen mit dem Niveau „erhöht“ behandelt?",
      optionen: ["Sie sind verpflichtend", "Sie sind optional und können in der Risikobetrachtung herangezogen werden", "Sie ersetzen SOLLTE-Anforderungen", "Sie gelten nur für Cloud-Dienste"],
      richtig: 1,
      erklaerung: "Sie helfen, bei erhöhtem Risiko zusätzliche Maßnahmen zu finden."
    }
  ]
};

GS.inhalte.gsppPs3 = {
  ziel:
    "In der Realisierung wird das Anforderungspaket in einen Umsetzungsplan überführt. Den Ausgangspunkt bildet die Ermittlung des Umsetzungsstatus: Für jede Anforderung " +
    "wird festgestellt, ob sie erfüllt ist, und fehlende Umsetzungen werden nach ihrem Modalverb bewertet.",
  vorgehen: [
    { titel: "Status ermitteln", text: "Jede Anforderung vollständig prüfen – mit Interviews, Dokumentenprüfung, automatisierten Konfigurationsprüfungen oder Scans." },
    { titel: "Drei Status", text: "erfüllt, nicht erfüllt oder nicht anwendbar (funktional nicht erfüllbar oder Komponente nicht vorhanden; Begründung dokumentieren)." },
    { titel: "Fehlende Umsetzung bewerten", text: "Zuerst die Anforderungen mit Niveau normal-SdT. KANN: optional. SOLLTE: temporär oder dauerhaft nicht erfüllt. MUSS: Maßnahmen festlegen." },
    { titel: "Risiko an die Leitung", text: "Für eingeplante, noch nicht erfüllte Anforderungen das verbleibende Risiko der Leitung mitteilen; sie trägt es. Bei dauerhafter Nichterfüllung folgt eine Risikobetrachtung." },
    { titel: "Risikobetrachtung", text: "Auslöser: hoher Schutzbedarf (MK 32), nicht abgedeckte Assets (MK 33), dauerhaft nicht erfüllte SOLLTE-Anforderungen (MK 34). Risiken identifizieren, bewerten, behandeln und im Risikoregister führen." },
    { titel: "Umsetzungsplan", text: "Maßnahmen mit Anforderungen und Risiken verknüpfen, priorisieren, Zuständigkeiten und Fristen festlegen. Jede Maßnahme braucht mindestens Anforderung, Datum und dokumentierende bzw. prüfende Person." },
    { titel: "Freigaben", text: "Restrisiken autorisiert die Institutionsleitung (MK 30), die Umsetzungsplanung der Risikoeigentümer (MK 31). Das Vorgehen zu Zuständigkeiten und Fristen gibt die Leitung frei, weil sie die Ressourcen bereitstellt." }
  ],
  praxistipps: [
    "Es gibt kein „teilweise“: Ist ein Teil der Anforderung nicht umgesetzt, ist sie nicht erfüllt.",
    "Dauerhafte Nichterfüllung ist die Ausnahme. Häufen sich solche Fälle, wird der Stand der Technik insgesamt verfehlt – bei einer Zertifizierung droht eine erhebliche Abweichung.",
    "Automatisierte Prüfungen nachvollziehbar festhalten: Werkzeug, Zeitpunkt und Ergebnis.",
    "Den Risikoeigentümer nicht vergessen: Ohne andere Festlegung ist es der Geschäftsprozesseigentümer.",
    "Kap. 2.11 verlangt für eingeplante, noch nicht erfüllte SOLLTE-Anforderungen die Freigabe des Restrisikos durch die Leitung – die Mitteilung deshalb mit Kenntnisnahme und Freigabe dokumentieren.",
    "Zuständigkeiten und Fristen gleich im Ticketsystem führen – das erleichtert die Fortschrittsverfolgung und den Statusbericht an die Leitung."
  ],
  quiz: [
    {
      frage: "Welche Umsetzungsstatus kennt Grundschutz++?",
      optionen: ["ja, teilweise, nein, entbehrlich", "erfüllt, nicht erfüllt, nicht anwendbar", "grün, gelb, rot", "umgesetzt, geplant, entfällt"],
      richtig: 1,
      erklaerung: "Im Unterschied zum IT-Grundschutz-Check nach 200-2 gibt es kein „teilweise“."
    },
    {
      frage: "Eine MUSS-Anforderung ist nicht erfüllt. Was ist zu tun?",
      optionen: ["Risikobetrachtung durchführen und das Risiko akzeptieren", "Maßnahmen zur Erfüllung festlegen – Akzeptanz ist nicht möglich", "Als nicht anwendbar markieren", "Nichts, wenn sie im Umsetzungsplan steht"],
      richtig: 1,
      erklaerung: "Eine Risikobetrachtung kann die Erfüllung einer MUSS-Anforderung nicht ersetzen."
    },
    {
      frage: "Wann löst eine nicht erfüllte SOLLTE-Anforderung eine Risikobetrachtung aus?",
      optionen: ["Immer", "Nie", "Wenn sie dauerhaft, also auf absehbare Zeit oder endgültig, nicht erfüllt wird", "Nur bei normalem Schutzbedarf"],
      richtig: 2,
      erklaerung: "Temporäre Nichterfüllung wird begründet dokumentiert und löst keine Risikobetrachtung aus."
    },
    {
      frage: "Wann ist eine Anforderung „nicht anwendbar“?",
      optionen: ["Wenn sie zu teuer ist", "Wenn sie funktional nicht erfüllt werden kann oder die Komponente im Informationsverbund nicht existiert", "Wenn die IT-Leitung sie ablehnt", "Wenn sie eine KANN-Anforderung ist"],
      richtig: 1,
      erklaerung: "Die Begründung wird für jede nicht anwendbare Anforderung dokumentiert."
    },
    {
      frage: "Wer autorisiert die Umsetzungsplanung für die beschlossenen Maßnahmen aus der Risikobehandlung?",
      optionen: ["Der ISB", "Die zuständigen Risikoeigentümer", "Der externe Auditor", "Die IT-Leitung"],
      richtig: 1,
      erklaerung: "Mindestkriterium 31. Die Restrisiken autorisiert dagegen die Institutionsleitung (MK 30)."
    },
    {
      frage: "Wie oft ist die Risikobetrachtung zu überprüfen?",
      optionen: ["Nur bei Zertifizierungsaudits", "Mindestens jährlich sowie bei wesentlichen Änderungen", "Alle drei Jahre", "Nur nach Sicherheitsvorfällen"],
      richtig: 1,
      erklaerung: "Mindestkriterium 35 und Kap. 4.2.3."
    }
  ]
};

GS.inhalte.gsppPs4 = {
  ziel:
    "Die Überwachung prüft regelmäßig und anlassbezogen, ob das ISMS und die umgesetzten Maßnahmen wirksam sind. Sie liefert die Grundlage für Verbesserungsentscheidungen.",
  vorgehen: [
    { titel: "Leistungsbewertung", text: "Wirksamkeit und Ziele des ISMS messen und der Leitung nachvollziehbar vorlegen. Die Ausgestaltung ist frei, einheitliche Vorgaben stehen noch aus." },
    { titel: "Internes Audit", text: "Auditprogramm mit Zielen, Risiken, Umfang und Ressourcen planen. Unparteiisches Auditteam, Fokus auf Verbesserungspotenziale, Bericht an die Leitung." },
    { titel: "Managementbewertung", text: "Die Leitung prüft anhand des Managementberichts, ob das ISMS geeignet, angemessen und wirksam ist." },
    { titel: "Monitoring", text: "Drei Pflichtverfahren verankern: Vorfallerkennung, Umgang mit Schwachstellen, neue Bedrohungen – die beiden letzten fließen in die Risikobetrachtung." },
    { titel: "Validierung", text: "Prüfen, ob das Anforderungspaket bei Änderungen im Verbund, im Katalog, in Blaupausen oder in der Methodik noch passt." }
  ],
  praxistipps: [
    "Das interne Audit soll Verbesserungspotenziale zeigen und nicht vor allem Abweichungen sammeln. So kündigen Sie es an, dann sind die Gespräche offener.",
    "Der ISB auditiert nicht seine eigene Arbeit – eine Kollegin aus dem Qualitätsmanagement ist im Mittelstand oft die naheliegende Wahl.",
    "Der Managementbericht verdichtet: wenige Kennzahlen, offene Risiken, Entscheidungsbedarf."
  ],
  quiz: [
    {
      frage: "Worauf liegt der Fokus des internen Audits nach 300-1?",
      optionen: ["Auf möglichst vielen Nichtkonformitäten", "Auf Verbesserungspotenzialen", "Auf der Zertifikatsvorbereitung", "Auf der Bewertung einzelner Mitarbeitender"],
      richtig: 1,
      erklaerung: "Das interne Audit dient der Selbstkontrolle und dem Aufweisen von Verbesserungspotenzialen (Kap. 5.2)."
    },
    {
      frage: "Welche Monitoring-Verfahren müssen verankert werden?",
      optionen: ["Nur ein SIEM", "Vorfallerkennung, Umgang mit Schwachstellen, Umgang mit neuen Bedrohungen", "Penetrationstests und Phishing-Simulationen", "Keine, Monitoring ist optional"],
      richtig: 1,
      erklaerung: "Kap. 5.4 nennt drei Pflichtverfahren; die Umsetzung reicht von manuellen Prozessen bis zu automatisierten Systemen."
    },
    {
      frage: "Wer führt die Managementbewertung durch?",
      optionen: ["Der ISB", "Die Institutionsleitung", "Ein externer Auditor", "Der Datenschutzbeauftragte"],
      richtig: 1,
      erklaerung: "Die Institutionsleitung prüft auf Basis des Managementberichts Eignung, Angemessenheit und Wirksamkeit."
    },
    {
      frage: "Was löst eine Validierung der Anforderungen typischerweise aus?",
      optionen: ["Eine neue Schutzbedarfsfeststellung für alle Prozesse", "Eine Anpassung des Anforderungspakets", "Die Kündigung von Dienstleistern", "Eine Zertifizierung"],
      richtig: 1,
      erklaerung: "Die Validierung prüft, ob die Anforderungen noch angemessen und aktuell sind, und passt bei Bedarf das Anforderungspaket an (Kap. 5.5)."
    }
  ]
};

GS.inhalte.gsppPs5 = {
  ziel:
    "Die kontinuierliche Verbesserung macht aus den Erkenntnissen der Überwachung konkrete Korrekturen und Verbesserungen und prüft deren Wirkung. Schwachstellen und veränderte Bedrohungen lösen einen neuen Zyklus der Risikobetrachtung aus.",
  vorgehen: [
    { titel: "Nicht-Konformitäten", text: "Erfassen, Ursachen bis zur Wurzel analysieren (Root Cause), Wiederauftreten bewerten, ähnliche Fälle suchen, systemische Schwächen erkennen, Korrekturen vorschlagen." },
    { titel: "Verbesserungspotenziale", text: "Aus Bedrohungslage, Audits, Vorfällen und Vorschlägen der Mitarbeitenden; bewerten nach Risikoreduktion, Aufwand, strategischer Bedeutung, Synergien, Nachhaltigkeit." },
    { titel: "Korrektur- und Verbesserungsplan", text: "Nach Ressourcen, Quick-Wins und Verbesserungspotenzial priorisieren und in den Umsetzungsplan aufnehmen." },
    { titel: "Evaluation", text: "Mit messbaren Kriterien und gezielten Prüfungen feststellen, ob die Maßnahmen wirken; Ergebnis dokumentieren." }
  ],
  praxistipps: [
    "Eine Korrektur nur am unmittelbaren Anlass („Admin hatte keine Zeit“) verhindert keine Wiederholung – fragen Sie mehrmals nach dem Warum.",
    "Wirksamkeitskriterien schon beim Einplanen der Maßnahme festlegen, nicht erst bei der Evaluation.",
    "Der Zyklus beginnt neu: Nach GP3 folgen laut Festlegung aus PS1 die Geschäftsprozesse GP1 und GP2."
  ],
  quiz: [
    {
      frage: "Wohin wird der Korrektur- und Verbesserungsplan aufgenommen?",
      optionen: ["In die Leitlinie", "In den Umsetzungsplan", "In das Risikoregister", "In den Auditbericht"],
      richtig: 1,
      erklaerung: "Kap. 6.3: Der Korrektur- und Verbesserungsplan wird in den Umsetzungsplan aufgenommen."
    },
    {
      frage: "Was gehört zur Überprüfung einer Nicht-Konformität?",
      optionen: ["Nur die Behebung des Einzelfalls", "Ursachenanalyse einschließlich der zugrunde liegenden Ursachen und Suche nach ähnlichen Fällen", "Die Abmahnung der verantwortlichen Person", "Eine neue Schutzbedarfsfeststellung"],
      richtig: 1,
      erklaerung: "Kap. 6.1 verlangt eine Root-Cause-Analyse und prüft, ob die Nicht-Konformität auf systemische Schwächen hinweist."
    },
    {
      frage: "Was ist das Ergebnis von PS5 im Hinblick auf die Risikobetrachtung?",
      optionen: ["Sie entfällt im nächsten Zyklus", "Schwachstellen und geänderte Bedrohungslagen werden berücksichtigt und lösen einen neuen Zyklus der Risikobetrachtung aus", "Sie wird an den Auditor übergeben", "Sie wird nur noch alle drei Jahre durchgeführt"],
      richtig: 1,
      erklaerung: "So werden Risiken behandelt und das ISMS an veränderte Rahmenbedingungen angepasst."
    }
  ]
};
