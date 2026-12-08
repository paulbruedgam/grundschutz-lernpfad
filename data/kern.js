/*
 * Kern-Absicherung nach BSI-Standard 200-2, Kap. 7 – Stationen, Fallbeispiel-Übungen und Inhalte.
 * Gleiches Fallbeispiel (Brandtwerk Hydraulik GmbH, fiktiv). Anschluss an die Entscheidung aus der
 * Basis-Absicherung (GS.basis.entscheidung): Kronjuwelen = Gesamtbestand Konstruktions- und Kalkulationsdaten.
 * Texte sind eigene Zusammenfassungen. Anforderungen nach IT-Grundschutz-Kompendium Edition 2023.
 */
window.GS = window.GS || {};

GS.kern = {
  prozess: {
    vorher: ["Initiierung", "Organisation"],
    nachher: ["Aufrechterhaltung", "Ausweitung zur Standard-Absicherung"]
  },

  ausgangslage:
    "Die Basis-Absicherung ist umgesetzt. Die Geschäftsführung hat entschieden, als Zwischenschritt die Kronjuwelen abzusichern: " +
    "den Gesamtbestand der Konstruktionszeichnungen und Kalkulationsgrundlagen. Heute liegen diese Daten als Anhänge im ERP-System " +
    "und sind von allen 53 Clients der Verwaltung aus erreichbar.",

  stationen: [
    {
      id: "geltungsbereich", nr: 1, titel: "Geltungsbereich festlegen", quelle: "BSI-Standard 200-2, Kap. 7.2",
      status: "verfuegbar", modul: "kernGeltung",
      kurz: "Welcher bewusst kleine, abgeschottete Bereich umfasst alles, was die Kronjuwelen verarbeitet?",
      eingabe: "Entscheidung für die Kern-Absicherung, Ersterfassung",
      ergebnis: "Eingeschränkter Informationsverbund mit wenigen Schnittstellen"
    },
    {
      id: "kronjuwelen", nr: 2, titel: "Kronjuwelen identifizieren", quelle: "BSI-Standard 200-2, Kap. 7.3",
      status: "verfuegbar", modul: "kernKronjuwelen",
      kurz: "Welche Informationen und Geschäftsprozesse sind für den Fortbestand des Unternehmens entscheidend?",
      eingabe: "Geschäftsprozesse und Informationen des Geltungsbereichs",
      ergebnis: "Von der Leitung festgelegte Kronjuwelen"
    },
    {
      id: "struktur", nr: 3, titel: "Strukturanalyse und Schutzbedarf", quelle: "BSI-Standard 200-2, Kap. 7.4 und 7.5",
      status: "verfuegbar", modul: "kernStruktur",
      kurz: "Welche Objekte verarbeiten die Kronjuwelen, und wie hoch ist ihr Schutzbedarf?",
      eingabe: "Kronjuwelen und eingeschränkter Informationsverbund",
      ergebnis: "Objektliste und Schutzbedarf (hoch oder sehr hoch)"
    },
    {
      id: "check", nr: 4, titel: "Modellierung und Check", quelle: "BSI-Standard 200-2, Kap. 7.6 und 7.7",
      status: "verfuegbar", modul: "kernCheck",
      kurz: "Sind die Basis- und Standard-Anforderungen für die Kronjuwelen vollständig erfüllt?",
      eingabe: "Objekte mit Schutzbedarf",
      ergebnis: "Modellierung und Soll-Ist-Vergleich mit Basis- und Standard-Anforderungen"
    },
    {
      id: "risiko", nr: 5, titel: "Risikoanalyse und Umsetzung", quelle: "BSI-Standard 200-2, Kap. 7.8 und 7.9",
      status: "verfuegbar", modul: "kernRisiko",
      kurz: "Welche zusätzlichen Maßnahmen braucht der sehr hohe Schutzbedarf, und wie geht es weiter?",
      eingabe: "Defizite und Schutzbedarf",
      ergebnis: "Zusätzliche Maßnahmen aus der Risikoanalyse, Umsetzungs- und Ausweitungsplan"
    }
  ],

  /* Station 1: Vorschläge für den eingeschränkten Informationsverbund */
  geltungVorschlaege: [
    {
      id: "V1", titel: "Gesamte Verwaltung",
      text: "Derselbe Bereich wie bei der Basis-Absicherung: Auftragsabwicklung, Personalabrechnung, alle Anwendungen, Server und 53 Clients.",
      loesung: "ungeeignet",
      begruendung: "Die Kern-Absicherung soll bewusst klein bleiben. Jedes zusätzliche Zielobjekt erhöht den Aufwand, weil alles auf das Niveau der Kronjuwelen gehoben werden müsste."
    },
    {
      id: "V2", titel: "ERP-System mit allen Nutzenden",
      text: "Die Daten bleiben im ERP. Betrachtet werden das ERP, der Datenbankserver, der Virtualisierungshost, der Verzeichnisdienst und alle Clients, die auf das ERP zugreifen.",
      loesung: "ungeeignet",
      begruendung: "Die Kronjuwelen wären mit der gesamten Büroumgebung verknüpft. Der Standard empfiehlt, kritische Informationen lieber in getrennten Umgebungen zu verarbeiten und Unbequemlichkeiten in Kauf zu nehmen."
    },
    {
      id: "V3", titel: "Abgeschottete Konstruktionsumgebung",
      text: "Zeichnungen und Kalkulationsgrundlagen werden in ein eigenes PDM-System auf einem eigenen Server in einem eigenen Netzsegment verlagert. Zugriff nur von sechs Arbeitsplätzen im Konstruktionsbüro; die Firewall trennt das Segment. In das ERP gelangen nur freigegebene Zeichnungsstände als PDF.",
      loesung: "geeignet",
      begruendung: "Klein, klar abgegrenzt, mit einer einzigen definierten Schnittstelle zum Büronetz. Diesen Bereich wählt Brandtwerk."
    },
    {
      id: "V4", titel: "Nur der PDM-Server",
      text: "Wie V3, aber betrachtet wird nur der Server, auf dem die Daten liegen.",
      loesung: "ungeeignet",
      begruendung: "Zum Verbund gehört alles, was zur Bearbeitung der Kronjuwelen nötig ist: Anwendung, Arbeitsplätze, Räume, Netzkomponenten und Datensicherung."
    }
  ],

  /* Station 2: Kandidaten für Kronjuwelen */
  kandidaten: [
    { id: "KJ1", titel: "Gesamtbestand der Konstruktionszeichnungen", loesung: "kronjuwel",
      begruendung: "Vollständig bei einem Wettbewerber, könnte er die Produktlinie nachbauen – existenzbedrohend. Der Standard nennt Baupläne ausdrücklich als typisches Beispiel." },
    { id: "KJ2", titel: "Kalkulationsgrundlagen (Kostensätze, Margen, Preisformeln)", loesung: "kronjuwel",
      begruendung: "Mit ihnen könnte ein Wettbewerber Brandtwerk bei jeder Ausschreibung gezielt unterbieten." },
    { id: "KJ3", titel: "Erfahrungswissen des Chefkonstrukteurs zu Dichtungsgeometrien, nirgends dokumentiert", loesung: "kronjuwel",
      begruendung: "Kronjuwelen können auch Wissen einzelner Personen sein. Hier droht vor allem der Verlust der Verfügbarkeit, etwa bei Ausscheiden oder Krankheit." },
    { id: "KJ4", titel: "Einzelne Zeichnung eines Standardzylinders, die mit dem Angebot an Kunden geht", loesung: "wichtig",
      begruendung: "Vertraulich, aber ein Abfluss ist nicht existenzbedrohend – sie verlässt das Haus ohnehin regelmäßig." },
    { id: "KJ5", titel: "Personaldaten der Lohnabrechnung", loesung: "wichtig",
      begruendung: "Hoher Schutzbedarf, aber kein existenzbedrohender Schaden für das Unternehmen. Sie bleiben Thema der Standard-Absicherung." },
    { id: "KJ6", titel: "PDM-System", loesung: "objekt",
      begruendung: "Kronjuwelen sind Informationen oder Geschäftsprozesse, keine Anwendungen oder IT-Systeme. Das PDM-System erbt aber deren Schutzbedarf." },
    { id: "KJ7", titel: "Kundenliste mit Ansprechpartnern", loesung: "wichtig",
      begruendung: "Für den Vertrieb wichtig, ein Abfluss wäre ärgerlich, aber nicht existenzbedrohend." }
  ],

  /* Station 3: Objekte des Kern-Informationsverbunds */
  objekte: [
    { id: "A5", typ: "Anwendung", name: "PDM-System (Konstruktions- und Kalkulationsarchiv)", loesung: "dazu", begruendung: "Verarbeitet die Kronjuwelen." },
    { id: "S5", typ: "IT-System", name: "PDM-Server (eigene Hardware, Linux)", loesung: "dazu", begruendung: "Speichert die Kronjuwelen." },
    { id: "C4", typ: "IT-System", name: "Konstruktionsarbeitsplätze (6 Clients, Windows 11)", loesung: "dazu", begruendung: "Einziger Zugang zum PDM-System." },
    { id: "R5", typ: "Raum", name: "Konstruktionsbüro", loesung: "dazu", begruendung: "Hier stehen die Arbeitsplätze, hier liegen auch Ausdrucke." },
    { id: "R1", typ: "Raum", name: "Serverraum", loesung: "dazu", begruendung: "Der PDM-Server steht im vorhandenen Serverraum." },
    { id: "N1", typ: "IT-System", name: "Firewall", loesung: "dazu", begruendung: "Trennt das Konstruktionssegment vom Büronetz – ihre Konfiguration entscheidet über den Schutz." },
    { id: "D1", typ: "IT-System", name: "Bandlaufwerk für die Sicherung des PDM-Servers", loesung: "dazu", begruendung: "Die Sicherungen enthalten die vollständigen Kronjuwelen." },
    { id: "K3", typ: "Verbindung", name: "Export freigegebener Zeichnungsstände als PDF in das ERP", loesung: "schnittstelle", begruendung: "Einzige vorgesehene Verbindung in das Büronetz; sie wird beschrieben und kontrolliert." },
    { id: "A1", typ: "Anwendung", name: "ERP-System", loesung: "nicht", begruendung: "Erhält nur freigegebene PDFs und liegt damit außerhalb – das ist der Zweck der Abschottung." },
    { id: "C1", typ: "IT-System", name: "Clients der Verwaltung", loesung: "nicht", begruendung: "Haben keinen Zugriff mehr auf das PDM-System." }
  ],

  /* Station 3: Schutzbedarf der Kronjuwelen je Grundwert */
  schutzbedarf: [
    { id: "KJ1-v", titel: "Konstruktionszeichnungen – Vertraulichkeit", text: "Ein vollständiger Abfluss an einen Wettbewerber würde Umsätze weit über 500.000 € kosten und die Existenz gefährden.", loesung: "sh",
      begruendung: "Existenzbedrohender Schaden – sehr hoch." },
    { id: "KJ1-i", titel: "Konstruktionszeichnungen – Integrität", text: "Eine unbemerkte Änderung von Maßen oder Druckangaben kann zu Fehlproduktion ganzer Serien führen; bei Hydraulikzylindern unter Druck sind auch Unfälle möglich.", loesung: "sh",
      begruendung: "Mögliche Gefahr für Leib und Leben sowie Rückrufkosten – sehr hoch." },
    { id: "KJ1-a", titel: "Konstruktionszeichnungen – Verfügbarkeit", text: "Ohne Zeichnungen keine Sonderanfertigungen. Ein Ausfall des Zugriffs von einem Arbeitstag lässt sich mit Ausdrucken laufender Aufträge überbrücken; ein endgültiger Verlust des Bestands wäre existenzbedrohend.", loesung: "sh",
      begruendung: "Maßgeblich ist der schwerste realistische Schaden – der endgültige Verlust. Wie das Buchverlag-Beispiel im Standard zeigt, kann Vernichtung schwerer wiegen als Offenlegung." },
    { id: "KJ2-v", titel: "Kalkulationsgrundlagen – Vertraulichkeit", text: "Ein Wettbewerber könnte Brandtwerk bei Ausschreibungen systematisch unterbieten; geschätzter Schaden über 500.000 € pro Jahr.", loesung: "sh",
      begruendung: "Über 500.000 € – sehr hoch." },
    { id: "KJ2-i", titel: "Kalkulationsgrundlagen – Integrität", text: "Falsche Kostensätze führen zu Verlustaufträgen, bis die Nachkalkulation den Fehler aufdeckt; geschätzt bis 200.000 €.", loesung: "h",
      begruendung: "Zwischen 50.000 € und 500.000 € – hoch." },
    { id: "KJ2-a", titel: "Kalkulationsgrundlagen – Verfügbarkeit", text: "Angebote haben Fristen von wenigen Tagen. Ohne Kalkulation können ab dem zweiten Tag keine Angebote abgegeben werden; die Grundlagen lassen sich aus Sicherungen wiederherstellen.", loesung: "h",
      begruendung: "Ausfall höchstens ein Arbeitstag tolerierbar – hoch." }
  ],

  /* Station 4: Modellierung des Kern-Verbunds */
  modellierung: [
    { id: "IV", bausteine: ["ISMS.1", "ORP.1", "ORP.2", "ORP.3", "ORP.4", "CON.3", "OPS.1.1.3", "OPS.1.1.4", "DER.2.1", "NET.1.1"], hinweis: "Prozessbausteine gelten für den eingeschränkten Verbund; Ergebnisse der Basis-Absicherung werden übernommen." },
    { id: "A5", bausteine: ["APP.6"], hinweis: "Kein spezifischer Baustein für PDM – zusätzlich Risikoanalyse." },
    { id: "S5", bausteine: ["SYS.1.1", "SYS.1.3"], hinweis: "Linux-Server auf eigener Hardware." },
    { id: "C4", bausteine: ["SYS.2.1", "SYS.2.2.3"], hinweis: "Stationäre Windows-Clients." },
    { id: "N1", bausteine: ["NET.3.2"], hinweis: "Segmentierung des Konstruktionsnetzes." },
    { id: "R1", bausteine: ["INF.2"], hinweis: "Vorhandener Serverraum." },
    { id: "R5", bausteine: ["INF.7"], hinweis: "Büroraum mit vertraulichen Ausdrucken." }
  ],

  /* Station 4, Übung 1: Welche Anforderungen umfasst der Kern-Check? */
  typFilter: [
    { id: "SYS.1.1.A2", baustein: "SYS.1.1", titel: "Authentisierung an Servern", typ: "Basis" },
    { id: "SYS.1.1.A24", baustein: "SYS.1.1", titel: "Sicherheitsprüfungen für Server", typ: "Standard" },
    { id: "SYS.1.1.A34", baustein: "SYS.1.1", titel: "Festplattenverschlüsselung", typ: "Hoch" },
    { id: "NET.3.2.A18", baustein: "NET.3.2", titel: "Administration über ein gesondertes Managementnetz", typ: "Standard" },
    { id: "CON.3.A13", baustein: "CON.3", titel: "Einsatz kryptografischer Verfahren bei der Datensicherung", typ: "Hoch" },
    { id: "INF.7.A7", baustein: "INF.7", titel: "Geeignete Aufbewahrung dienstlicher Unterlagen und Datenträger", typ: "Standard" },
    { id: "ORP.4.A21", baustein: "ORP.4", titel: "Mehr-Faktor-Authentisierung", typ: "Hoch" },
    { id: "CON.3.A5", baustein: "CON.3", titel: "Regelmäßige Datensicherung", typ: "Basis" }
  ],

  /* Station 4, Übung 2: Soll-Ist-Vergleich mit Basis- und Standard-Anforderungen */
  check: [
    {
      id: "SYS.1.1.A2", baustein: "SYS.1.1", ziel: "S5", typ: "Basis",
      titel: "Authentisierung an Servern",
      aspekt: "Die Anmeldung am Server ist dem Schutzbedarf angemessen, besonders für administrative Zugänge.",
      interview: "Administrator: „Am PDM-Server melden sich nur zwei Admins an, mit eigenen Konten, langen Passwörtern und Hardware-Token.“ Die Konfiguration wurde gezeigt.",
      status: "ja", begruendung: "Angemessene Authentisierung nachgewiesen."
    },
    {
      id: "SYS.1.1.A6", baustein: "SYS.1.1", ziel: "S5", typ: "Basis",
      titel: "Deaktivierung nicht benötigter Dienste",
      aspekt: "Nicht benötigte Rollen, Dienste und Firmware-Funktionen sind deaktiviert oder deinstalliert.",
      interview: "Administrator: „Auf dem Server laufen noch Druck- und Dateifreigabedienste aus der Grundinstallation. Der Server steht ja im eigenen Segment – das Risiko nehmen wir in Kauf, ich würde die Anforderung auf entbehrlich setzen.“",
      status: "nein",
      begruendung: "Die Dienste sind vorhanden und nicht benötigt. „Entbehrlich“ passt nur, wenn eine Anforderung nicht relevant ist; das Risiko einer Basis-Anforderung darf nicht übernommen werden (BSI-Standard 200-2, Kap. 8.4)."
    },
    {
      id: "SYS.1.1.A24", baustein: "SYS.1.1", ziel: "S5", typ: "Standard",
      titel: "Sicherheitsprüfungen für Server",
      aspekt: "Server werden regelmäßig auf Einhaltung der Sicherheitsvorgaben und auf Schwachstellen geprüft.",
      interview: "IT-Leiter: „Geprüft wurde der Server nur bei der Inbetriebnahme. Regelmäßige Tests sind nicht geplant.“",
      status: "nein", begruendung: "Keine regelmäßigen Sicherheitsprüfungen."
    },
    {
      id: "NET.3.2.A18", baustein: "NET.3.2", ziel: "N1", typ: "Standard",
      titel: "Administration über ein gesondertes Managementnetz",
      aspekt: "Die Firewall wird nur über ein separates Managementnetz administriert; die Verwaltung über das Datennetz ist deaktiviert.",
      interview: "Administrator: „Die Firewall verwalte ich über ihre Weboberfläche aus dem Büronetz.“",
      status: "nein", begruendung: "Administration über das Datennetz, kein Managementnetz."
    },
    {
      id: "INF.7.A7", baustein: "INF.7", ziel: "R5", typ: "Standard",
      titel: "Geeignete Aufbewahrung dienstlicher Unterlagen und Datenträger",
      aspekt: "Vertrauliche Dokumente und Datenträger werden verschlossen aufbewahrt; geeignete Behältnisse sind vorhanden.",
      interview: "Begehung: Abschließbare Schränke sind vorhanden. Auf zwei Schreibtischen liegen nach Feierabend Ausdrucke von Kalkulationsblättern offen.",
      status: "teilweise", begruendung: "Behältnisse vorhanden, die Anweisung wird nicht durchgehend befolgt."
    },
    {
      id: "CON.3.A5", baustein: "CON.3", ziel: "IV", typ: "Basis",
      titel: "Regelmäßige Datensicherung",
      aspekt: "Datensicherungen werden gemäß Sicherungsplan erstellt; Beteiligte kennen ihre Aufgaben.",
      interview: "Administrator: „Der PDM-Server wird nachts vollständig auf Band gesichert, laut Plan mit Wochen- und Monatsbändern.“ Protokolle der letzten vier Wochen liegen vor.",
      status: "ja", begruendung: "Sicherung nach Plan, durch Protokolle belegt."
    }
  ],

  /* Station 5: Maßnahmen – aus dem Check abgedeckt oder zusätzlich aus der Risikoanalyse? */
  massnahmen: [
    { id: "M1", titel: "Allowlist-Regelwerk zwischen Konstruktionssegment und Büronetz", meta: "NET.3.2.A2 (Basis)", loesung: "abgedeckt",
      begruendung: "Basis-Anforderung, bereits Teil des Checks." },
    { id: "M2", titel: "Verschlüsselte Sicherungsbänder mit getrennt verwahrtem Schlüssel", meta: "CON.3.A13 (erhöhter Schutzbedarf)", loesung: "zusaetzlich",
      begruendung: "Die Bänder enthalten den gesamten Bestand – bei sehr hoher Vertraulichkeit eine zusätzliche Maßnahme, für die die Hoch-Anforderung als Grundlage dient." },
    { id: "M3", titel: "Mehr-Faktor-Anmeldung für alle Nutzenden des PDM-Systems", meta: "ORP.4.A21 (erhöhter Schutzbedarf)", loesung: "zusaetzlich",
      begruendung: "Geht über Basis und Standard hinaus und wird wegen des sehr hohen Schutzbedarfs aus der Risikoanalyse übernommen." },
    { id: "M4", titel: "Festplattenverschlüsselung des PDM-Servers", meta: "SYS.1.1.A34 (erhöhter Schutzbedarf)", loesung: "zusaetzlich",
      begruendung: "Schützt bei Diebstahl oder Aussonderung von Datenträgern; aus der Risikoanalyse." },
    { id: "M5", titel: "Export nur freigegebener Zeichnungsstände als PDF mit Wasserzeichen", meta: "individuelle Maßnahme", loesung: "zusaetzlich",
      begruendung: "Kein Baustein deckt das PDM-System spezifisch ab; die Maßnahme entsteht in der Risikoanalyse zu G 0.19 Offenlegung schützenswerter Informationen." },
    { id: "M6", titel: "Nächtliche Vollsicherung nach Sicherungsplan", meta: "CON.3.A5 (Basis)", loesung: "abgedeckt",
      begruendung: "Basis-Anforderung, im Check bereits als erfüllt bewertet." },
    { id: "M7", titel: "Erfahrungswissen dokumentieren und eine Vertretung des Chefkonstrukteurs einarbeiten", meta: "individuelle Maßnahme", loesung: "zusaetzlich",
      begruendung: "Behandelt das Kronjuwel KJ3 (Wissen einer Person) gegen G 0.33 Personalausfall – das deckt kein technischer Baustein ab." }
  ],

  risiken: [
    { g: "G 0.19", ziel: "Konstruktionszeichnungen, Kalkulation", text: "Offenlegung durch unkontrollierten Export oder offen liegende Ausdrucke", massnahmen: "M5, Defizit INF.7.A7 beheben" },
    { g: "G 0.14", ziel: "PDM-Server, Sicherungsbänder", text: "Gezieltes Ausspähen über Schwachstellen oder gestohlene Bänder", massnahmen: "M2, M3, M4, Defizite SYS.1.1.A6, SYS.1.1.A24, NET.3.2.A18 beheben" },
    { g: "G 0.45", ziel: "Konstruktionszeichnungen", text: "Endgültiger Verlust des Bestands", massnahmen: "M6, ausgelagertes Monatsband, Wiederherstellungstest" },
    { g: "G 0.33", ziel: "Erfahrungswissen", text: "Ausfall des Chefkonstrukteurs", massnahmen: "M7" }
  ]
};

