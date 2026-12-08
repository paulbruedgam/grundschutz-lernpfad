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
      status: "geplant", meilenstein: "v0.10", modul: "gsppPs2",
      kurz: "Informationsverbund abgrenzen, Assets erfassen, Zielobjektkategorien zuordnen, Anforderungspaket erstellen.",
      eingabe: "Geschäftsprozesse mit Schutzbedarf", ergebnis: "Individuelles Anforderungspaket mit Parametern"
    },
    {
      id: "ps3", nr: 3, titel: "Realisierung", quelle: "BSI-Standard 300-1, Kap. 4 (PS3)",
      status: "geplant", meilenstein: "v0.11", modul: "gsppPs3",
      kurz: "Umsetzungsstatus ermitteln, Risikobetrachtung durchführen, Umsetzung planen und verfolgen.",
      eingabe: "Anforderungspaket", ergebnis: "Umsetzungsstatus, Risikoregister, Umsetzungsplan"
    },
    {
      id: "ps4", nr: 4, titel: "Überwachung", quelle: "BSI-Standard 300-1, Kap. 5 (PS4)",
      status: "geplant", meilenstein: "v0.13", modul: "gsppPs4",
      kurz: "Leistung bewerten, intern auditieren, Managementbewertung, Monitoring, Anforderungen validieren.",
      eingabe: "Umgesetzte Maßnahmen", ergebnis: "Audit- und Managementbericht"
    },
    {
      id: "ps5", nr: 5, titel: "Kontinuierliche Verbesserung", quelle: "BSI-Standard 300-1, Kap. 6 (PS5)",
      status: "geplant", meilenstein: "v0.13", modul: "gsppPs5",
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
};

GS.inhalte = GS.inhalte || {};

GS.inhalte.gsppPs1 = {
  ziel:
    "Der erste Prozessschritt schafft die organisatorischen und rechtlichen Grundlagen des ISMS und ein gemeinsames Verständnis seines Zwecks. " +
    "Die Institutionsleitung legt fest, welche Bereiche das ISMS abdeckt. Er entspricht den Kapiteln 4 und 5 der ISO/IEC 27001.",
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
