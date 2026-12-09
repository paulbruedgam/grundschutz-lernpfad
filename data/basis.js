/*
 * Basis-Absicherung nach BSI-Standard 200-2, Kap. 6 – Stationen, Fallbeispiel-Übungen und Inhalte.
 * Gleiches Fallbeispiel wie die Standard-Absicherung (Brandtwerk Hydraulik GmbH, fiktiv).
 * Texte sind eigene Zusammenfassungen, keine Zitate. Anforderungskennungen, -titel und -typen nach
 * IT-Grundschutz-Kompendium Edition 2023 (geprüft mit tools/check-kompendium.js).
 */
window.GS = window.GS || {};

GS.basis = {
  /* Rahmenschritte sind eigene Stationen (Initiierung, Organisation, Dokumentation, Aufrechterhaltung) */
  prozess: { vorher: [], nachher: ["Weiter mit Kern- oder Standard-Absicherung"] },

  ausgangslage:
    "Ein Zulieferer von Brandtwerk wurde durch eine Phishing-Mail mit Ransomware lahmgelegt. Die Geschäftsführung will " +
    "deshalb schnell eine breite Grundabsicherung erreichen. Ein Sicherheitskonzept gibt es bisher nicht. " +
    "Der Sicherheitsprozess beginnt mit der Initiierung: Ersterfassung, Wahl der Vorgehensweise und Leitlinie.",

  stationen: [
    {
      id: "initiierung", nr: 1, titel: "Initiierung", quelle: "BSI-Standard 200-2, Kap. 3",
      status: "verfuegbar", modul: "basisInitiierung",
      kurz: "Was gehört in die Ersterfassung, und passt die Basis-Absicherung als Einstieg?",
      eingabe: "Entschluss der Leitung nach dem Vorfall beim Zulieferer",
      ergebnis: "Ersterfassung, Managemententscheidung für die Basis-Absicherung, Leitlinie"
    },
    {
      id: "organisation", nr: 2, titel: "Organisation", quelle: "BSI-Standard 200-2, Kap. 4",
      status: "verfuegbar", modul: "basisOrganisation",
      kurz: "Wie viel Sicherheitsorganisation braucht der Einstieg, und wer macht was?",
      eingabe: "Managemententscheidung und Leitlinie",
      ergebnis: "Schlanke Sicherheitsorganisation mit ISB, Vertretung und Fachverantwortlichen"
    },
    {
      id: "dokumentation", nr: 3, titel: "Dokumentation", quelle: "BSI-Standard 200-2, Kap. 5",
      status: "verfuegbar", modul: "basisDokumentation",
      kurz: "Welche Dokumente entstehen in der Basis-Absicherung, und was erfährt die Leitung?",
      eingabe: "Sicherheitsorganisation",
      ergebnis: "Dokumentenplan mit Einstufung, Gliederung des Berichts an die Leitung"
    },
    {
      id: "geltungsbereich", nr: 4, titel: "Geltungsbereich festlegen", quelle: "BSI-Standard 200-2, Kap. 6.1",
      status: "verfuegbar", modul: "basisGeltung",
      kurz: "Für welchen Bereich gilt die Sicherheitskonzeption – klar abgegrenzt und mit wenigen Schnittstellen?",
      eingabe: "Sicherheitsleitlinie und Ersterfassung der Prozesse, Anwendungen und IT-Systeme",
      ergebnis: "Abgegrenzter Informationsverbund mit definierten Schnittstellen"
    },
    {
      id: "auswahl", nr: 5, titel: "Auswahl und Priorisierung", quelle: "BSI-Standard 200-2, Kap. 6.2",
      status: "verfuegbar", modul: "basisAuswahl",
      kurz: "Welche Bausteine bilden den Informationsverbund ab, und in welcher Reihenfolge werden sie umgesetzt?",
      eingabe: "Informationsverbund und Ersterfassung",
      ergebnis: "Modellierungstabelle mit Umsetzungsreihenfolge R1–R3"
    },
    {
      id: "check", nr: 6, titel: "IT-Grundschutz-Check (Basis)", quelle: "BSI-Standard 200-2, Kap. 6.3",
      status: "verfuegbar", modul: "basisCheck",
      kurz: "Welche Basis-Anforderungen sind erfüllt, welche nicht?",
      eingabe: "Modellierung als Prüfplan, nur Basis-Anforderungen",
      ergebnis: "Soll-Ist-Vergleich mit Verantwortlichen und Bemerkungen"
    },
    {
      id: "realisierung", nr: 7, titel: "Realisierung", quelle: "BSI-Standard 200-2, Kap. 6.4",
      status: "verfuegbar", modul: "basisRealisierung",
      kurz: "Wie werden die fehlenden Basis-Anforderungen effizient umgesetzt?",
      eingabe: "Defizite aus dem IT-Grundschutz-Check",
      ergebnis: "Realisierungsplan mit Maßnahmenpaketen, Aufwand, Reihenfolge und Verantwortung"
    },
    {
      id: "aufrechterhaltung", nr: 8, titel: "Aufrechterhaltung", quelle: "BSI-Standard 200-2, Kap. 10",
      status: "verfuegbar", modul: "basisAufrechterhaltung",
      kurz: "Wirken die Maßnahmen? Mit welchen Kennzahlen und Prüfungen wird die Basis-Absicherung überwacht?",
      eingabe: "Realisierungsplan und umgesetzte Maßnahmenpakete",
      ergebnis: "Messplan und Bewertung durch die Geschäftsführung"
    },
    {
      id: "folge", nr: 9, titel: "Folgende Vorgehensweise", quelle: "BSI-Standard 200-2, Kap. 6.5 und 3.3",
      status: "verfuegbar", modul: "basisFolge",
      kurz: "Wie geht es nach der Basis-Absicherung weiter – Kern- oder Standard-Absicherung?",
      eingabe: "Umgesetzte Basis-Absicherung, Sicherheitsansprüche und Ressourcen",
      ergebnis: "Entscheidung über die nächste Vorgehensweise und den Zeitpunkt"
    }
  ],

  /* Station 4, Übung 1: Vorschläge für den Geltungsbereich */
  geltungVorschlaege: [
    {
      id: "V1", titel: "Gesamte Verwaltung am Standort",
      text: "Auftragsabwicklung und Personalabrechnung mit allen dafür genutzten Anwendungen, IT-Systemen, Räumen und Verbindungen, einschließlich der mobil genutzten Notebooks. Die Fertigungssteuerung ist ausgeklammert; ihre Anbindung über die Firewall ist als Schnittstelle beschrieben.",
      loesung: "geeignet",
      begruendung: "Klar abgegrenzt, in sich abgeschlossen und mit wenigen, eindeutig beschriebenen Schnittstellen. Diesen Geltungsbereich wählt Brandtwerk."
    },
    {
      id: "V2", titel: "Nur der Serverraum",
      text: "Alle Server und die Firewall im Serverraum – ohne Clients, Anwendungen und Geschäftsprozesse.",
      loesung: "ungeeignet",
      begruendung: "Nicht sinnvoll in sich abgeschlossen: Die Prozesse, Nutzenden und Clients, die von den Servern abhängen, fehlen. Es entstehen sehr viele Schnittstellen."
    },
    {
      id: "V3", titel: "Alle Windows-Systeme",
      text: "Sämtliche Clients und Server mit Windows-Betriebssystem, unabhängig davon, welche Aufgaben sie unterstützen.",
      loesung: "ungeeignet",
      begruendung: "Eine technische Auswahl ohne Bezug zu Prozessen oder Organisation. Linux-Server, Firewall und Räume, auf die dieselben Prozesse angewiesen sind, fielen heraus."
    },
    {
      id: "V4", titel: "Personalabteilung ohne zentrale Server",
      text: "Die drei Arbeitsplätze der Personalabteilung und das Personalbüro. Lohnbuchhaltung, Mailserver und Verzeichnisdienst laufen auf zentralen Servern und werden nicht betrachtet.",
      loesung: "ungeeignet",
      begruendung: "Eine Abteilung kann ein Geltungsbereich sein – dann aber mit den Anwendungen und Systemen, von denen sie abhängt. Ohne sie ist der Bereich nicht in sich abgeschlossen."
    },
    {
      id: "V5", titel: "Prozess Auftragsabwicklung",
      text: "Der Geschäftsprozess Auftragsabwicklung mit ERP, E-Mail und Verzeichnisdienst sowie allen Servern, Clients und Räumen, die er nutzt. Die Personalabrechnung ist ausgeklammert; gemeinsam genutzte Systeme sind vollständig enthalten.",
      loesung: "geeignet",
      begruendung: "Eine Abgrenzung über gemeinsame Geschäftsprozesse ist zulässig, die Abhängigkeiten sind vollständig. Für die Basis-Absicherung, die auf Breite zielt, ist V1 für Brandtwerk aber die bessere Wahl."
    }
  ],

  /* Station 4, Übung 2: Was gehört zum Informationsverbund V1? */
  geltungObjekte: [
    { id: "E1", titel: "ERP-System (A1)", loesung: "dazu", begruendung: "Kernanwendung der Auftragsabwicklung." },
    { id: "E2", titel: "Notebooks im Außendienst (C3)", loesung: "dazu", begruendung: "Gehören zur Verwaltung; dass sie auch unterwegs genutzt werden, ändert daran nichts." },
    { id: "E3", titel: "CNC-Steuerung in der Fertigungshalle", loesung: "nicht", begruendung: "Die Fertigung ist ausgeklammert." },
    { id: "E4", titel: "Netzverbindung zur Fertigungssteuerung über die Firewall", loesung: "schnittstelle", begruendung: "Verbindet den Informationsverbund mit dem ausgeklammerten Bereich; Art und Regeln der Verbindung werden beschrieben." },
    { id: "E5", titel: "Externer Lohnabrechnungsdienstleister (K2)", loesung: "schnittstelle", begruendung: "Liegt außerhalb, erhält aber Personaldaten – die Übermittlung und der Vertrag werden als Schnittstelle betrachtet (OPS.2.3)." },
    { id: "E6", titel: "Firewall (N1)", loesung: "dazu", begruendung: "Zentrale Netzkomponente des Verbunds." },
    { id: "E7", titel: "Private Smartphones der Beschäftigten ohne Zugriff auf Firmendaten", loesung: "nicht", begruendung: "Kein Bezug zu den Prozessen im Geltungsbereich, solange kein dienstlicher Zugriff erfolgt." },
    { id: "E8", titel: "Serverraum (R1)", loesung: "dazu", begruendung: "Hier stehen Host und Firewall." }
  ],

  /* Station 5: Reihenfolge der Bausteine (r aus GS.bausteine) */
  reihenfolgeBausteine: ["ISMS.1", "ORP.4", "CON.3", "OPS.1.1.3", "DER.2.1", "CON.6", "SYS.1.5", "APP.6", "INF.2", "NET.3.2", "CON.2", "CON.1", "OPS.1.2.5", "CON.9"],
  reihenfolgeHinweis: {
    R1: "R1-Bausteine bilden die Grundlage für einen effektiven Sicherheitsprozess und werden vorrangig umgesetzt.",
    R2: "R2-Bausteine folgen als Nächstes; sie sind in wesentlichen Teilen des Informationsverbunds für nachhaltige Sicherheit nötig.",
    R3: "R3-Bausteine werden ebenfalls benötigt, aber erst nach den übrigen betrachtet."
  },

  /* Station 5: Ansprechpartner und Hinweise für die Modellierungstabelle */
  ansprechpartner: {
    ISMS: "Geschäftsführung / ISB", ORP: "Personalleitung", CON: "IT-Leitung", OPS: "IT-Leitung", DER: "ISB",
    APP: "Fachverantwortliche der Anwendung", SYS: "Administration", NET: "Administration", INF: "Haustechnik"
  },

  /* Station 6, Übung 1: Gehört die Anforderung in den Basis-Check? */
  basisFilter: [
    { id: "ISMS.1.A4", baustein: "ISMS.1", titel: "Benennung eines oder einer Informationssicherheitsbeauftragten", typ: "Basis" },
    { id: "ISMS.1.A10", baustein: "ISMS.1", titel: "Erstellung eines Sicherheitskonzepts", typ: "Standard" },
    { id: "ORP.3.A1", baustein: "ORP.3", titel: "Sensibilisierung der Institutionsleitung für Informationssicherheit", typ: "Basis" },
    { id: "ORP.3.A6", baustein: "ORP.3", titel: "Durchführung von Sensibilisierungen und Schulungen zur Informationssicherheit", typ: "Standard" },
    { id: "SYS.3.1.A1", baustein: "SYS.3.1", titel: "Regelungen zur mobilen Nutzung von Laptops", typ: "Basis" },
    { id: "SYS.3.1.A13", baustein: "SYS.3.1", titel: "Verschlüsselung von Laptops", typ: "Standard" },
    { id: "INF.9.A3", baustein: "INF.9", titel: "Zutritts- und Zugriffsschutz", typ: "Basis" },
    { id: "INF.9.A10", baustein: "INF.9", titel: "Einsatz von Diebstahlsicherungen", typ: "Hoch" },
    { id: "NET.3.3.A5", baustein: "NET.3.3", titel: "Sperrung nicht mehr benötigter VPN-Zugänge", typ: "Basis" },
    { id: "NET.3.3.A12", baustein: "NET.3.3", titel: "Konten- und Zugriffsverwaltung bei Fernzugriff-VPNs", typ: "Standard" }
  ],

  /* Station 6, Übung 2: Soll-Ist-Vergleich der Basis-Anforderungen */
  check: [
    {
      id: "ISMS.1.A4", baustein: "ISMS.1", ziel: "IV", typ: "Basis",
      titel: "Benennung eines oder einer Informationssicherheitsbeauftragten",
      aspekt: "Die Leitung hat einen ISB benannt, mit angemessenen Ressourcen ausgestattet und ihm ein direktes Berichtsrecht eingeräumt.",
      interview: "Geschäftsführer: „Herr Kaya ist seit März schriftlich zum ISB benannt, mit einem Fünftel seiner Arbeitszeit. Er berichtet mir direkt, wir haben einen festen Termin pro Quartal.“ Die Bestellungsurkunde liegt vor.",
      status: "ja", begruendung: "Benennung, Ressourcen und Berichtsweg sind nachgewiesen."
    },
    {
      id: "ORP.2.A2", baustein: "ORP.2", ziel: "IV", typ: "Basis",
      titel: "Geregelte Verfahrensweise beim Weggang von Mitarbeitenden",
      aspekt: "Beim Weggang werden Nachfolge eingewiesen, Unterlagen, Schlüssel und Geräte zurückgegeben und Zugänge entzogen.",
      interview: "Personalleiterin: „Es gibt eine Checkliste für Schlüssel, Notebook und Ausweis. Um die IT-Zugänge kümmert sich die IT, wenn wir Bescheid geben – das klappt nicht immer.“",
      status: "teilweise", begruendung: "Rückgabe ist geregelt, der Entzug der Zugänge ist nicht verlässlich in den Ablauf eingebunden.",
      verantwortlich: "Personalleitung mit IT-Leitung", termin: "Q1", bemerkung: "Austritts-Checkliste um IT-Zugänge und VPN ergänzen; Meldung an die IT verpflichtend mit Frist."
    },
    {
      id: "ORP.3.A3", baustein: "ORP.3", ziel: "IV", typ: "Basis",
      titel: "Einweisung des Personals in den sicheren Umgang mit IT",
      aspekt: "Alle Beschäftigten werden eingewiesen und sensibilisiert; verbindliche, verständliche Nutzungsrichtlinien liegen vor.",
      interview: "IT-Leiter: „Neue Kolleginnen und Kollegen bekommen am ersten Tag eine kurze Einweisung. Eine schriftliche IT-Nutzungsrichtlinie haben wir nicht, und zu Phishing gab es noch nie etwas.“",
      status: "teilweise", begruendung: "Eine Einweisung findet statt, verbindliche Richtlinien und eine Sensibilisierung fehlen.",
      verantwortlich: "ISB", termin: "Q1", bemerkung: "IT-Nutzungsrichtlinie erstellen; Phishing-Sensibilisierung für alle Beschäftigten."
    },
    {
      id: "OPS.1.1.4.A6", baustein: "OPS.1.1.4", ziel: "IV", typ: "Basis",
      titel: "Regelmäßige Aktualisierung der eingesetzten Virenschutzprogramme",
      aspekt: "Virenschutzprogramme werden nach Herstellerempfehlung regelmäßig und zeitnah aktualisiert.",
      interview: "Administrator: „Der Virenschutz aktualisiert sich stündlich über die Management-Konsole.“ Die Konsole zeigt alle 53 Clients mit aktuellem Signaturstand.",
      status: "ja", begruendung: "Durch die Konsole nachgewiesen."
    },
    {
      id: "SYS.3.1.A9", baustein: "SYS.3.1", ziel: "C3", typ: "Basis",
      titel: "Sicherer Fernzugriff mit Laptops",
      aspekt: "Aus öffentlichen Netzen erfolgt der Zugriff auf das interne Netz nur über einen sicheren Kanal.",
      interview: "Administrator: „Unterwegs geht es nur über das VPN der Firewall ins Firmennetz, andere Zugänge sind gesperrt.“ Das Firewall-Regelwerk bestätigt dies.",
      status: "ja", begruendung: "Zugriff ausschließlich über VPN, im Regelwerk eingesehen."
    },
    {
      id: "NET.3.3.A5", baustein: "NET.3.3", ziel: "N1", typ: "Basis",
      titel: "Sperrung nicht mehr benötigter VPN-Zugänge",
      aspekt: "Berechtigungen für das VPN werden regelmäßig geprüft, nicht mehr benötigte Zugänge zeitnah deaktiviert.",
      interview: "Administrator: „Eine regelmäßige Prüfung machen wir nicht.“ Stichprobe: Drei VPN-Konten gehören Personen, die das Unternehmen verlassen haben.",
      status: "nein", begruendung: "Keine Prüfung, veraltete Zugänge nachgewiesen.",
      verantwortlich: "IT-Leitung", termin: "sofort", bemerkung: "Veraltete Konten sofort sperren; halbjährliche Prüfung der VPN-Berechtigungen einführen."
    },
    {
      id: "NET.3.3.A2", baustein: "NET.3.3", ziel: "N1", typ: "Basis",
      titel: "Auswahl von VPN-Dienstleistenden",
      aspekt: "Werden VPN-Dienstleistende eingesetzt, sind SLAs vereinbart und werden kontrolliert.",
      interview: "Administrator: „Das VPN betreiben wir selbst auf unserer Firewall, einen Dienstleister dafür gibt es nicht.“",
      status: "entbehrlich", begruendung: "Kein VPN-Dienstleister im Einsatz; die Begründung wird dokumentiert und bei Änderung neu geprüft."
    },
    {
      id: "INF.9.A3", baustein: "INF.9", ziel: "R4", typ: "Basis",
      titel: "Zutritts- und Zugriffsschutz",
      aspekt: "Die Beschäftigten kennen die Regeln für den mobilen Arbeitsplatz; Unbefugte können zu keiner Zeit auf dienstliche IT und Unterlagen zugreifen.",
      interview: "Außendienstmitarbeiter: „Regeln dazu kenne ich keine. Im Zug lasse ich das Notebook auch mal kurz am Platz stehen, wenn ich in den Speisewagen gehe.“",
      status: "nein", begruendung: "Es gibt keine bekannten Regeln, und das geschilderte Verhalten verstößt gegen den Kern der Anforderung.",
      verantwortlich: "ISB mit Vertriebsleitung", termin: "Q1", bemerkung: "Merkblatt „Mobiles Arbeiten“ erstellen und im Außendienst einweisen."
    },
    {
      id: "INF.1.A5", baustein: "INF.1", ziel: "IV", typ: "Basis",
      titel: "Handfeuerlöscher",
      aspekt: "Geeignete Handfeuerlöscher sind in ausreichender Zahl vorhanden und werden regelmäßig geprüft; die Beschäftigten sind in die Benutzung eingewiesen.",
      interview: "Hausmeister: „Feuerlöscher hängen auf jeder Etage, geprüft werden sie alle zwei Jahre vom Fachbetrieb.“ Die Prüfplaketten sind aktuell. Eine Einweisung der Beschäftigten gab es bisher nicht.",
      status: "teilweise", begruendung: "Ausstattung und Prüfung sind erfüllt. Die Anforderung verlangt aber auch eine Einweisung der Beschäftigten (SOLLTE) – sie fehlt, also ist die Anforderung nur teilweise umgesetzt (BSI-Standard 200-2, Kap. 8.4: „ja“ heißt vollständig umgesetzt).",
      verantwortlich: "Hausmeister mit Fachkraft für Arbeitssicherheit", termin: "Q1", bemerkung: "Einweisung in die Benutzung bei der nächsten Brandschutzunterweisung nachholen und regelmäßig wiederholen."
    }
  ],

  /* Station 7: Maßnahmenpakete (Konsolidierung der Defizite) */
  pakete: [
    { id: "M1", titel: "Geregelter Austritt", massnahme: "Austritts-Checkliste um IT- und VPN-Zugänge erweitern, Meldung an die IT mit Frist, halbjährliche Prüfung der VPN-Konten",
      aufwand: "3 Personentage, keine Investition", verantwortlich: "Personalleitung mit IT-Leitung", welle: 1 },
    { id: "M2", titel: "Sensibilisierung und Regeln", massnahme: "IT-Nutzungsrichtlinie und Merkblatt „Mobiles Arbeiten“ erstellen, Phishing-Sensibilisierung für alle Beschäftigten, Einweisung in die Handfeuerlöscher in die Brandschutzunterweisung aufnehmen",
      aufwand: "8 Personentage, ca. 2.500 € für ein E-Learning", verantwortlich: "ISB", welle: 1 },
    { id: "M3", titel: "Sofortmaßnahme VPN", massnahme: "Die drei VPN-Konten ausgeschiedener Personen sofort sperren",
      aufwand: "unter 1 Stunde", verantwortlich: "Administration", welle: 0 }
  ],

  /* Station 7, Übung 1: Defizit → Maßnahmenpaket */
  konsolidierung: [
    { id: "ORP.2.A2", loesung: "M1", begruendung: "Der Entzug der Zugänge gehört in den Austrittsprozess." },
    { id: "NET.3.3.A5", loesung: "M1", begruendung: "Die regelmäßige Prüfung der VPN-Konten lässt sich mit dem Austrittsprozess verbinden; die akute Sperrung ist zusätzlich Sofortmaßnahme M3." },
    { id: "ORP.3.A3", loesung: "M2", begruendung: "Richtlinie und Sensibilisierung bilden ein Paket." },
    { id: "INF.9.A3", loesung: "M2", begruendung: "Die Regeln für den mobilen Arbeitsplatz werden mit derselben Sensibilisierung vermittelt." },
    { id: "INF.1.A5", loesung: "M2", begruendung: "Die fehlende Einweisung ist eine Schulungsmaßnahme und gehört zu den Unterweisungen der Beschäftigten." }
  ],

  /* Station 7, Übung 2: Schritte der Realisierung in die richtige Reihenfolge bringen */
  realisierungsSchritte: [
    { id: "S1", titel: "Untersuchungsergebnisse sichten", loesung: "1", begruendung: "Zuerst wird ausgewertet, welche Basis-Anforderungen fehlen oder nur teilweise erfüllt sind." },
    { id: "S2", titel: "Basis-Anforderungen konsolidieren", loesung: "2", begruendung: "Zusammengehörige Defizite werden zu Maßnahmenpaketen gebündelt." },
    { id: "S3", titel: "Kosten und Aufwand schätzen", loesung: "3", begruendung: "Für jedes Paket werden Investitionen und Personalaufwand festgehalten." },
    { id: "S4", titel: "Umsetzungsreihenfolge festlegen", loesung: "4", begruendung: "Reichen Budget oder Personal nicht für alles sofort, wird priorisiert – R1-Bausteine zuerst." },
    { id: "S5", titel: "Aufgaben und Verantwortung festlegen", loesung: "5", begruendung: "Wer setzt was bis wann um?" },
    { id: "S6", titel: "Realisierungsbegleitende Maßnahmen einplanen", loesung: "6", begruendung: "Schulungen und Einweisungen rechtzeitig konzipieren, damit die Maßnahmen angenommen werden." }
  ],

  /* Station 9: Aussagen zur Wahl der folgenden Vorgehensweise */
  folgeAussagen: [
    { id: "F1", titel: "Der Gesamtbestand an Konstruktionszeichnungen und Kalkulationsgrundlagen ist das Know-how des Unternehmens. Gelangte er vollständig zu einem Wettbewerber, wäre das existenzbedrohend – der Abfluss einzelner Zeichnungen dagegen nicht.", loesung: "kern",
      begruendung: "Eindeutig benennbare Kronjuwelen sind das zentrale Kriterium für die Kern-Absicherung." },
    { id: "F2", titel: "Die Prozesse mit deutlich erhöhtem Schutzbedarf lassen sich schnell identifizieren und klar abgrenzen.", loesung: "kern",
      begruendung: "Die Kern-Absicherung setzt voraus, dass sich der kritische Bereich zügig und eindeutig abgrenzen lässt." },
    { id: "F3", titel: "Fast alle Prozesse haben einen ähnlichen Schutzbedarf; es gibt keinen herausragenden Bereich.", loesung: "standard",
      begruendung: "Ohne klar abgrenzbare Kronjuwelen bringt die Kern-Absicherung wenig – das Sicherheitsniveau wird in der Breite mit der Standard-Absicherung angehoben." },
    { id: "F4", titel: "Budget und Personal für ein vollständiges Sicherheitskonzept sind bewilligt.", loesung: "standard",
      begruendung: "Die Standard-Absicherung ist die vom BSI bevorzugte Vorgehensweise; sind die Ressourcen vorhanden, ist kein Zwischenschritt nötig." },
    { id: "F5", titel: "Die Ressourcen sind knapp; zuerst sollen die wichtigsten Daten gegen gezielte Angriffe geschützt werden.", loesung: "kern",
      begruendung: "Die Kern-Absicherung konzentriert begrenzte Ressourcen auf das Wesentliche, bevor die Breite folgt." }
  ],

  entscheidung:
    "Brandtwerk hat mit dem Gesamtbestand der Konstruktions- und Kalkulationsdaten eindeutig benennbare Kronjuwelen, und die Ressourcen der IT sind begrenzt. " +
    "Die Geschäftsführung entscheidet deshalb, nach Abschluss der Basis-Absicherung die Kern-Absicherung für diese Daten als Zwischenschritt anzugehen " +
    "und das Sicherheitskonzept anschließend mit der Standard-Absicherung zu vervollständigen."
};

