/*
 * Rahmenschritte der Kern-Absicherung nach BSI-Standard 200-2:
 * Initiierung (Kap. 3, 3.3.2, 7.1), Organisation (Kap. 4, 7.8), Dokumentation (Kap. 5) und Aufrechterhaltung (Kap. 7.9, 10),
 * zugeschnitten auf den Schritt von der Basis- zur Kern-Absicherung.
 * Gleiches Fallbeispiel (Brandtwerk Hydraulik GmbH, fiktiv). Texte sind eigene Zusammenfassungen, keine Zitate.
 */
window.GS = window.GS || {};

GS.kernRahmen = {
  /* Station 1, Übung 1: Was ist aus der Basis-Absicherung schon da? */
  vorhanden: [
    { id: "I1", titel: "Leitlinie zur Informationssicherheit", loesung: "uebernehmen",
      begruendung: "Die Leitlinie gilt weiter; ihre Strategie nennt die Kern-Absicherung bereits als nächsten Schritt." },
    { id: "I2", titel: "Ergebnisse des IT-Grundschutz-Checks und Realisierungsplan der Basis-Absicherung", loesung: "uebernehmen",
      begruendung: "Sie bleiben gültig; der Kern-Check ergänzt für den Kern-Verbund die Standard-Anforderungen." },
    { id: "I3", titel: "Ersterfassung der Prozesse, Anwendungen und IT-Systeme", loesung: "anpassen",
      begruendung: "Sie wird um die Kronjuwelen ergänzt: wo die Konstruktions- und Kalkulationsdaten liegen und auf welchen Wegen sie fließen." },
    { id: "I4", titel: "Sicherheitsorganisation mit ISB und Vertretung", loesung: "anpassen",
      begruendung: "Für das Kern-Projekt kommen IS-Management-Team, Koordinierungsausschuss und Fachverantwortliche für die Kronjuwelen hinzu." },
    { id: "I5", titel: "Managemententscheidung für die Kern-Absicherung mit Geltungsbereich und Ressourcen", loesung: "neu",
      begruendung: "Die Wahl der Vorgehensweise ist eine Managemententscheidung (Kap. 3.3.5) – auch beim Wechsel." },
    { id: "I6", titel: "Ziele und Erfolgskriterien für das Kern-Projekt", loesung: "neu",
      begruendung: "Zum Beispiel: Der Bestand ist nur noch aus dem Konstruktionssegment erreichbar und vollständig wiederherstellbar." }
  ],

  /* Station 1, Übung 2: Aussagen zur Entscheidung für die Kern-Absicherung (Kap. 3.3.2, 7.1, 7.2) */
  aussagen: [
    { id: "A1", titel: "Brandtwerk hat eindeutig benennbare Kronjuwelen: den Gesamtbestand der Konstruktions- und Kalkulationsdaten.", loesung: "richtig",
      begruendung: "Eindeutig benennbare Assets mit existenzbedrohendem Schadenspotenzial sind ein Kriterium für die Kern-Absicherung (Kap. 3.3.2)." },
    { id: "A2", titel: "Der Bereich mit deutlich erhöhtem Schutzbedarf ist klein und lässt sich zügig abgrenzen.", loesung: "richtig",
      begruendung: "Auch das ist ein Kriterium der Kern-Absicherung (Kap. 3.3.2)." },
    { id: "A3", titel: "Kleinere Vorfälle außerhalb der Kronjuwelen sind vorerst tragbar; dort wirkt die Basis-Absicherung.", loesung: "richtig",
      begruendung: "Kleinere, nicht existenzbedrohende Vorfälle müssen für die Kern-Absicherung akzeptabel sein (Kap. 3.3.2)." },
    { id: "A4", titel: "Mit vielen kleinen Schritten kommt Brandtwerk ohne hohe Anfangsinvestitionen voran.", loesung: "richtig",
      begruendung: "Genau darauf zielt die Kern-Absicherung (Kap. 7.2)." },
    { id: "A5", titel: "Nach der Umsetzung ist die Kern-Absicherung abgeschlossen und muss nicht weiter betrachtet werden.", loesung: "falsch",
      begruendung: "Sie ist Teil des Sicherheitsprozesses: Solange sie nicht in die Standard-Absicherung integriert ist, muss sie regelmäßig überprüft und verbessert werden (Kap. 7.1)." },
    { id: "A6", titel: "Die Kern-Absicherung ersetzt die Standard-Absicherung dauerhaft.", loesung: "falsch",
      begruendung: "Das Sicherheitskonzept der Kern-Absicherung ist die Basis für ein umfangreicheres nach der Standard-Absicherung (Kap. 7.1, 3.3)." }
  ],

  entscheidung: [
    ["Vorgehensweise", "Kern-Absicherung für die Konstruktions- und Kalkulationsdaten"],
    ["Begründung", "Eindeutig benennbare Kronjuwelen mit existenzbedrohendem Schadenspotenzial, kleiner und abgrenzbarer Bereich, Basis-Absicherung in der Breite umgesetzt"],
    ["Geltungsbereich", "Eingeschränkter Verbund um die Kronjuwelen; die Abgrenzung folgt in Station 4."],
    ["Ziele", "Bestand nur noch im Konstruktionssegment erreichbar, vollständig wiederherstellbar, Erfahrungswissen gesichert"],
    ["Ressourcen", "Höherer Zeitanteil des ISB für die Projektdauer, Budget für externe Unterstützung bei der Risikoanalyse"],
    ["Danach", "Regelmäßige Überprüfung, Ausweitung zur Standard-Absicherung"]
  ],

  /* Station 2, Übung 1: Wie organisiert Brandtwerk das Kern-Projekt? (Kap. 4, 7.8) */
  organisation: [
    { id: "P1", titel: "Einen IS-Koordinierungsausschuss für die Dauer des Kern-Projekts einberufen", loesung: "sinnvoll",
      begruendung: "Er wird bei Bedarf einberufen, etwa zur Planung größerer Projekte (Kap. 4.8)." },
    { id: "P2", titel: "Ein IS-Management-Team aus ISB, IT-Leitung, Datenschutzbeauftragter und Personalleitung bilden", loesung: "sinnvoll",
      begruendung: "Das Team unterstützt den ISB und koordiniert übergreifende Maßnahmen (Kap. 4.5)." },
    { id: "P3", titel: "Die Konstruktionsleitung als Fachverantwortliche für die Kronjuwelen benennen", loesung: "sinnvoll",
      begruendung: "Sie kennt Bestand, Nutzende und Abläufe und trägt die fachliche Verantwortung." },
    { id: "P4", titel: "Externe Fachleute für die Risikoanalyse hinzuziehen", loesung: "sinnvoll",
      begruendung: "Der Erfolg der Risikoanalyse hängt von den Fachkenntnissen des Teams ab; externe Unterstützung ist häufig sinnvoll (Kap. 7.8)." },
    { id: "P5", titel: "Den Zeitanteil des ISB für die Projektdauer erhöhen", loesung: "sinnvoll",
      begruendung: "Der ISB braucht ausreichende Ressourcen für seine Aufgaben (Kap. 4.4)." },
    { id: "P6", titel: "Das Kern-Projekt vollständig der IT-Abteilung übertragen und den ISB nur informieren", loesung: "nicht",
      begruendung: "Informationssicherheit ist nicht nur IT-Sicherheit; der ISB steuert den Sicherheitsprozess." },
    { id: "P7", titel: "Der Administrator des PDM-Systems prüft die Wirksamkeit der Zusatzmaßnahmen selbst", loesung: "nicht",
      begruendung: "Umsetzende und Prüfende sollen getrennt sein." }
  ],

  /* Station 2, Übung 2: Wer macht was im Kern-Projekt? */
  aufgaben: [
    { id: "X1", titel: "Die Kronjuwelen verbindlich festlegen", loesung: "leitung", begruendung: "Die Leitung legt die Kronjuwelen fest (Station 5)." },
    { id: "X2", titel: "Kandidaten für Kronjuwelen, ihre Speicherorte und Nutzenden benennen", loesung: "fach", begruendung: "Die Konstruktionsleitung kennt Bestand und Abläufe." },
    { id: "X3", titel: "Die Risikoanalyse methodisch begleiten und moderieren", loesung: "extern", begruendung: "Fachkundige Unterstützung von außen (Kap. 7.8)." },
    { id: "X4", titel: "Verbleibende Restrisiken übernehmen", loesung: "leitung", begruendung: "Restrisiken trägt die Leitung." },
    { id: "X5", titel: "Das Allowlist-Regelwerk zwischen Konstruktionssegment und Büronetz einrichten", loesung: "it", begruendung: "Technische Maßnahme M1." },
    { id: "X6", titel: "Erfahrungswissen dokumentieren und eine Vertretung des Chefkonstrukteurs einarbeiten", loesung: "fach", begruendung: "Maßnahme M7 liegt in der Konstruktion." },
    { id: "X7", titel: "Das Kern-Projekt steuern und der Leitung berichten", loesung: "isb", begruendung: "Der ISB steuert den Sicherheitsprozess." }
  ],

  /* Station 3, Übung 1: Welche Dokumente kommen hinzu? */
  dokumente: [
    { id: "N1", titel: "Liste der Kronjuwelen mit Begründung", loesung: "neu", begruendung: "Ergebnis von Station 5 (Kap. 7.3)." },
    { id: "N2", titel: "Strukturanalyse des Kern-Verbunds mit Netzplan des Konstruktionssegments", loesung: "neu", begruendung: "Ergebnis von Station 6 (Kap. 7.4)." },
    { id: "N3", titel: "Schutzbedarfsfeststellung der Kronjuwelen und der Objekte des Kern-Verbunds", loesung: "neu", begruendung: "Ergebnis von Station 7 (Kap. 7.5)." },
    { id: "N4", titel: "Risikoanalyse mit Gefährdungsübersicht und Risikobehandlung", loesung: "neu", begruendung: "Ergebnis von Station 10 (Kap. 7.8)." },
    { id: "N5", titel: "Leitlinie zur Informationssicherheit", loesung: "uebernommen", begruendung: "Gilt unverändert weiter." },
    { id: "N6", titel: "Ergebnisse des Basis-Checks für die Verwaltung", loesung: "uebernommen", begruendung: "Sie bleiben gültig und werden später in der Standard-Absicherung ergänzt." },
    { id: "N7", titel: "Schutzbedarfsfeststellung aller Geschäftsprozesse der Verwaltung", loesung: "standard", begruendung: "Die Kern-Absicherung betrachtet nur den eingeschränkten Verbund." },
    { id: "N8", titel: "Strukturanalyse des gesamten Informationsverbunds", loesung: "standard", begruendung: "Erst die Standard-Absicherung erfasst den gesamten Verbund." }
  ],

  /* Station 3, Übung 2: Bericht an die Geschäftsführung nach der Risikoanalyse (Kap. 5.2.1) */
  bericht: [
    { id: "R1", titel: "Verbleibende Restrisiken mit der Bitte um Übernahme", loesung: "bericht", begruendung: "Restrisiken entscheidet die Leitung." },
    { id: "R2", titel: "Die zusätzlichen Maßnahmen M2–M5 und M7 mit Kosten und Aufwand", loesung: "bericht", begruendung: "Entscheidungsgrundlage für Budget und Reihenfolge." },
    { id: "R3", titel: "Stand der Umsetzung nach Wellen", loesung: "bericht", begruendung: "Status und Fortschritt gehören in jeden Bericht." },
    { id: "R4", titel: "Empfehlung, wann die Ausweitung zur Standard-Absicherung beginnt", loesung: "bericht", begruendung: "Strategische Entscheidung der Leitung." },
    { id: "R5", titel: "Die vollständige Gefährdungsübersicht mit allen geprüften elementaren Gefährdungen", loesung: "technik", begruendung: "Arbeitsunterlage; im Bericht erscheinen nur die relevanten Risiken verdichtet." },
    { id: "R6", titel: "Das Firewall-Regelwerk zum Konstruktionssegment", loesung: "technik", begruendung: "Technisches Detail für die Betriebsdokumentation." },
    { id: "R7", titel: "Die Interviewprotokolle des Kern-Checks", loesung: "technik", begruendung: "Arbeitsunterlagen; im Bericht steht das Ergebnis." }
  ],

  /* Station 12, Übung 1: Kennzahlen und Prüfungen für die Kronjuwelen (Kap. 10) */
  pruefung: [
    { id: "K1", titel: "Zugriffe auf das PDM-System von außerhalb des Konstruktionssegments, monatlich aus dem Firewall-Protokoll (Soll: keine)", loesung: "geeignet", begruendung: "Messbar, automatisiert und direkt am Schutzziel." },
    { id: "K2", titel: "Ergebnis des Wiederherstellungstests aus dem ausgelagerten Monatsband, halbjährlich", loesung: "geeignet", begruendung: "Belegt, dass der endgültige Verlust (G 0.45) beherrscht wird." },
    { id: "K3", titel: "Anteil der PDM-Nutzenden mit Mehr-Faktor-Anmeldung", loesung: "geeignet", begruendung: "Misst den Umsetzungsstand von M3." },
    { id: "K4", titel: "Anteil der dokumentierten Konstruktionsverfahren und Stand der Einarbeitung der Vertretung", loesung: "geeignet", begruendung: "Misst den Fortschritt von M7 gegen den Personalausfall." },
    { id: "K5", titel: "Anzahl der Konstruktionszeichnungen im Bestand", loesung: "ungeeignet", begruendung: "Sagt nichts über die Sicherheit des Bestands aus." },
    { id: "K6", titel: "Höhe des IT-Budgets", loesung: "ungeeignet", begruendung: "Misst Ausgaben, nicht Wirksamkeit." },
    { id: "K7", titel: "Der Administrator des PDM-Systems bestätigt jährlich selbst, dass alle Maßnahmen wirken", loesung: "ungeeignet", begruendung: "Keine unabhängige Prüfung." }
  ],

  /* Station 12, Übung 2: Anlass für eine Überprüfung außerhalb des Routinetermins? (Kap. 7.9, 10) */
  anlaesse: [
    { id: "L1", titel: "Der Hersteller meldet eine kritische Schwachstelle im PDM-System.", loesung: "ja", begruendung: "Die Gefährdungslage für die Kronjuwelen ändert sich." },
    { id: "L2", titel: "Der Chefkonstrukteur kündigt.", loesung: "ja", begruendung: "Betrifft das Kronjuwel Erfahrungswissen und Maßnahme M7 unmittelbar." },
    { id: "L3", titel: "Ein Großkunde verlangt den elektronischen Austausch von Zeichnungen über eine neue Schnittstelle.", loesung: "ja", begruendung: "Eine neue Schnittstelle des Kern-Verbunds verändert Abgrenzung und Risiken." },
    { id: "L4", titel: "Gezielte Phishing-Versuche gegen die Konstruktion häufen sich.", loesung: "ja", begruendung: "Eine Häufung von Vorfällen ist ein Anlass, nicht auf den Routinetermin zu warten." },
    { id: "L5", titel: "Der Betreiber der Kantine wechselt.", loesung: "nein", begruendung: "Kein Bezug zu den Kronjuwelen." },
    { id: "L6", titel: "Ein Client der Personalabteilung wird ersetzt.", loesung: "nein", begruendung: "Außerhalb des Kern-Verbunds; das regelt der normale Betrieb unter der Basis-Absicherung." }
  ],

  messplan: [
    ["Zugriffe auf das PDM-System von außerhalb des Segments", "IT-Leitung", "monatlich, automatisch"],
    ["Wiederherstellungstest aus dem Monatsband", "Administration, geprüft durch den ISB", "halbjährlich"],
    ["Mehr-Faktor-Anmeldung im PDM-System", "IT-Leitung", "quartalsweise"],
    ["Wissensdokumentation und Vertretung in der Konstruktion", "Konstruktionsleitung", "halbjährlich"],
    ["Internes Audit des Kern-Verbunds durch eine nicht beteiligte Person", "Qualitätsmanagement", "jährlich"],
    ["Überprüfung der Risikoanalyse", "ISB mit Konstruktionsleitung", "jährlich und bei Anlass"]
  ]
};

