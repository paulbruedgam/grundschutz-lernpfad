/*
 * Lernziele und Zeitbedarf je Station.
 * GS.lernziele[methode][stationsId] = { ziele: [...], minuten: optionaler Richtwert }
 * Ohne Angabe berechnet die App den Zeitbedarf aus der Zahl der Übungen (GS.ui.minuten).
 * Die Lernziele beschreiben, was nach der Station sicher gelingen soll – geprüft über Übungen und Quiz.
 */
window.GS = window.GS || {};

GS.lernziele = {
  standard: {
    initiierung: { ziele: [
      "Du kannst die Verantwortung der Leitung für die Informationssicherheit begründen und ihre Aufgaben im Sicherheitsprozess benennen.",
      "Du kannst die Bestandteile einer Leitlinie zur Informationssicherheit erkennen und von Detailregelungen abgrenzen."
    ] },
    organisation: { ziele: [
      "Du kannst die Rollen des Sicherheitsprozesses (ISB, IS-Management-Team, Koordinierungsausschuss) ihren Aufgaben zuordnen.",
      "Du kannst beurteilen, ob eine Person als ISB geeignet ist, und Interessenkonflikte erkennen."
    ] },
    dokumentation: { ziele: [
      "Du kannst Informationen nach einem Klassifikationsschema einstufen.",
      "Du kannst entscheiden, was in einen Bericht an die Leitung gehört und was in die Fachdokumentation."
    ] },
    struktur: { minuten: 40, ziele: [
      "Du kannst ausgehend von den Geschäftsprozessen die Objekte eines Informationsverbunds erfassen und ihre Abhängigkeiten darstellen.",
      "Du kannst gleichartige Objekte nach den Regeln der Gruppenbildung zusammenfassen."
    ] },
    schutzbedarf: { minuten: 45, ziele: [
      "Du kannst Schutzbedarfskategorien anhand von Schadensszenarien festlegen.",
      "Du kannst den Schutzbedarf je Grundwert bestimmen und Maximumprinzip, Kumulations- und Verteilungseffekt anwenden."
    ] },
    modellierung: { ziele: [
      "Du kannst den Zielobjekten des Informationsverbunds die passenden Bausteine des IT-Grundschutz-Kompendiums zuordnen.",
      "Du kannst erkennen, wann ein Zielobjekt nicht hinreichend modelliert werden kann."
    ] },
    check: { ziele: [
      "Du kannst den Umsetzungsstatus einer Anforderung (ja, teilweise, nein, entbehrlich) begründet festlegen.",
      "Du kannst für Defizite Verantwortliche, Termine und Bemerkungen dokumentieren."
    ] },
    risiko: { minuten: 60, ziele: [
      "Du kannst entscheiden, wann eine Risikoanalyse nach BSI-Standard 200-3 nötig ist.",
      "Du kannst eine Gefährdungsübersicht erstellen und Risiken nach Eintrittshäufigkeit und Auswirkung einstufen.",
      "Du kannst eine passende Option der Risikobehandlung wählen und im Risikoregister festhalten."
    ] },
    umsetzung: { ziele: [
      "Du kannst fehlende Maßnahmen konsolidieren und eine begründete Umsetzungsreihenfolge festlegen.",
      "Du kannst Verantwortliche, Termine und Ressourcen für die Umsetzung planen."
    ] },
    aufrechterhaltung: { ziele: [
      "Du kannst geeignete Kennzahlen und Prüfungen für den Sicherheitsprozess auswählen.",
      "Du kannst erklären, wie Ergebnisse von Prüfungen in die Verbesserung des Sicherheitsprozesses einfließen."
    ] }
  },

  basis: {
    initiierung: { ziele: [
      "Du kannst entscheiden, was in eine Ersterfassung gehört.",
      "Du kannst die Kriterien der Basis-Absicherung auf eine Institution anwenden und eine bewusste Abweichung begründen."
    ] },
    organisation: { ziele: [
      "Du kannst den Umfang der Sicherheitsorganisation an Größe und Vorgehensweise anpassen.",
      "Du kannst die Aufgaben der Basis-Absicherung Leitung, ISB, Fachverantwortlichen und IT-Betrieb zuordnen."
    ] },
    dokumentation: { ziele: [
      "Du kannst unterscheiden, welche Dokumente in der Basis-Absicherung entstehen und welche erst später.",
      "Du kannst einen Bericht an die Leitung auf Entscheidungsrelevantes beschränken."
    ] },
    geltungsbereich: { ziele: [
      "Du kannst einen Geltungsbereich beurteilen: sinnvoll abgegrenzt, mit wenigen definierten Schnittstellen.",
      "Du kannst die Bestandteile eines Geltungsbereichs benennen."
    ] },
    auswahl: { ziele: [
      "Du kannst Bausteine den Objekten der Basis-Absicherung zuordnen.",
      "Du kannst die Umsetzungsreihenfolge R1, R2, R3 anwenden."
    ] },
    check: { ziele: [
      "Du kannst bestimmen, welche Anforderungen im Basis-Check geprüft werden.",
      "Du kannst den Umsetzungsstatus von Basis-Anforderungen begründet festlegen, auch bei teilweise umgesetzten SOLLTE-Sätzen."
    ] },
    realisierung: { ziele: [
      "Du kannst Defizite zu Maßnahmenpaketen konsolidieren.",
      "Du kannst eine Umsetzungsreihenfolge nach Wirkung und Aufwand begründen."
    ] },
    aufrechterhaltung: { ziele: [
      "Du kannst Kennzahlen und Prüfungen für die Basis-Absicherung auswählen und ungeeignete erkennen."
    ] },
    folge: { ziele: [
      "Du kannst begründen, ob nach der Basis-Absicherung die Kern- oder die Standard-Absicherung folgen sollte."
    ] }
  },

  kern: {
    initiierung: { ziele: [
      "Du kannst unterscheiden, welche Ergebnisse der Basis-Absicherung übernommen, angepasst oder neu erstellt werden.",
      "Du kannst die Kriterien der Kern-Absicherung anwenden und erklären, warum sie kein Einmalprojekt ist."
    ] },
    organisation: { ziele: [
      "Du kannst die Sicherheitsorganisation für ein Kern-Projekt sinnvoll erweitern.",
      "Du kannst die Aufgaben im Kern-Projekt den beteiligten Rollen zuordnen."
    ] },
    dokumentation: { ziele: [
      "Du kannst benennen, welche Dokumente die Kern-Absicherung neu hinzufügt.",
      "Du kannst entscheiden, was die Leitung nach der Risikoanalyse erfahren muss."
    ] },
    geltungsbereich: { ziele: [
      "Du kannst einen kleinen, abgeschotteten Geltungsbereich um die Kronjuwelen abgrenzen."
    ] },
    kronjuwelen: { ziele: [
      "Du kannst Kronjuwelen von wichtigen, aber nicht existenzentscheidenden Informationen unterscheiden."
    ] },
    struktur: { ziele: [
      "Du kannst die Objekte bestimmen, die Kronjuwelen verarbeiten, speichern oder transportieren."
    ] },
    schutzbedarf: { ziele: [
      "Du kannst den Schutzbedarf der Kronjuwelen je Grundwert bewerten und auf die Objekte übertragen."
    ] },
    modellierung: { ziele: [
      "Du kannst die Zielobjekte des Kern-Verbunds modellieren."
    ] },
    check: { ziele: [
      "Du kannst erklären, warum in der Kern-Absicherung auch Standard-Anforderungen geprüft werden.",
      "Du kannst den Umsetzungsstatus für die Zielobjekte des Kern-Verbunds festlegen."
    ] },
    risiko: { ziele: [
      "Du kannst zusätzliche Maßnahmen für sehr hohen Schutzbedarf aus einer Risikoanalyse ableiten und einordnen."
    ] },
    umsetzung: { ziele: [
      "Du kannst Maßnahmen der Kern-Absicherung in Wellen planen.",
      "Du kannst die weiteren Schritte nach der Kern-Absicherung benennen."
    ] },
    aufrechterhaltung: { ziele: [
      "Du kannst Kennzahlen für die Kronjuwelen auswählen.",
      "Du kannst Anlässe erkennen, die eine Überprüfung außerhalb des Routinetermins auslösen."
    ] }
  },

  gspp: {
    ps1: { ziele: [
      "Du kannst Kontext, Pflichten und Anwendungsbereich nach BSI-Standard 300-1 erheben.",
      "Du kannst Geschäftsprozesse identifizieren und ihren Schutzbedarf (normal oder hoch) festlegen.",
      "Du kannst den Rahmen der Risikobetrachtung beschreiben und erkennen, wann eine explizite Risikobetrachtung nötig ist."
    ] },
    ps2: { ziele: [
      "Du kannst die Abhängigkeiten zwischen Geschäftsprozessen und Assets je nach Schutzbedarf dokumentieren.",
      "Du kannst Assets Zielobjektkategorien zuordnen und die Vererbung auf übergeordnete Kategorien anwenden.",
      "Du kannst erklären, wie das Anforderungspaket entsteht."
    ] },
    ps3: { ziele: [
      "Du kannst den Umsetzungsstatus nach Modalverb bewerten und temporäre von dauerhafter Nichterfüllung unterscheiden.",
      "Du kannst die Mindestkriterien der Risikobetrachtung anwenden.",
      "Du kannst einen Umsetzungsplan mit Maßnahmen, Zuständigkeiten und Nachweisen aufstellen."
    ] },
    ps4: { ziele: [
      "Du kannst die Instrumente der Überwachung (Leistungsbewertung, internes Audit, Managementbewertung, Monitoring, Validierung) unterscheiden.",
      "Du kannst die Inhalte eines Managementberichts auswählen."
    ] },
    ps5: { ziele: [
      "Du kannst Ursachen von Nicht-Konformitäten analysieren.",
      "Du kannst den Weg von der Verbesserung bis zur Wirksamkeitsprüfung beschreiben."
    ] }
  },

  bcm: {
    initiierung: { ziele: [
      "Du kannst die passende BCMS-Stufe (Reaktiv, Aufbau, Standard) für eine Institution begründen.",
      "Du kannst die Inhalte einer Entscheidungsvorlage für die Leitung zusammenstellen."
    ] },
    konzeption: { ziele: [
      "Du kannst Störung, Notfall und Krise mit Eskalationsstufen abgrenzen.",
      "Du kannst die Rollen des BCMS zuordnen und die Inhalte einer BCMS-Leitlinie benennen."
    ] },
    bao: { ziele: [
      "Du kannst den Stab der Besonderen Aufbauorganisation zusammensetzen.",
      "Du kannst Ereignismeldungen bewerten und den richtigen Weg der Alarmierung wählen."
    ] },
    bia: { minuten: 50, ziele: [
      "Du kannst zeitkritische Geschäftsprozesse identifizieren.",
      "Du kannst MTPD, RTO, RPO und Notbetriebsniveau festlegen und die RTO aus der MTPD ableiten.",
      "Du kannst die Ressourcenabhängigkeiten eines Geschäftsprozesses erheben."
    ] },
    sollist: { ziele: [
      "Du kannst geforderte und tatsächliche Wiederanlaufzeiten von Ressourcen vergleichen und Lücken erkennen."
    ] },
    risiko: { ziele: [
      "Du kannst Gefährdungen für die Verfügbarkeit zeitkritischer Prozesse einschätzen und eine Behandlung wählen."
    ] },
    strategien: { ziele: [
      "Du kannst BC-Strategien nach Kriterien bewerten.",
      "Du kannst BC-Lösungen aus Strategien ableiten."
    ] },
    plaene: { ziele: [
      "Du kannst Geschäftsfortführungspläne und Wiederanlaufpläne unterscheiden.",
      "Du kannst die Inhalte eines Geschäftsfortführungsplans benennen."
    ] },
    ueben: { ziele: [
      "Du kannst für ein Übungsziel die passende Übungsart wählen."
    ] },
    verbesserung: { ziele: [
      "Du kannst die Eingaben einer Managementbewertung des BCMS benennen.",
      "Du kannst Korrektur- von Verbesserungsmaßnahmen unterscheiden."
    ] }
  }
};