GS.inhalte = GS.inhalte || {};

GS.inhalte.basisGeltung = {
  ziel:
    "Zuerst wird festgelegt, welchen Bereich die Sicherheitskonzeption abdeckt – den Informationsverbund. Er kann die ganze Institution oder einzelne " +
    "Bereiche umfassen, muss aber klar abgegrenzt, sinnvoll in sich abgeschlossen und über wenige, eindeutig beschriebene Schnittstellen mit der Umgebung verbunden sein.",
  vorgehen: [
    { titel: "Voraussetzungen prüfen", text: "Sicherheitsprozess initiiert, Leitlinie und Organisation festgelegt, Übersicht der Assets erstellt, Basis-Absicherung als Vorgehensweise gewählt." },
    { titel: "Abgrenzen", text: "Bereich nach Organisation, Technik oder gemeinsamen Geschäftsprozessen schneiden – nicht nach einzelnen Technologien." },
    { titel: "Abhängigkeiten mitnehmen", text: "Anwendungen, IT-Systeme, Räume und Verbindungen, von denen die Prozesse abhängen, gehören dazu." },
    { titel: "Schnittstellen beschreiben", text: "Verbindungen zu ausgeklammerten Bereichen und zu Externen werden benannt und abgegrenzt." },
    { titel: "Bestandteile identifizieren", text: "Auf Basis der Ersterfassung die relevanten Bestandteile des Informationsverbunds festhalten." }
  ],
  praxistipps: [
    "Der Geltungsbereich steht bereits in der Leitlinie – die Sicherheitskonzeption übernimmt ihn und präzisiert ihn.",
    "Ausgeklammerte Bereiche ausdrücklich nennen und begründen, damit später niemand eine Lücke vermutet.",
    "Bei der Basis-Absicherung ist das Ziel Breite: lieber einen großen Bereich grundlegend absichern als einen kleinen gründlich."
  ],
  quiz: [
    {
      frage: "Welche Eigenschaft muss ein Geltungsbereich laut BSI-Standard 200-2 haben?",
      optionen: ["Er muss die gesamte Institution umfassen", "Er muss klar abgegrenzt und in sich abgeschlossen sein, mit wenigen definierten Schnittstellen", "Er darf nur IT-Systeme enthalten", "Er muss vom BSI genehmigt werden"],
      richtig: 1,
      erklaerung: "Der Geltungsbereich kann auch Teile umfassen, muss dann aber sauber abgegrenzt sein."
    },
    {
      frage: "Worauf stützt sich die Festlegung der Bestandteile bei der Basis-Absicherung?",
      optionen: ["Auf eine vollständige Strukturanalyse mit Gruppenbildung", "Auf die Ersterfassung aus der Initiierungsphase", "Auf die Schutzbedarfsfeststellung", "Auf eine Risikoanalyse"],
      richtig: 1,
      erklaerung: "Die Basis-Absicherung kommt ohne Strukturanalyse und Schutzbedarfsfeststellung aus; sie nutzt die Ersterfassung."
    },
    {
      frage: "Wie wird der externe Lohnabrechnungsdienstleister im Geltungsbereich behandelt?",
      optionen: ["Er gehört vollständig zum Informationsverbund", "Er wird ignoriert", "Er wird als Schnittstelle betrachtet", "Er muss eine eigene Basis-Absicherung nachweisen, sonst ist keine Konzeption möglich"],
      richtig: 2,
      erklaerung: "Externe, die Informationen aus dem Verbund verarbeiten, sind Schnittstellen; geregelt wird das über die Auslagerung (OPS.2.3)."
    }
  ]
};