GS.inhalte = GS.inhalte || {};

GS.inhalte.kernInitiierung = {
  ziel:
    "Die Kern-Absicherung setzt bei Brandtwerk auf der Basis-Absicherung auf. Leitlinie und Check-Ergebnisse gelten weiter; neu sind die Managemententscheidung für den Wechsel, " +
    "Ziele und Ressourcen für das Kern-Projekt und eine Ersterfassung, die die Kronjuwelen sichtbar macht. Die Kern-Absicherung ist kein Einmalprojekt, sondern Teil des Sicherheitsprozesses.",
  vorgehen: [
    { titel: "Bestand sichten", text: "Was aus der Basis-Absicherung gilt weiter, was muss angepasst werden?" },
    { titel: "Kriterien prüfen", text: "Eindeutig benennbare Kronjuwelen, kleiner und abgrenzbarer Bereich mit deutlich erhöhtem Schutzbedarf, kleinere Vorfälle tragbar (Kap. 3.3.2)." },
    { titel: "Ersterfassung ergänzen", text: "Speicherorte, Wege und Nutzende der Kronjuwelen aufnehmen (Kap. 3.2.4)." },
    { titel: "Entscheiden", text: "Vorgehensweise, Geltungsbereich, Ziele und Ressourcen als Managemententscheidung festhalten (Kap. 3.3.5)." }
  ],
  praxistipps: [
    "Ziele für das Kern-Projekt messbar formulieren – sie werden in der Aufrechterhaltung zu Kennzahlen.",
    "Den Wechsel in der Leitlinie nicht neu erfinden: Die Strategie nennt den Weg bereits.",
    "Gleich festhalten, wann die Ausweitung zur Standard-Absicherung beginnen soll."
  ],
  quiz: [
    {
      frage: "Welches Kriterium spricht für die Kern-Absicherung?",
      optionen: ["Alle Prozesse haben einen ähnlichen Schutzbedarf", "Es gibt eindeutig benennbare Assets mit existenzbedrohendem Schadenspotenzial", "Es gibt noch keine Leitlinie", "Die Institution will sofort zertifiziert werden"],
      richtig: 1,
      erklaerung: "Kronjuwelen sind das zentrale Kriterium (Kap. 3.3.2)."
    },
    {
      frage: "Wann darf die Kern-Absicherung als abgeschlossenes Projekt gelten?",
      optionen: ["Nach der Umsetzung der Maßnahmen", "Nach einem Jahr", "Wenn sie in die Standard-Absicherung integriert wird", "Nie – sie ersetzt das ISMS"],
      richtig: 2,
      erklaerung: "Bis dahin muss ihr Prozess regelmäßig überprüft und verbessert werden (Kap. 7.1)."
    },
    {
      frage: "Was passiert mit den Ergebnissen der Basis-Absicherung?",
      optionen: ["Sie werden verworfen", "Sie gelten weiter; der Kern-Check ergänzt für den Kern-Verbund die Standard-Anforderungen", "Sie werden durch die Risikoanalyse ersetzt", "Sie gelten nur noch für die Kronjuwelen"],
      richtig: 1,
      erklaerung: "Die Vorgehensweisen bauen aufeinander auf."
    }
  ]
};

