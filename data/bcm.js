/*
 * Business Continuity Management nach BSI-Standard 200-4 – Stationen, Fallbeispiel-Übungen und Inhalte.
 * Gleiches Fallbeispiel (Brandtwerk Hydraulik GmbH, fiktiv). Brandtwerk baut ein Standard-BCMS auf.
 * Abweichend von den ISMS-Beispielen gehört die Fertigung zum Geltungsbereich (GP4 Fertigung und Versand).
 * Texte sind eigene Zusammenfassungen, keine Zitate. Kapitelangaben beziehen sich auf BSI-Standard 200-4.
 */
window.GS = window.GS || {};

GS.bcm = {
  prozess: { vorher: [], nachher: ["nächster PDCA-Zyklus"] },

  ausgangslage:
    "Ein großer Landmaschinenhersteller, Kunde von Brandtwerk, verlangt im neuen Rahmenvertrag den Nachweis eines Business Continuity Managements für alle lieferrelevanten Prozesse. " +
    "Bei Lieferverzug drohen Vertragsstrafen. Zudem ist ein Wettbewerber nach einem Ransomware-Angriff drei Wochen ausgefallen. " +
    "Ein ISMS nach IT-Grundschutz gibt es bereits; ein BCM fehlt bisher.",

  /* Geschäftsprozesse im Geltungsbereich des BCMS (GP1–GP3 aus den ISMS-Beispielen, GP4 nur im BCM-Beispiel) */
  prozesse: [
    { id: "GP1", name: "Auftragsabwicklung", kurz: "Angebote, Aufträge, Lieferscheine und Rechnungen im ERP-System" },
    { id: "GP2", name: "Personalabrechnung", kurz: "Monatliche Lohn- und Gehaltsabrechnung über einen externen Dienstleister" },
    { id: "GP3", name: "Konstruktion und Kalkulation", kurz: "Sonderzylinder nach Kundenvorgabe konstruieren und kalkulieren" },
    { id: "GP4", name: "Fertigung und Versand", kurz: "Zylinder auf CNC-Bearbeitungszentren fertigen, prüfen und termingerecht ausliefern" }
  ],

  stationen: [
    {
      id: "initiierung", nr: 1, titel: "Initiierung durch die Leitung", quelle: "BSI-Standard 200-4, Kap. 2.6 und 3",
      status: "verfuegbar", modul: "bcmInit",
      kurz: "Verantwortung übernehmen, Ziele und abzusichernden Zeitraum festlegen, Geltungsbereich abgrenzen, BCMS-Stufe wählen, BC-Beauftragte benennen.",
      eingabe: "Anlass für ein BCM", ergebnis: "Entscheidungen der Institutionsleitung zu Zielen, Zeitraum, Geltungsbereich und Stufe"
    },
    {
      id: "konzeption", nr: 2, titel: "Konzeption und Planung", quelle: "BSI-Standard 200-4, Kap. 4",
      status: "verfuegbar", modul: "bcmKonzeption",
      kurz: "Begriffe abgrenzen, Rahmenbedingungen analysieren, BC-Aufbauorganisation festlegen, Dokumentation und Ressourcen planen, Leitlinie BCMS erstellen.",
      eingabe: "Entscheidungen der Initiierung", ergebnis: "Freigegebene Leitlinie BCMS, Rollen der BC-Vorsorgeorganisation"
    },
    {
      id: "bao", nr: 3, titel: "Aufbau und Befähigung der BAO", quelle: "BSI-Standard 200-4, Kap. 5",
      status: "geplant", meilenstein: "v1.2", modul: "bcmBao",
      kurz: "Stab aufbauen, Detektion, Alarmierung und Eskalation regeln, Sofortmaßnahmen festlegen, Stabsarbeit und Kommunikation vorbereiten.",
      eingabe: "Leitlinie BCMS", ergebnis: "Arbeitsfähige Besondere Aufbauorganisation"
    },
    {
      id: "bia", nr: 4, titel: "Business-Impact-Analyse", quelle: "BSI-Standard 200-4, Kap. 6 und 7",
      status: "geplant", meilenstein: "v1.3", modul: "bcmBia",
      kurz: "Zeitkritische Geschäftsprozesse identifizieren, MTPD, RTO, RPO und Notbetriebsniveau festlegen, Ressourcenabhängigkeiten erheben.",
      eingabe: "Geschäftsprozesse im Geltungsbereich", ergebnis: "Zeitkritische Geschäftsprozesse und Ressourcen mit Wiederanlaufparametern"
    },
    {
      id: "sollist", nr: 5, titel: "Soll-Ist-Vergleich", quelle: "BSI-Standard 200-4, Kap. 8",
      status: "geplant", meilenstein: "v1.4", modul: "bcmSollIst",
      kurz: "Geforderte Wiederanlaufzeiten der Ressourcen mit ihren tatsächlichen Wiederanlaufzeiten vergleichen.",
      eingabe: "BIA-Ergebnisse", ergebnis: "Abweichungen je Ressource"
    },
    {
      id: "risiko", nr: 6, titel: "BCM-Risikoanalyse", quelle: "BSI-Standard 200-4, Kap. 9",
      status: "geplant", meilenstein: "v1.4", modul: "bcmRisiko",
      kurz: "Gefährdungen für zeitkritische Prozesse und Ressourcen einschätzen, bewerten und behandeln.",
      eingabe: "Zeitkritische Ressourcen", ergebnis: "Bewertete Risiken mit Behandlung"
    },
    {
      id: "strategien", nr: 7, titel: "BC-Strategien und -Lösungen", quelle: "BSI-Standard 200-4, Kap. 10",
      status: "geplant", meilenstein: "v1.5", modul: "bcmStrategien",
      kurz: "Mögliche Strategien identifizieren, bewerten und von der Leitung auswählen lassen.",
      eingabe: "Abweichungen und Risiken", ergebnis: "Freigegebene BC-Strategien"
    },
    {
      id: "plaene", nr: 8, titel: "Geschäftsfortführungs- und Wiederanlaufpläne", quelle: "BSI-Standard 200-4, Kap. 11 und 12",
      status: "geplant", meilenstein: "v1.5", modul: "bcmPlaene",
      kurz: "Notfallmaßnahmen in Geschäftsfortführungspläne und Wiederanlaufpläne überführen und freigeben.",
      eingabe: "Freigegebene Strategien", ergebnis: "Freigegebene GFPs und WAPs"
    },
    {
      id: "ueben", nr: 9, titel: "Üben und Testen", quelle: "BSI-Standard 200-4, Kap. 13",
      status: "geplant", meilenstein: "v1.6", modul: "bcmUeben",
      kurz: "Übungsarten auswählen, Jahresübungsplanung erstellen, Übungen durchführen und auswerten.",
      eingabe: "Pläne und BAO", ergebnis: "Jahresübungsplan, Übungsberichte"
    },
    {
      id: "verbesserung", nr: 10, titel: "Leistungsüberprüfung und Verbesserung", quelle: "BSI-Standard 200-4, Kap. 14 und 15",
      status: "geplant", meilenstein: "v1.6", modul: "bcmVerbesserung",
      kurz: "BCMS überwachen, prüfen und durch die Leitung bewerten lassen; Korrektur- und Verbesserungsmaßnahmen steuern.",
      eingabe: "Kennzahlen, Übungs- und Prüfberichte", ergebnis: "Managementbewertung, BCM-Maßnahmenplan"
    }
  ],

  /* Station 1 – Initiierung (Kap. 2.6, 3) */
  init: {
    stufen: [
      { id: "I1", titel: "Gemeinnütziger Verein mit 25 Beschäftigten",
        text: "Keine Vorerfahrung mit Managementsystemen, keine gesetzlichen Vorgaben zum BCM, kaum Budget. Der Vorstand möchte möglichst schnell auf Notfälle reagieren können.",
        loesung: "reaktiv", begruendung: "Das Reaktiv-BCMS setzt nichts voraus und schafft schnell eine Fähigkeit zur Notfallbewältigung – mit vorhandenen Mitteln für ausgewählte zeitkritische Prozesse. Nach einem Zyklus wird es zum Aufbau- oder Standard-BCMS weiterentwickelt." },
      { id: "I2", titel: "Kommunaler Versorger mit etabliertem ISMS",
        text: "Erfahrung mit einem ISMS nach IT-Grundschutz, aber wenig Personal für das BCM. Die Leitung möchte die zeitkritischsten Prozesse wirksam absichern und das BCMS über mehrere Zyklen ausbauen.",
        loesung: "aufbau", begruendung: "Das Aufbau-BCMS sichert zunächst einen eingeschränkten Umfang mit möglichst vielen zeitkritischen Prozessen vollständig ab und skaliert mit jedem Zyklus – passend bei Erfahrung mit Managementsystemen und knappen Ressourcen." },
      { id: "I3", titel: "Bank mit BCMS nach ISO 22301",
        text: "Ein BCMS ist bereits etabliert, die Aufsicht erwartet die Absicherung aller Geschäftsprozesse, erfahrenes Personal ist vorhanden.",
        loesung: "standard", begruendung: "Etabliertes BCMS, regulatorische Anforderungen an alle Prozesse und gute Ressourcen sprechen für den direkten Einstieg mit dem Standard-BCMS." },
      { id: "I4", titel: "Brandtwerk Hydraulik GmbH",
        text: "Der Rahmenvertrag verlangt den Nachweis eines BCM für alle lieferrelevanten Prozesse. Ein ISMS besteht. Die Geschäftsführung stellt ein Projektbudget und eine halbe Stelle für die BC-Beauftragte bereit.",
        loesung: "standard", begruendung: "Die vertragliche Anforderung umfasst alle lieferrelevanten Prozesse; mit ISMS-Erfahrung und bereitgestellten Ressourcen wählt die Geschäftsführung das Standard-BCMS. (Annahme des Fallbeispiels: Die Ressourcen reichen für den vollständigen Aufbau in einem Projekt.)" },
      { id: "I5", titel: "Start-up mit Onlineshop",
        text: "Zwölf Beschäftigte, keine Vorerfahrung, keine regulatorischen Vorgaben. Der Shop soll nach einem Ausfall schnell wieder laufen; mehr Aufwand ist derzeit nicht drin.",
        loesung: "reaktiv", begruendung: "Einstieg ohne Voraussetzungen; der Rest des BCM wird bewusst zurückgestellt und im nächsten Zyklus nachgeholt." }
    ],

    vorlage: [
      { id: "E1", titel: "Ziel",
        text: "„Die Lieferfähigkeit gegenüber unseren Kunden bleibt auch nach einem Ausfall von IT oder Fertigungsanlagen im Notbetrieb erhalten; vertragliche Liefertermine werden eingehalten.“",
        loesung: "ok", begruendung: "Das Ziel leitet sich aus dem Geschäftszweck und der vertraglichen Anforderung ab und ist überprüfbar." },
      { id: "E2", titel: "Abzusichernder Zeitraum",
        text: "„Das BCMS sichert einen Ausfall von drei Tagen ab.“ Ein CNC-Bearbeitungszentrum hat jedoch eine Lieferzeit von mehreren Monaten.",
        loesung: "korrektur", begruendung: "Zu kurz: Weniger zeitkritische, aber relevante Prozesse würden gar nicht erkannt. Üblich sind 14 bis 30 Tage; die Geschäftsführung legt 30 Tage fest. Längere Ausfälle übernimmt das Krisenmanagement mit weiterführenden Maßnahmen." },
      { id: "E3", titel: "Geltungsbereich",
        text: "„Der Standort mit Verwaltung und Fertigung – mit Ausnahme der IT, die bereits im ISMS betrachtet wird.“",
        loesung: "korrektur", begruendung: "Die IT ist Ressource der zeitkritischen Prozesse und gehört in die Betrachtung; die Geschäftsprozesse müssen vollständig im Geltungsbereich liegen. Das ISMS liefert Synergien, ersetzt aber nicht die BIA." },
      { id: "E4", titel: "Ausschluss",
        text: "„Die an einen Caterer verpachtete Kantine gehört nicht zum Geltungsbereich, weil sie für keinen Geschäftsprozess benötigt wird.“",
        loesung: "ok", begruendung: "Einschränkungen sind zulässig, wenn sie dokumentiert und begründet sind." },
      { id: "E5", titel: "Verantwortung",
        text: "„Die Geschäftsführung überträgt die Verantwortung für das BCM vollständig auf den IT-Leiter.“",
        loesung: "korrektur", begruendung: "Die Verantwortung verbleibt bei der Institutionsleitung. Delegiert werden nur die operativen Aufgaben – an die BC-Beauftragte." },
      { id: "E6", titel: "BC-Beauftragte",
        text: "„Die Leiterin des Qualitätsmanagements wird BC-Beauftragte – als Stabsstelle der Geschäftsführung mit 50 % ihrer Arbeitszeit und direktem Vorspracherecht. Vertretung: ein Mitarbeiter der Fertigungsplanung.“",
        loesung: "ok", begruendung: "Stabsstelle außerhalb der Linie (keine Interessenkonflikte wie in der IT-Abteilung), Vorspracherecht, Zeitbudget und qualifizierte Vertretung." },
      { id: "E7", titel: "Stufe und Vorgehen",
        text: "„Standard-BCMS als Projekt; PDCA-Zyklus am Geschäftsjahr ausgerichtet.“",
        loesung: "ok", begruendung: "Die Leitung muss die Stufe wählen; die Ausrichtung des Zyklus am Geschäftsjahr wird empfohlen." }
    ],

    entscheidungen: [
      "Motivation: Anforderung des Rahmenvertrags, Vertragsstrafen bei Lieferverzug, Ausfall eines Wettbewerbers durch Ransomware",
      "Ziel: Lieferfähigkeit im Notbetrieb erhalten, vertragliche Liefertermine einhalten",
      "Abzusichernder Zeitraum: 30 Tage",
      "Geltungsbereich: Standort mit Verwaltung und Fertigung, Geschäftsprozesse GP1–GP4; ausgeschlossen: verpachtete Kantine (begründet)",
      "Stufe: Standard-BCMS, Aufbau als Projekt, Zyklus am Geschäftsjahr ausgerichtet",
      "BC-Beauftragte: Leiterin Qualitätsmanagement als Stabsstelle (50 %), Vertretung aus der Fertigungsplanung",
      "Verantwortung: verbleibt bei der Geschäftsführung"
    ]
  },

  /* Station 2 – Konzeption und Planung (Kap. 2.1, 4) */
  konzeption: {
    ereignisse: [
      { id: "S1", titel: "Etikettendrucker im Versand defekt",
        text: "Ein Ersatzgerät liegt im Lager; die IT tauscht es innerhalb einer Stunde.",
        loesung: "stoerung", begruendung: "Die AAO behebt das im Normalbetrieb – eine Störung, kein Gegenstand des BCM." },
      { id: "S2", titel: "ERP-System fällt aus",
        text: "Die Wiederherstellung dauert voraussichtlich zwei Tage. Die zeitkritische Auftragsabwicklung steht still; ein Geschäftsfortführungsplan liegt vor.",
        loesung: "notfall", begruendung: "Unterbrechung eines zeitkritischen Prozesses, die im Normalbetrieb nicht rechtzeitig behoben werden kann; Pläne liegen vor – ein Notfall." },
      { id: "S3", titel: "Hochwasserwarnung",
        text: "Der Pegel des nahen Flusses steigt, die Fertigungshalle im Erdgeschoss ist gefährdet. Für Hochwasser gibt es einen Plan mit Schutzmaßnahmen.",
        loesung: "notfall", begruendung: "Ein Notfall kann schon ausgerufen werden, bevor der Betrieb unterbrochen ist – die Gefahr genügt. Pläne liegen vor." },
      { id: "S4", titel: "Großbrand zerstört die Fertigungshalle",
        text: "Alle Bearbeitungszentren sind verloren, Ersatz dauert Monate. Für diesen Fall gibt es keine passenden Pläne.",
        loesung: "krise", begruendung: "Erhebliche Auswirkungen, keine spezifischen Notfallpläne – eine Krise, die die BAO bewältigt." },
      { id: "S5", titel: "Konstruktionsrechner startet nicht",
        text: "Ein Ersatzrechner steht bereit; der Konstrukteur arbeitet nach 30 Minuten weiter.",
        loesung: "stoerung", begruendung: "Im Normalbetrieb behoben." },
      { id: "S6", titel: "Erpressung nach Datendiebstahl",
        text: "Angreifer haben alle Server verschlüsselt, die Datensicherung ist ebenfalls betroffen; sie drohen mit der Veröffentlichung von Kundenzeichnungen.",
        loesung: "krise", begruendung: "Vorhandene Notfallpläne greifen nicht mehr – Eskalation zur Krise." }
    ],

    rollen: [
      { id: "A1", titel: "Ziele und Rahmenbedingungen des BCM festlegen, Ressourcen bereitstellen",
        loesung: "leitung", begruendung: "Aufgabe der Institutionsleitung, die die Gesamtverantwortung trägt." },
      { id: "A2", titel: "Methoden, Vorgaben und Rollen im BCM definieren und ihre Einhaltung überwachen",
        loesung: "bcb", begruendung: "Kernaufgabe der BC-Beauftragten für Aufbau, Betrieb und Verbesserung des BCMS." },
      { id: "A3", titel: "Business-Impact-Analyse im eigenen Bereich durchführen und den Geschäftsfortführungsplan erstellen",
        loesung: "bck", begruendung: "BC-Koordinierende sind Kontaktpersonen und Multiplikatoren in ihrer Organisationseinheit (optionale Rolle)." },
      { id: "A4", titel: "Im Notfall Lage beurteilen und Entscheidungen zur Bewältigung treffen",
        loesung: "bao", begruendung: "Aufgabe der Besonderen Aufbauorganisation (Stab); sie wird in Station 3 aufgebaut." },
      { id: "A5", titel: "Leitlinie BCMS prüfen, freigeben und allen Mitarbeitenden bekannt geben",
        loesung: "leitung", begruendung: "Die Freigabe und Bekanntgabe der Leitlinie ist Leitungsaufgabe." },
      { id: "A6", titel: "Leitung, Aufsicht und Revision über den Status des BCM informieren",
        loesung: "bcb", begruendung: "Berichtspflicht der BC-Beauftragten." }
    ],

    leitlinie: [
      { id: "L1", titel: "Motivation einschließlich der vertraglichen Anforderung des Kunden", loesung: "ja",
        begruendung: "Pflichtinhalt: Motivation mit rechtlichen und regulatorischen (hier vertraglichen) Anforderungen." },
      { id: "L2", titel: "Abzusichernder Zeitraum von 30 Tagen", loesung: "ja", begruendung: "Pflichtinhalt aus der Initiierung." },
      { id: "L3", titel: "Definition von Störung, Notfall und Krise für Brandtwerk", loesung: "ja",
        begruendung: "Pflichtinhalt: institutionsspezifische Definition des BCM und der Eskalationsstufen." },
      { id: "L4", titel: "Namen und Mobilnummern der Stabsmitglieder", loesung: "nein",
        begruendung: "Die Leitlinie erläutert Rollen ohne deren Besetzung. Kontaktdaten gehören in Alarmierungsunterlagen – auch aus Gründen der Vertraulichkeit." },
      { id: "L5", titel: "Selbstverpflichtung der Geschäftsführung und Bereitstellung angemessener Ressourcen", loesung: "ja",
        begruendung: "Pflichtinhalt: Gesamtverantwortung und Ressourcen." },
      { id: "L6", titel: "Geforderte Wiederanlaufzeiten je Geschäftsprozess", loesung: "nein",
        begruendung: "Entsteht erst in der BIA und ändert sich häufig – die Leitlinie beschreibt nur Leitplanken." },
      { id: "L7", titel: "Erwartungen der Interessengruppen, etwa Kunden und Hausbank", loesung: "ja",
        begruendung: "Im Aufbau- und Standard-BCMS sind die relevanten Anforderungen der Interessengruppen zu berücksichtigen." }
    ],

    leitlinieGliederung: [
      "Motivation und Anforderungen (Rahmenvertrag, Erwartungen von Kunden, Hausbank und Versicherung)",
      "Ziele des BCMS und Bedeutung für Brandtwerk",
      "Abzusichernder Zeitraum: 30 Tage",
      "Geltungsbereich mit GP1–GP4 und begründetem Ausschluss",
      "Begriffe: BCM, Störung, Notfall, Krise",
      "Rollen der BC-Vorsorgeorganisation (ohne Namen): Geschäftsführung, BC-Beauftragte, BC-Koordinierende",
      "Gesamtverantwortung und Selbstverpflichtung der Geschäftsführung, Ressourcen"
    ]
  }
};