GS.inhalte.basisAuswahl = {
  ziel:
    "Der Informationsverbund wird mit den Bausteinen des IT-Grundschutz-Kompendiums nachgebildet. Das Ergebnis ist ein IT-Grundschutz-Modell. " +
    "Weil grundlegende Risiken früh abgedeckt werden sollen, kennzeichnet das Kompendium jeden Baustein mit einer empfohlenen Umsetzungsreihenfolge R1, R2 oder R3.",
  vorgehen: [
    { titel: "Bausteine auswählen", text: "Für jede Schicht entscheiden, ob und auf welche Zielobjekte ein Baustein anzuwenden ist – wie bei der Standard-Absicherung." },
    { titel: "Reihenfolge eintragen", text: "R1 vorrangig, R2 als Nächstes, R3 danach. Das ist eine zeitliche Empfehlung, keine Gewichtung – umgesetzt werden alle relevanten Bausteine." },
    { titel: "Tabelle dokumentieren", text: "Baustein mit vollständigem Titel, Zielobjekt, Ansprechpartner (Platzhalter bis zum Check), Reihenfolge, Hinweise." },
    { titel: "Maßnahmen ableiten", text: "Für die Anforderungen der Bausteine werden geeignete Sicherheitsmaßnahmen formuliert; die Umsetzungshinweise helfen dabei." }
  ],
  praxistipps: [
    "Die Modellierung selbst unterscheidet sich nicht von der Standard-Absicherung – unterschiedlich ist, welche Anforderungen anschließend geprüft werden.",
    "Die R-Kennzeichnung steht in der Modellierungstabelle des Kompendiums (Kapitel „Schichtenmodell und Modellierung“).",
    "Eine abweichende Reihenfolge ist zulässig, wenn sie begründet wird – etwa wenn ein R2-Baustein ein akutes Problem löst."
  ],
  quiz: [
    {
      frage: "Was bedeutet die Kennzeichnung R1 bei einem Baustein?",
      optionen: ["Der Baustein ist wichtiger als alle R2-Bausteine", "Der Baustein sollte vorrangig umgesetzt werden, weil er die Grundlage für einen effektiven Sicherheitsprozess bildet", "Der Baustein gilt nur für die Basis-Absicherung", "Der Baustein darf nur einmal modelliert werden"],
      richtig: 1,
      erklaerung: "Die Kennzeichnung beschreibt eine sinnvolle zeitliche Reihenfolge, keine Gewichtung."
    },
    {
      frage: "Müssen R3-Bausteine umgesetzt werden?",
      optionen: ["Nein, sie sind optional", "Ja, alle relevanten Bausteine müssen umgesetzt werden – R3 nur später", "Nur bei hohem Schutzbedarf", "Nur bei einer Zertifizierung"],
      richtig: 1,
      erklaerung: "Grundsätzlich sind alle für den Informationsverbund relevanten Bausteine umzusetzen."
    },
    {
      frage: "Wann wird die Spalte „Ansprechpartner“ der Modellierungstabelle gefüllt?",
      optionen: ["Bei der Modellierung", "Bei der Planung des IT-Grundschutz-Checks", "Nach der Realisierung", "Gar nicht"],
      richtig: 1,
      erklaerung: "Bei der Modellierung ist sie nur ein Platzhalter; die Ansprechpartner werden bei der Vorbereitung des Soll-Ist-Vergleichs ermittelt."
    }
  ]
};