GS.inhalte.kernOrganisation = {
  ziel:
    "Die Kern-Absicherung ist ein größeres Vorhaben mit hohem Schutzbedarf. Die schlanke Organisation der Basis-Absicherung wächst deshalb: Ein IS-Management-Team, ein Koordinierungsausschuss für das Projekt, " +
    "eine fachverantwortliche Stelle für die Kronjuwelen und gegebenenfalls externe Unterstützung für die Risikoanalyse kommen hinzu.",
  vorgehen: [
    { titel: "Team bilden", text: "IS-Management-Team zur Unterstützung des ISB (Kap. 4.5); Koordinierungsausschuss für die Projektdauer (Kap. 4.8)." },
    { titel: "Fachverantwortung klären", text: "Die Konstruktionsleitung kennt die Kronjuwelen und trägt die fachliche Verantwortung." },
    { titel: "Fachwissen sichern", text: "Für die Risikoanalyse externe Fachleute hinzuziehen, wenn das eigene Wissen nicht reicht (Kap. 7.8)." },
    { titel: "Ressourcen anpassen", text: "Zeitanteil des ISB für die Projektdauer erhöhen (Kap. 4.4)." }
  ],
  praxistipps: [
    "Den Ausschuss nach dem Projekt wieder auflösen – er ist keine Dauereinrichtung.",
    "Die Personen, die Maßnahmen umsetzen, nicht zugleich mit der Wirksamkeitsprüfung betrauen.",
    "Die Konstruktionsleitung früh einbinden; sie entscheidet mit, was im Alltag praktikabel ist."
  ],
  quiz: [
    {
      frage: "Wann wird ein IS-Koordinierungsausschuss einberufen?",
      optionen: ["Dauerhaft in jeder Institution", "Bei Bedarf, etwa für größere Projekte wie die Kern-Absicherung", "Nur bei Sicherheitsvorfällen", "Nur in Behörden"],
      richtig: 1,
      erklaerung: "Kap. 4.8: in der Regel keine Dauereinrichtung."
    },
    {
      frage: "Warum zieht Brandtwerk für die Risikoanalyse externe Fachleute hinzu?",
      optionen: ["Weil der Standard es vorschreibt", "Weil der Erfolg der Risikoanalyse von den Fachkenntnissen des Teams abhängt", "Weil der ISB nicht beteiligt sein darf", "Weil das BSI die Analyse abnimmt"],
      richtig: 1,
      erklaerung: "Kap. 7.8: Externe Unterstützung ist häufig sinnvoll."
    },
    {
      frage: "Wer übernimmt die verbleibenden Restrisiken?",
      optionen: ["Der ISB", "Die IT-Leitung", "Die Leitung", "Die externen Fachleute"],
      richtig: 2,
      erklaerung: "Restrisiken trägt die Leitung."
    }
  ]
};