GS.inhalte = GS.inhalte || {};

GS.inhalte.kernGeltung = {
  ziel:
    "Die Kern-Absicherung konzentriert sich auf einen bewusst eingeschränkten Bereich: alle Teilprozesse, Anwendungen, IT-Systeme und Infrastrukturen, " +
    "die für die besonders kritischen Geschäftsprozesse und Informationen gebraucht werden. Der Bereich muss klar abgegrenzt und möglichst klein sein.",
  vorgehen: [
    { titel: "Kritischen Bereich bestimmen", text: "Welche Prozesse und Informationen sollen vorrangig geschützt werden? Gegebenenfalls gehören auch ICS-Systeme dazu." },
    { titel: "Klein halten", text: "Jedes weitere Zielobjekt erhöht die Komplexität – und muss auf das hohe Niveau der Kronjuwelen gehoben werden." },
    { titel: "Abschotten", text: "Kritische Informationen eher in getrennten Umgebungen verarbeiten, als sie mit der gesamten Büroumgebung zu verknüpfen." },
    { titel: "Anforderungsniveau festlegen", text: "Basis- und Standard-Anforderungen der relevanten Bausteine komplett umsetzen; wegen des erhöhten Schutzbedarfs folgt eine Risikoanalyse." }
  ],
  praxistipps: [
    "Unbequemlichkeiten bewusst in Kauf nehmen: Ein eigener Arbeitsplatz für Konstruktionsdaten ist billiger, als das ganze Büronetz auf „sehr hoch“ zu heben.",
    "Die Datensicherung gehört immer dazu – sie enthält die Kronjuwelen vollständig.",
    "Die Kern-Absicherung ist nur dann ein abgeschlossenes Projekt, wenn sie später in die Standard-Absicherung überführt wird; sonst wird sie fortlaufend überprüft und verbessert."
  ],
  quiz: [
    {
      frage: "Warum soll der Informationsverbund der Kern-Absicherung möglichst klein sein?",
      optionen: ["Weil das BSI eine Höchstzahl an Zielobjekten vorschreibt", "Weil jedes zusätzliche Objekt auf das hohe Schutzniveau der Kronjuwelen gebracht werden muss", "Weil kleine Verbünde keine Risikoanalyse brauchen", "Weil sonst keine Zertifizierung möglich ist"],
      richtig: 1,
      erklaerung: "Alles, was mit den Kronjuwelen verbunden ist, erbt deren hohen Schutzbedarf – Abschottung spart deshalb Aufwand."
    },
    {
      frage: "Welche Anforderungen müssen bei der Kern-Absicherung erfüllt werden?",
      optionen: ["Nur Basis-Anforderungen", "Basis- und Standard-Anforderungen komplett, ergänzt um Maßnahmen aus einer Risikoanalyse", "Nur Anforderungen für erhöhten Schutzbedarf", "Nur die Anforderungen der R1-Bausteine"],
      richtig: 1,
      erklaerung: "Wegen des erhöhten Schutzbedarfs reicht der Grundschutz allein nicht; die Hoch-Anforderungen dienen als Grundlage für zusätzliche Maßnahmen."
    },
    {
      frage: "Kann die Fertigungssteuerung (ICS) zum Verbund der Kern-Absicherung gehören?",
      optionen: ["Nein, ICS ist immer ausgeschlossen", "Ja, wenn sie für die besonders kritischen Prozesse benötigt wird", "Nur bei der Basis-Absicherung", "Nur mit Genehmigung des BSI"],
      richtig: 1,
      erklaerung: "Der Standard nennt ICS-Systeme ausdrücklich als möglichen Bestandteil."
    }
  ]
};