GS.inhalte.basisCheck = {
  ziel:
    "Die Modellierung dient als Prüfplan für einen Soll-Ist-Vergleich. Bei der Basis-Absicherung werden nur die Basis-Anforderungen geprüft. " +
    "Die Ergebnisse sollten so aufbereitet werden, dass sie später direkt in die Kern- oder Standard-Absicherung übernommen werden können.",
  vorgehen: [
    { titel: "Vorbereiten", text: "Interne Regelungen sichten, je Baustein einen Hauptansprechpartner festlegen (die Rollen nennen die Anforderungen), Externe einbinden, Termine planen." },
    { titel: "Soll-Ist-Vergleich", text: "Basis-Anforderungen je Baustein in Interviews und Stichproben durchgehen; Status ja, teilweise, nein oder entbehrlich." },
    { titel: "Dokumentieren", text: "Je Anforderung: Umsetzungsstatus, Verantwortliche und Termin, Bemerkungen (bei „entbehrlich“ die Begründung), Defizite mit Risiko und Aufwand." }
  ],
  praxistipps: [
    "Zum Abschluss jedes Bausteins den Befragten das Ergebnis mitteilen und erläutern.",
    "Auch die SOLLTE-Sätze einer Basis-Anforderung zählen: Fehlt einer, lautet der Status „teilweise“, und die Lücke wird zum Defizit mit Maßnahme.",
    "Ergebnisse gleich in einem Format erfassen, das die Standard-Anforderungen später aufnehmen kann."
  ],
  quiz: [
    {
      frage: "Welche Anforderungen werden im IT-Grundschutz-Check der Basis-Absicherung geprüft?",
      optionen: ["Basis- und Standard-Anforderungen", "Nur Basis-Anforderungen", "Nur Anforderungen der R1-Bausteine", "Alle Anforderungen einschließlich erhöhtem Schutzbedarf"],
      richtig: 1,
      erklaerung: "Für Kern- und Standard-Absicherung folgt ein eigener Check, in dem die Standard-Anforderungen hinzukommen."
    },
    {
      frage: "Woraus lassen sich geeignete Ansprechpartner für die Interviews ableiten?",
      optionen: ["Aus dem Organigramm allein", "Aus den Rollen, die bei den Anforderungen genannt sind", "Aus der Schutzbedarfsfeststellung", "Aus der Netzübersicht"],
      richtig: 1,
      erklaerung: "Die Anforderungen nennen die für die Umsetzung zuständigen Rollen; daraus ergeben sich die Interviewpartner."
    },
    {
      frage: "Was gehört bei einer nicht erfüllten Anforderung in die Dokumentation?",
      optionen: ["Nur der Status", "Status, Verantwortliche mit Termin, Bemerkung zu den fehlenden Maßnahmen, Risiko und Aufwand", "Nur eine Kostenschätzung", "Der vollständige Anforderungstext"],
      richtig: 1,
      erklaerung: "Die Dokumentation ist Grundlage für die Realisierung und muss nachvollziehbar sein."
    }
  ]
};