GS.inhalte = GS.inhalte || {};

GS.inhalte.bcmInit = {
  ziel:
    "Die Institutionsleitung initiiert das BCMS: Sie übernimmt die Verantwortung, legt Ziele, abzusichernden Zeitraum und Geltungsbereich fest, wählt eine BCMS-Stufe " +
    "und benennt eine BC-Beauftragte oder einen BC-Beauftragten. Die Ergebnisse gehen in die Leitlinie BCMS ein.",
  vorgehen: [
    { titel: "Verantwortung übernehmen", text: "Die Verantwortung für das BCM verbleibt bei der Leitung; sie verpflichtet sich zu Aufbau, Aufrechterhaltung und Verbesserung. Operative Aufgaben gehen an die BC-Beauftragten." },
    { titel: "Ziele festlegen", text: "Warum braucht die Institution ein BCM, welche Ziele verfolgt sie, und wie lange soll ein Ausfall überbrückt werden? Ziele möglichst messbar formulieren." },
    { titel: "Abzusichernder Zeitraum", text: "In der Praxis 14 bis 30 Tage, in der Produktion auch Monate. Zu kurz: relevante Prozesse fallen heraus. Zu lang: Aufwand steigt, Ressourcen fehlen den zeitkritischsten Prozessen." },
    { titel: "Geltungsbereich", text: "Gesamte Institution oder Teile davon; Geschäftsprozesse vollständig enthalten, Grenzen klar, Einschränkungen dokumentiert und begründet." },
    { titel: "Stufe wählen", text: "Reaktiv-BCMS (schneller Einstieg), Aufbau-BCMS (schrittweise, eingeschränkter Umfang) oder Standard-BCMS (vollständig). Ziel ist immer das Standard-BCMS." },
    { titel: "BC-Beauftragte benennen", text: "Hauptanlaufstelle für alle BCM-Fragen, idealerweise als Stabsstelle mit direktem Vorspracherecht und qualifizierter Vertretung." }
  ],
  praxistipps: [
    "Ein Nachweisverlangen von Kunden oder Versicherern ist ein guter Anlass – die Motivation gehört später in die Leitlinie.",
    "Die BC-Beauftragte nicht in der IT-Abteilung ansiedeln: Dort entstehen leicht Interessenkonflikte, und das BCM wird als IT-Thema missverstanden.",
    "Den PDCA-Zyklus am Geschäftsjahr ausrichten; so passt das BCM in Berichtswesen und Zielüberprüfung."
  ],
  quiz: [
    {
      frage: "Wer trägt die Verantwortung für das BCM?",
      optionen: ["Die BC-Beauftragte", "Die IT-Leitung", "Die Institutionsleitung", "Der Stab"],
      richtig: 2,
      erklaerung: "Die Verantwortung verbleibt bei der Institutionsleitung; operative Aufgaben werden an die BC-Beauftragten delegiert (Kap. 3.1)."
    },
    {
      frage: "Welcher abzusichernde Zeitraum ist in der Praxis üblich?",
      optionen: ["24 Stunden", "3 bis 5 Tage", "14 bis 30 Tage", "immer 12 Monate"],
      richtig: 2,
      erklaerung: "Kap. 3.2.3 nennt 14 bis 30 Tage; in der Produktion können auch mehrere Monate sinnvoll sein."
    },
    {
      frage: "Was unterscheidet das Aufbau-BCMS vom Standard-BCMS?",
      optionen: ["Es verzichtet auf die BIA", "Es analysiert und sichert zunächst nur einen eingeschränkten Umfang an Geschäftsprozessen ab", "Es braucht keine Leitlinie", "Es ist nur für Behörden gedacht"],
      richtig: 1,
      erklaerung: "Das Aufbau-BCMS betrachtet einen eingeschränkten GP-Umfang mit möglichst vielen zeitkritischen Prozessen und wird schrittweise erweitert (Kap. 2.6)."
    },
    {
      frage: "Wo sollte die Rolle der BC-Beauftragten organisatorisch angesiedelt sein?",
      optionen: ["In der IT-Abteilung", "Als Stabsstelle direkt bei der Leitung", "Beim externen Dienstleister", "In der Personalabteilung"],
      richtig: 1,
      erklaerung: "Empfohlen ist eine Stabsstelle mit direktem Vorspracherecht; von der Linie, etwa der IT, wird wegen Interessenkonflikten abgeraten (Kap. 3.5)."
    }
  ]
};