GS.inhalte.kernKronjuwelen = {
  ziel:
    "Kronjuwelen sind die Geschäftsprozesse und Informationen, die am wichtigsten für den Erhalt der Institution sind – deren Diebstahl, Zerstörung " +
    "oder Kompromittierung einen existenzbedrohenden Schaden bedeuten würde. Ihre Menge ist bewusst eng einzugrenzen; festgelegt werden sie von der Leitung.",
  vorgehen: [
    { titel: "Kandidaten sammeln", text: "Fachverantwortliche und ISB schlagen Informationen und Prozesse vor, die für essenzielle Geschäftsprozesse wesentlich sind." },
    { titel: "Eingrenzen", text: "Nur wenige Assets ragen deutlich heraus. Kronjuwelen sind Informationen oder Prozesse, nicht Anwendungen oder IT-Systeme." },
    { titel: "Unscheinbare Formen bedenken", text: "Auch Notizen, Gespräche oder das Wissen einzelner Personen können Kronjuwelen sein." },
    { titel: "Besitz klären", text: "Zuständigkeit (Responsibility) und Rechenschaftspflicht (Accountability) können bei verschiedenen Personen liegen." },
    { titel: "Leitung entscheidet", text: "Die Einstufung erfolgt durch die Leitungsebene – mit der Folge, dass angemessene, oft aufwendige Maßnahmen ergriffen werden müssen." }
  ],
  praxistipps: [
    "Eigene Beispiele für Kronjuwelen und für „nur wichtige“ Informationen formulieren – das schärft die Abgrenzung.",
    "Kronjuwelen können auch durch Kumulation entstehen: ein einzelnes Dokument ist unkritisch, der Gesamtbestand nicht.",
    "Der Schutzbedarf von Kronjuwelen kann sich ändern, etwa bei Produktneuheiten vor der Markteinführung."
  ],
  quiz: [
    {
      frage: "Wer legt verbindlich fest, welche Assets Kronjuwelen sind?",
      optionen: ["Der oder die ISB", "Die IT-Leitung", "Die Leitungsebene", "Das BSI"],
      richtig: 2,
      erklaerung: "Fachverantwortliche und ISB können vorschlagen; die Entscheidung trifft die Leitung, weil sie aufwendige Maßnahmen nach sich zieht."
    },
    {
      frage: "Welches dieser Objekte kann kein Kronjuwel sein?",
      optionen: ["Rezeptur eines Produkts", "Masterschlüssel für die Verschlüsselung", "Ein IT-System", "Strategiepapier für einen Firmenkauf"],
      richtig: 2,
      erklaerung: "Kronjuwelen sind Informationen oder Geschäftsprozesse. IT-Systeme verarbeiten sie und erben deren Schutzbedarf."
    },
    {
      frage: "Warum ist eine einzelne Zeichnung kein Kronjuwel, der Gesamtbestand aber schon?",
      optionen: ["Weil einzelne Zeichnungen nicht schützenswert sind", "Weil der existenzbedrohende Schaden erst durch die Kumulation entsteht", "Weil nur Datenbanken Kronjuwelen sein können", "Weil einzelne Zeichnungen der Personalabteilung gehören"],
      richtig: 1,
      erklaerung: "Der Standard beschreibt ausdrücklich Kronjuwelen, die durch Kumulation geschäftskritischer Werte entstehen."
    }
  ]
};