GS.inhalte.kernDokumentation = {
  ziel:
    "Die Kern-Absicherung ergänzt die Dokumentation der Basis-Absicherung um alles, was die Kronjuwelen betrifft: Kronjuwelenliste, Strukturanalyse und Schutzbedarf des Kern-Verbunds, Kern-Check und Risikoanalyse. " +
    "Die Leitung erhält vor allem Entscheidungen über zusätzliche Maßnahmen und Restrisiken.",
  vorgehen: [
    { titel: "Übernehmen", text: "Leitlinie und Ergebnisse der Basis-Absicherung gelten weiter." },
    { titel: "Ergänzen", text: "Kronjuwelen, Strukturanalyse, Schutzbedarf, Modellierung, Check und Risikoanalyse des Kern-Verbunds dokumentieren." },
    { titel: "Schützen", text: "Die Dokumente beschreiben die Schutzmaßnahmen der wertvollsten Assets – sie werden eingestuft und nur dem Kern-Team zugänglich gemacht (Kap. 5.1)." },
    { titel: "Berichten", text: "Zusätzliche Maßnahmen, Restrisiken, Umsetzungsstand und Ausweitung an die Leitung (Kap. 5.2.1)." }
  ],
  praxistipps: [
    "Die Risikoanalyse nachvollziehbar dokumentieren – sie ist Grundlage für die jährliche Überprüfung.",
    "Restrisiken und ihre Übernahme durch die Leitung schriftlich festhalten.",
    "Den Bericht nach der Risikoanalyse auf die Entscheidungen beschränken, die die Leitung treffen muss."
  ],
  quiz: [
    {
      frage: "Welches Dokument entsteht erst in der Standard-Absicherung?",
      optionen: ["Liste der Kronjuwelen", "Risikoanalyse des Kern-Verbunds", "Strukturanalyse des gesamten Informationsverbunds", "Schutzbedarfsfeststellung der Kronjuwelen"],
      richtig: 2,
      erklaerung: "Die Kern-Absicherung betrachtet nur den eingeschränkten Verbund."
    },
    {
      frage: "Was gehört in den Bericht an die Leitung nach der Risikoanalyse?",
      optionen: ["Die vollständige Gefährdungsübersicht", "Restrisiken, zusätzliche Maßnahmen mit Kosten und der Umsetzungsstand", "Die Firewall-Regeln", "Die Interviewprotokolle"],
      richtig: 1,
      erklaerung: "Berichte an die Leitung sind kurz und entscheidungsorientiert (Kap. 5.2.1)."
    },
    {
      frage: "Warum werden die Dokumente der Kern-Absicherung besonders geschützt?",
      optionen: ["Weil das BSI es verlangt", "Weil sie Schutzmaßnahmen und Schwachstellen der wertvollsten Assets beschreiben", "Weil sie sehr umfangreich sind", "Weil sie öffentlich sind"],
      richtig: 1,
      erklaerung: "Wer sie kennt, kennt die Angriffspunkte der Kronjuwelen."
    }
  ]
};