GS.inhalte.basisRealisierung = {
  ziel:
    "Für die Basis-Absicherung müssen alle identifizierten Basis-Anforderungen erfüllt werden. Weil Geld und Personal begrenzt sind, " +
    "werden die Defizite gebündelt, bewertet und in eine Umsetzungsreihenfolge mit klarer Verantwortung gebracht.",
  vorgehen: [
    { titel: "Sichten", text: "Fehlende und teilweise erfüllte Basis-Anforderungen in einer Gesamtsicht auswerten." },
    { titel: "Konsolidieren", text: "Zusammengehörige Defizite zu Maßnahmenpaketen bündeln – eine Maßnahme kann mehrere Anforderungen erfüllen." },
    { titel: "Aufwand schätzen", text: "Investitionskosten und Personalaufwand je Paket festhalten." },
    { titel: "Reihenfolge festlegen", text: "Reichen die Ressourcen nicht für alles sofort, wird priorisiert; die R-Kennzeichnung der Bausteine hilft dabei." },
    { titel: "Verantwortung festlegen", text: "Wer erfüllt welche Anforderung bis wann?" },
    { titel: "Begleitend planen", text: "Schulungen und Einweisungen rechtzeitig konzipieren und einplanen." }
  ],
  praxistipps: [
    "Akute Lücken – wie aktive Konten Ausgeschiedener – nicht in einen Plan schieben, sondern sofort schließen.",
    "Maßnahmenpakete so schneiden, dass jedes einen klaren Verantwortlichen hat.",
    "Den Plan der Leitung vorlegen; Budget und Termine brauchen ihre Zustimmung."
  ],
  quiz: [
    {
      frage: "Was bedeutet „Konsolidierung“ in der Realisierung?",
      optionen: ["Defizite werden gestrichen", "Zusammengehörige Defizite werden zu Maßnahmenpaketen gebündelt", "Die Anforderungen werden umformuliert", "Der Check wird wiederholt"],
      richtig: 1,
      erklaerung: "Bündeln spart Aufwand und vermeidet widersprüchliche Einzelmaßnahmen."
    },
    {
      frage: "Wann muss eine Umsetzungsreihenfolge festgelegt werden?",
      optionen: ["Immer, auch bei ausreichenden Ressourcen", "Wenn Budget oder Personal nicht reichen, um alle Defizite sofort zu beheben", "Nur bei einer Zertifizierung", "Nur für R3-Bausteine"],
      richtig: 1,
      erklaerung: "Die Reihenfolge ist nötig, sobald nicht alles gleichzeitig umgesetzt werden kann."
    },
    {
      frage: "Was sind realisierungsbegleitende Maßnahmen?",
      optionen: ["Maßnahmen nach der Zertifizierung", "Zum Beispiel Schulungen, die die Umsetzung erst wirksam machen", "Ersatzmaßnahmen für entbehrliche Anforderungen", "Maßnahmen des Dienstleisters"],
      richtig: 1,
      erklaerung: "Neue Regeln wirken nur, wenn die Beschäftigten sie kennen; deshalb werden Schulungen rechtzeitig eingeplant."
    }
  ]
};