GS.inhalte.kernStruktur = {
  ziel:
    "Für den eingeschränkten Verbund werden Strukturanalyse und Schutzbedarfsfeststellung wie bei der Standard-Absicherung durchgeführt. " +
    "Bei den Kronjuwelen ist von „hoch“ oder „sehr hoch“ auszugehen – der Schutzbedarf muss trotzdem für jedes Asset einzeln begründet werden.",
  vorgehen: [
    { titel: "Objekte erfassen", text: "Anwendungen und gestützte Prozesse, organisatorische Rahmenbedingungen, vernetzte und nicht vernetzte IT-Systeme, Verbindungen nach innen und außen, Infrastruktur." },
    { titel: "Netzplan erstellen", text: "Der Netztopologieplan ist Ausgangspunkt für die technische Analyse – mit dem Konstruktionssegment und seiner einzigen Schnittstelle." },
    { titel: "Schutzbedarf je Grundwert", text: "Vertraulichkeit, Integrität und Verfügbarkeit getrennt betrachten; Folgeschäden realistisch einschätzen." },
    { titel: "Vererben", text: "Anwendungen, Systeme und Räume erben den Schutzbedarf der Kronjuwelen nach dem Maximumprinzip." }
  ],
  praxistipps: [
    "Neben den Kronjuwelen gibt es meist weitere Assets mit hohem Schutzbedarf – sie werden ebenfalls angemessen geschützt, wenn sie im Verbund liegen.",
    "Bei Kronjuwelen ist oft nicht die Offenlegung das schwerste Szenario, sondern Manipulation oder endgültiger Verlust.",
    "Die Methodik entspricht Kap. 8.1 und 8.2 – siehe Stationen 4 und 5 der Standard-Absicherung."
  ],
  quiz: [
    {
      frage: "Von welchem Schutzbedarf ist bei den Assets der Kern-Absicherung grundsätzlich auszugehen?",
      optionen: ["normal", "hoch oder sehr hoch", "nur sehr hoch", "Er wird nicht festgestellt"],
      richtig: 1,
      erklaerung: "Trotz dieser Annahme wird der Schutzbedarf jedes Assets einzeln eingeschätzt."
    },
    {
      frage: "Warum gehört das Bandlaufwerk zum Kern-Verbund?",
      optionen: ["Weil alle Geräte im Serverraum dazugehören", "Weil die Sicherungen die Kronjuwelen vollständig enthalten", "Weil das BSI es vorschreibt", "Es gehört nicht dazu"],
      richtig: 1,
      erklaerung: "Wer die Bänder hat, hat den gesamten Bestand."
    },
    {
      frage: "Welches Szenario bestimmt den Schutzbedarf eines Grundwerts?",
      optionen: ["Das wahrscheinlichste", "Das schwerste realistische", "Das billigste", "Immer der Datenabfluss"],
      richtig: 1,
      erklaerung: "Betrachtet wird der schwerste realistische Schaden einschließlich der Folgeschäden."
    }
  ]
};