GS.inhalte.kernAufrechterhaltung = {
  ziel:
    "Die Kern-Absicherung muss regelmäßig daraufhin überprüft werden, ob die Sicherheitsvorkehrungen noch zur aktuellen Gefährdungslage passen (Kap. 7.9). " +
    "Kennzahlen zu den Kronjuwelen zeigen, ob die Maßnahmen wirken; Anlässe wie neue Schwachstellen oder Personalwechsel lösen eine Überprüfung außerhalb des Routinetermins aus. " +
    "Danach folgt die Ausweitung zur Standard-Absicherung.",
  vorgehen: [
    { titel: "Messen", text: "Wenige Kennzahlen direkt an den Schutzzielen der Kronjuwelen, möglichst automatisiert (Kap. 10.1.1)." },
    { titel: "Unabhängig prüfen", text: "Internes Audit des Kern-Verbunds durch Personen, die nicht umgesetzt haben (Kap. 10.1.3)." },
    { titel: "Anlassbezogen prüfen", text: "Bei neuen Schwachstellen, Änderungen am Kern-Verbund oder Personalwechseln nicht auf den Routinetermin warten." },
    { titel: "Weiterentwickeln", text: "Ergebnisse übernehmen (Kap. 10.3) und die Ausweitung zur Standard-Absicherung planen (Kap. 7.9)." }
  ],
  praxistipps: [
    "Die Ziele aus der Initiierung als Kennzahlen weiterführen.",
    "Die Risikoanalyse mindestens jährlich mit der Konstruktionsleitung durchgehen.",
    "Jede neue Schnittstelle zum Konstruktionssegment als Änderung behandeln, die eine Überprüfung auslöst."
  ],
  quiz: [
    {
      frage: "Was muss bei der Kern-Absicherung regelmäßig überprüft werden?",
      optionen: ["Nur das Budget", "Ob die Sicherheitsvorkehrungen noch der aktuellen Gefährdungslage entsprechen", "Nur die Anzahl der Kronjuwelen", "Nichts, wenn alle Maßnahmen umgesetzt sind"],
      richtig: 1,
      erklaerung: "Kap. 7.9 fordert die regelmäßige Überprüfung."
    },
    {
      frage: "Welches Ereignis ist ein Anlass für eine Überprüfung außerhalb des Routinetermins?",
      optionen: ["Wechsel des Kantinenbetreibers", "Eine kritische Schwachstelle im PDM-System", "Austausch eines Clients in der Personalabteilung", "Ein neuer Wandkalender"],
      richtig: 1,
      erklaerung: "Die Gefährdungslage der Kronjuwelen ändert sich."
    },
    {
      frage: "Wie geht es nach erfolgreicher Kern-Absicherung strategisch weiter?",
      optionen: ["Zurück zur Basis-Absicherung", "Weitere Bereiche schützen und zur Standard-Absicherung ausweiten", "Das ISMS beenden", "Nur noch die Kronjuwelen betrachten"],
      richtig: 1,
      erklaerung: "Kap. 7.9: weitere Bereiche mit Basis- oder Standard-Absicherung schützen oder den Kern-Verbund erweitern."
    }
  ]
};