GS.inhalte.basisFolge = {
  ziel:
    "Die Basis-Absicherung ist ein Einstieg, kein Abschluss. Ziel ist mittelfristig ein vollständiges Sicherheitskonzept nach der Standard-Absicherung. " +
    "Als Zwischenschritt kann die Kern-Absicherung die besonders schützenswerten Assets vorziehen. Die Entscheidung sollte bald nach der Realisierung fallen.",
  vorgehen: [
    { titel: "Wirksamkeit prüfen", text: "Sind die Basis-Anforderungen umgesetzt und wirksam? Informationssicherheit muss gelebt und regelmäßig überprüft werden." },
    { titel: "Ansprüche und Ressourcen bewerten", text: "Gibt es Kronjuwelen? Lassen sich kritische Prozesse klar abgrenzen? Wie viel Budget und Personal steht bereit?" },
    { titel: "Vorgehensweise wählen", text: "Standard-Absicherung direkt oder Kern-Absicherung als Zwischenschritt (Kriterien nach Kap. 3.3)." },
    { titel: "Zeitpunkt festlegen", text: "Beginn des Verbesserungsprozesses mit der Leitung vereinbaren." }
  ],
  praxistipps: [
    "Die Ergebnisse von Modellierung und Basis-Check werden übernommen – der nächste Check ergänzt die Standard-Anforderungen.",
    "Eine Zertifizierung nach ISO 27001 auf Basis von IT-Grundschutz ist mit der Basis-Absicherung nicht möglich.",
    "Die Entscheidung mit Begründung dokumentieren; sie ist Teil der Sicherheitskonzeption."
  ],
  quiz: [
    {
      frage: "Welche Vorgehensweise bevorzugt das BSI als Ziel?",
      optionen: ["Basis-Absicherung", "Kern-Absicherung", "Standard-Absicherung", "Keine – alle sind gleichwertig"],
      richtig: 2,
      erklaerung: "Basis- und Kern-Absicherung sind Einstiege; mittelfristig soll ein Sicherheitskonzept nach der Standard-Absicherung entstehen."
    },
    {
      frage: "Wann ist die Kern-Absicherung als Zwischenschritt sinnvoll?",
      optionen: ["Wenn alle Prozesse ähnlich wichtig sind", "Wenn es klar benennbare Kronjuwelen gibt und die kritischen Prozesse sich gut abgrenzen lassen", "Wenn keine Ressourcen vorhanden sind", "Wenn bereits eine Zertifizierung vorliegt"],
      richtig: 1,
      erklaerung: "Die Kern-Absicherung konzentriert sich auf wenige, existenzwichtige Assets."
    },
    {
      frage: "Was passiert mit den Ergebnissen der Basis-Absicherung beim Übergang zur Standard-Absicherung?",
      optionen: ["Sie werden verworfen", "Sie werden übernommen und um die Standard-Anforderungen ergänzt", "Sie müssen vom BSI bestätigt werden", "Sie gelten nur noch für R1-Bausteine"],
      richtig: 1,
      erklaerung: "Deshalb sollen die Check-Ergebnisse von Anfang an übernahmefähig dokumentiert werden."
    }
  ]
};