GS.inhalte.bcmKonzeption = {
  ziel:
    "In der Konzeption und Planung wird das BCMS ausgestaltet: Begriffe und Schnittstellen zu anderen Disziplinen werden abgegrenzt, Anforderungen und Einflussfaktoren analysiert, " +
    "die BC-Aufbauorganisation, Dokumentation, Ressourcen, Schulung und Sensibilisierung geplant und alles in der Leitlinie BCMS zusammengeführt.",
  vorgehen: [
    { titel: "Definition und Abgrenzung", text: "Mindestens Störung, Notfall und Krise eindeutig definieren; vorhandene Prozesse (Brandschutz, IT-Incident-Management, ISMS) abgrenzen und Übergaben bei Eskalation regeln." },
    { titel: "Erweiterte Rahmenbedingungen", text: "Interne und externe Anforderungen und Einflussfaktoren, Kommunikation mit Interessengruppen und Schnittstellen erfassen (Aufbau- und Standard-BCMS)." },
    { titel: "BC-Aufbauorganisation", text: "BC-Vorsorgeorganisation (Leitung, BC-Beauftragte, optional BC-Koordinierende, Gremium, Vorsorgeteams) und Bewältigungsorganisation (BAO)." },
    { titel: "Dokumentation", text: "Dokumente zur Vorsorge und zur Reaktion unterscheiden, Dokumentinformationen festlegen, regelmäßig prüfen und aktualisieren." },
    { titel: "Ressourcen, Schulung, Sensibilisierung", text: "Personal, Zeit und Budget planen; Rollen qualifizieren; alle Mitarbeitenden für das BCM sensibilisieren." },
    { titel: "Leitlinie BCMS", text: "Absichtserklärung, Rahmenbedingungen und Auftrag an alle – mit geringem Detailgrad. Die Leitung prüft, gibt frei und macht sie bekannt." }
  ],
  praxistipps: [
    "Begriffe aus dem ISMS-Sicherheitsvorfallmanagement und dem BCM aufeinander abstimmen – sonst streiten im Ereignisfall zwei Teams über die Zuständigkeit.",
    "Die Leitlinie kurz halten: Jede Detailänderung erfordert sonst eine erneute Freigabe durch die Leitung.",
    "Vorhandene Prozess- und Ressourcenlisten aus dem Qualitätsmanagement für die spätere BIA nutzen."
  ],
  quiz: [
    {
      frage: "Wodurch unterscheidet sich eine Krise von einem Notfall?",
      optionen: ["Durch die Dauer allein", "Für eine Krise liegen keine spezifischen Notfallpläne vor oder sie greifen nicht", "Krisen betreffen nur die IT", "Notfälle bewältigt die AAO"],
      richtig: 1,
      erklaerung: "Kap. 2.1: Beide werden von der BAO bewältigt; im Notfall liegen geeignete Pläne vor, in der Krise nicht."
    },
    {
      frage: "Was gehört nicht in die Leitlinie BCMS?",
      optionen: ["Abzusichernder Zeitraum", "Rollen der BC-Vorsorgeorganisation", "Namen und Kontaktdaten der Stabsmitglieder", "Selbstverpflichtung der Leitung"],
      richtig: 2,
      erklaerung: "Die Rollen werden ohne Besetzung erläutert; die Leitlinie beschreibt nur Leitplanken (Kap. 4.8.1)."
    },
    {
      frage: "Welche zwei Teile umfasst die BC-Aufbauorganisation?",
      optionen: ["IT und Fachbereiche", "BC-Vorsorgeorganisation und Bewältigungsorganisation (BAO)", "Stab und Kernteam", "Leitung und Revision"],
      richtig: 1,
      erklaerung: "Kap. 4.3: Die Vorsorgeorganisation baut das BCMS auf und betreibt es, die BAO bewältigt schwerwiegende Schadensereignisse."
    },
    {
      frage: "Wer behebt Störungen?",
      optionen: ["Der Stab der BAO", "Die AAO im Normalbetrieb", "Die BC-Beauftragte persönlich", "Das Krisenmanagement"],
      richtig: 1,
      erklaerung: "Störungen sind nicht Gegenstand des Standards; sie werden mit den Prozessen des Normalbetriebs behoben, können aber zum Notfall eskalieren."
    }
  ]
};