GS.inhalte.kernCheck = {
  ziel:
    "Die Bausteine werden wie bei der Standard-Absicherung auf die Zielobjekte des eingeschränkten Verbunds abgebildet. Im IT-Grundschutz-Check werden " +
    "Basis- und Standard-Anforderungen geprüft; Anforderungen für erhöhten Schutzbedarf dienen anschließend als Grundlage für die Risikoanalyse.",
  vorgehen: [
    { titel: "Modellieren", text: "Prozessbausteine für den eingeschränkten Verbund, Systembausteine für PDM, Server, Clients, Firewall und Räume (Kap. 8.3)." },
    { titel: "Ergebnisse übernehmen", text: "Was im Basis-Check bereits erhoben wurde, wird übernommen und um die Standard-Anforderungen ergänzt." },
    { titel: "Soll-Ist-Vergleich", text: "Status ja, teilweise, nein oder entbehrlich – entbehrlich nur bei fehlender Relevanz oder wirksamer Alternativmaßnahme, mit Begründung." },
    { titel: "Defizite festhalten", text: "Nicht oder teilweise erfüllte Anforderungen zeigen die Verbesserungsmöglichkeiten." }
  ],
  praxistipps: [
    "Bei „entbehrlich“ über die Kreuzreferenztabelle prüfen, welche elementaren Gefährdungen betroffen sind.",
    "Das Risiko einer nicht erfüllten Basis-Anforderung kann nicht übernommen werden – sie muss umgesetzt werden.",
    "Für Anwendungen ohne spezifischen Baustein, hier das PDM-System, gleich die Risikoanalyse vormerken."
  ],
  quiz: [
    {
      frage: "Welche Anforderungstypen werden im IT-Grundschutz-Check der Kern-Absicherung geprüft?",
      optionen: ["Nur Basis", "Basis und Standard", "Nur Standard", "Nur erhöhter Schutzbedarf"],
      richtig: 1,
      erklaerung: "Anforderungen für erhöhten Schutzbedarf fließen über die Risikoanalyse ein."
    },
    {
      frage: "Ein Administrator will eine nicht erfüllte Basis-Anforderung auf „entbehrlich“ setzen, weil das Restrisiko klein sei. Was gilt?",
      optionen: ["Zulässig mit Unterschrift der Leitung", "Nicht zulässig – das Risiko einer Basis-Anforderung kann nicht übernommen werden", "Zulässig, wenn der Server in einem eigenen Segment steht", "Zulässig bei der Kern-, nicht bei der Standard-Absicherung"],
      richtig: 1,
      erklaerung: "„Entbehrlich“ heißt: nicht relevant oder durch Alternativmaßnahmen behandelt – nicht: Risiko akzeptiert."
    },
    {
      frage: "Wie wird das PDM-System modelliert?",
      optionen: ["Gar nicht", "Mit APP.6 Allgemeine Software und zusätzlich einer Risikoanalyse", "Mit APP.4.3 Relationale Datenbanken", "Mit SYS.1.5 Virtualisierung"],
      richtig: 1,
      erklaerung: "Ohne spezifischen Baustein greift APP.6; die spezifischen Gefährdungen deckt eine Risikoanalyse ab."
    }
  ]
};