/*
 * Wegempfehlung für den Einstieg (Startseite). Drei Fragen, die Antwort-Kennungen bilden den Schlüssel.
 * Jede Empfehlung nennt die Reihenfolge der Vorgehensweisen und eine Begründung.
 */
GS.einstieg = {
  fragen: [
    { id: "ziel", frage: "Was willst du lernen?", optionen: [
      { k: "isms", label: "Ein Sicherheitskonzept nach IT-Grundschutz (BSI-Standard 200-2)" },
      { k: "gspp", label: "Die neue Methodik Grundschutz++ (BSI-Standard 300-1)" },
      { k: "bcm", label: "Notfallmanagement (BSI-Standard 200-4)" }
    ] },
    { id: "vorwissen", frage: "Wie viel Vorwissen hast du?", optionen: [
      { k: "neu", label: "Ich bin neu im Thema" },
      { k: "grund", label: "Ich kenne die Grundbegriffe des IT-Grundschutzes" },
      { k: "praxis", label: "Ich habe schon Sicherheitskonzepte nach BSI-Standard 200-2 erstellt" }
    ] },
    { id: "lage", frage: "Wie sieht deine Lage aus?", optionen: [
      { k: "start", label: "Eine Institution fängt ohne Sicherheitskonzept an" },
      { k: "bestand", label: "Es gibt schon ein Sicherheitskonzept, das ausgebaut oder umgestellt werden soll" },
      { k: "methode", label: "Ich will vor allem die Methode verstehen (Ausbildung, Beratung)" }
    ] }
  ],

  /* Regeln von oben nach unten; die erste passende gilt. "*" passt auf jede Antwort. */
  regeln: [
    { wenn: { ziel: "isms", vorwissen: "neu" }, weg: ["standard", "basis", "kern"],
      grund: "Die Standard-Absicherung zeigt alle Schritte eines Sicherheitskonzepts vollständig. Basis- und Kern-Absicherung sind danach leichter einzuordnen, weil sie Schritte weglassen oder bündeln." },
    { wenn: { ziel: "isms", lage: "start" }, weg: ["basis", "kern", "standard"], pfad: true,
      grund: "So geht eine Institution ohne Sicherheitskonzept typischerweise vor: schnell in der Breite (Basis), dann die Kronjuwelen in der Tiefe (Kern), mittelfristig vollständig (Standard). Der Gesamtpfad zeigt, was dabei übergeben wird." },
    { wenn: { ziel: "isms", lage: "bestand" }, weg: ["standard", "kern"],
      grund: "Ein vorhandenes Sicherheitskonzept wird in der Regel nach der Standard-Absicherung fortgeschrieben; die Kern-Absicherung zeigt, wie besonders schützenswerte Bereiche vertieft werden." },
    { wenn: { ziel: "isms", lage: "methode" }, weg: ["basis", "kern", "standard"], pfad: true,
      grund: "Wer die Methode verstehen will, lernt alle drei Vorgehensweisen in der Reihenfolge, in der sie aufeinander aufbauen." },
    { wenn: { ziel: "gspp", vorwissen: "neu" }, weg: ["gspp"], vergleich: true,
      grund: "Grundschutz++ ist in sich geschlossen und braucht kein Vorwissen aus BSI-Standard 200-2. Der Vergleich danach ordnet die Begriffe ein, die dir in der Praxis noch begegnen." },
    { wenn: { ziel: "gspp", lage: "bestand" }, weg: ["gspp"], vergleich: true, vergleichZuerst: true,
      grund: "Für die Umstellung zuerst den Vergleich 200-2 ↔ 300-1 durcharbeiten: Er zeigt, was sich ändert. Danach Grundschutz++ am selben Fallbeispiel." },
    { wenn: { ziel: "gspp" }, weg: ["gspp"], vergleich: true,
      grund: "Mit Vorwissen aus 200-2 lohnt sich der Vergleich nach Grundschutz++ besonders: Er zeigt die Unterschiede am selben Fallbeispiel." },
    { wenn: { ziel: "bcm", vorwissen: "neu" }, weg: ["bcm"], vergleich: true,
      grund: "Der BCM-Pfad ist eigenständig. Das Glossar hilft bei den Begriffen; der Vergleich ISMS ↔ BCM zeigt danach die Schnittstellen zur Informationssicherheit." },
    { wenn: { ziel: "bcm" }, weg: ["bcm"], vergleich: true,
      grund: "Mit Vorwissen aus dem IT-Grundschutz erkennst du im BCM-Pfad die Parallelen; der Vergleich ISMS ↔ BCM fasst die Schnittstellen zusammen." }
  ]
};