GS.inhalte.kernRisiko = {
  ziel:
    "Standard-Anforderungen bieten normalerweise angemessenen Schutz. Bei hohem oder sehr hohem Schutzbedarf – bei Kronjuwelen die Regel – wird geprüft, " +
    "welche zusätzlichen oder höherwertigen Maßnahmen nötig sind, meist mit einer Risikoanalyse nach BSI-Standard 200-3. Danach werden die Maßnahmen umgesetzt und regelmäßig überprüft.",
  vorgehen: [
    { titel: "Risikoanalyse", text: "Für die Kronjuwelen sind alle elementaren Gefährdungen relevant – mit Fokus auf Angreifern, ohne Umwelteinflüsse und Fehlhandlungen zu vergessen." },
    { titel: "Zusätzliche Maßnahmen", text: "Anforderungen für erhöhten Schutzbedarf aus den Bausteinen als Grundlage nutzen, individuelle Maßnahmen ergänzen; Kosten und Wirksamkeit abwägen." },
    { titel: "Umsetzen", text: "Die konsolidierten Maßnahmen werden nach Kap. 9 geplant und umgesetzt." },
    { titel: "Aufrechterhalten und ausweiten", text: "Regelmäßig prüfen, ob die Maßnahmen zur Gefährdungslage passen, und weitere Bereiche schützen – mit der Basis- oder Standard-Absicherung." }
  ],
  praxistipps: [
    "Für die Risikoanalyse bei Kronjuwelen externe Fachleute hinzuziehen – die Qualität hängt vom Fachwissen des Teams ab.",
    "Organisatorische Maßnahmen nicht vergessen: Wissen dokumentieren und Vertretungen aufbauen.",
    "Die Kern-Absicherung ist der Ausgangspunkt für die Standard-Absicherung, nicht ihr Ersatz."
  ],
  quiz: [
    {
      frage: "Welche Rolle spielen die Anforderungen für erhöhten Schutzbedarf (H) in der Kern-Absicherung?",
      optionen: ["Sie sind verpflichtend wie Basis-Anforderungen", "Sie dienen als Grundlage für zusätzliche Maßnahmen aus der Risikoanalyse", "Sie werden ignoriert", "Sie ersetzen die Standard-Anforderungen"],
      richtig: 1,
      erklaerung: "Sie sind Beispiele, aus denen individuelle Maßnahmen für den erhöhten Schutzbedarf abgeleitet werden."
    },
    {
      frage: "Welche elementaren Gefährdungen sind für Kronjuwelen relevant?",
      optionen: ["Nur Angriffe", "Alle – mit Fokus auf Angreifern", "Nur Umwelteinflüsse", "Nur die der modellierten Bausteine"],
      richtig: 1,
      erklaerung: "Umwelteinflüsse und menschliche Fehlhandlungen dürfen über dem Fokus auf Angreifer nicht vergessen werden."
    },
    {
      frage: "Wie geht es nach der Kern-Absicherung weiter?",
      optionen: ["Das Projekt ist abgeschlossen", "Maßnahmen umsetzen, regelmäßig überprüfen und weitere Bereiche mit Basis- oder Standard-Absicherung schützen", "Nur noch jährliche Audits", "Wechsel zur Basis-Absicherung für die Kronjuwelen"],
      richtig: 1,
      erklaerung: "Ziel bleibt ein vollständiges Sicherheitskonzept nach der Standard-Absicherung."
    }
  ]
};
