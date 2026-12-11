/*
 * Fallbeispiel: Brandtwerk Hydraulik GmbH (fiktiv)
 * Alle Namen, Systeme und Zahlen sind frei erfunden.
 * Diese Datei ist die gemeinsame Datenbasis für alle Stationen (4–8).
 */
window.GS = window.GS || {};

GS.fallbeispiel = {
  unternehmen: {
    name: "Brandtwerk Hydraulik GmbH",
    hinweis: "fiktives Unternehmen",
    branche: "Herstellung von Hydraulikzylindern und -ventilen",
    mitarbeitende: 180,
    standort: "ein Standort mit Verwaltungsgebäude und Fertigungshalle",
    /* Geltungsbereich der Standard-Absicherung (Umfang aller Vorgehensweisen: GS.fallbeispiel.umfaenge) */
    geltungsbereich:
      "Verwaltung am Standort mit den Geschäftsprozessen Auftragsabwicklung (GP1) und Personalabrechnung (GP2) " +
      "einschließlich der dafür genutzten IT, Räume und Verbindungen. Konstruktion und Kalkulation (GP3) ist mit der " +
      "Kern-Absicherung als eigener, abgeschotteter Verbund abgesichert und hier ausgeklammert. " +
      "Die Fertigung (GP4, ICS) ist in diesem Lernbeispiel bewusst ausgeklammert.",
    vorgehensweise: "Standard-Absicherung nach BSI-Standard 200-2"
  },

  /* Gesamtbild des Unternehmens für die Seite „Fallbeispiel“ (#/fallbeispiel). Die Vorgehensweisen betrachten
     davon jeweils einen Ausschnitt (umfaenge). GP1/GP2 und A1–A4 stimmen mit prozesse/anwendungen unten überein;
     GP3, A5 und A6 kommen aus Kern-Absicherung und Grundschutz++ (data/kern.js, data/gspp.js), GP4 und die
     Ressourcen der Fertigung aus dem BCM (data/bcm.js). IT-Systeme, Räume und Netze sind Ergebnis der
     Strukturanalyse und stehen deshalb nicht im Gesamtbild. */
  gesamt: {
    prozesse: [
      { id: "GP1", name: "Auftragsabwicklung", beschreibung: "Angebote, Aufträge, Lieferscheine und Rechnungen für Industriekunden.",
        informationen: "Kundendaten, Preise, Konstruktionszeichnungen", anwendungen: ["A1", "A2", "A4"] },
      { id: "GP2", name: "Personalabrechnung", beschreibung: "Monatliche Lohn- und Gehaltsabrechnung, Übermittlung an einen externen Dienstleister.",
        informationen: "Personaldaten, Bankverbindungen, Gehälter", anwendungen: ["A3", "A2", "A4"], ressourcen: ["Externer Lohnabrechnungsdienstleister"] },
      { id: "GP3", name: "Konstruktion und Kalkulation", beschreibung: "Sonderzylinder nach Kundenvorgabe konstruieren und kalkulieren.",
        informationen: "Konstruktionszeichnungen, Kalkulationsgrundlagen", anwendungen: ["A5", "A6"] },
      { id: "GP4", name: "Fertigung und Versand", beschreibung: "Zylinder auf CNC-Bearbeitungszentren fertigen, prüfen und termingerecht ausliefern.",
        informationen: "Fertigungsaufträge, CNC-Programme, Versandpapiere", anwendungen: ["A1"], ressourcen: ["CNC-Bearbeitungszentren", "Schichtpersonal mit CNC-Qualifikation", "Spedition für den Kundenversand"] }
    ],
    /* Lage am Standort für die Standortgrafik: jeder Prozess genau einem Gebäude zugeordnet.
       Das Konstruktionsbüro (GP3) liegt im Verwaltungsgebäude. Externe Partner nennen den Prozess,
       zu dessen Ressourcen sie gehören. */
    gebaeude: [
      { id: "G1", name: "Verwaltungsgebäude", form: "verwaltung", prozesse: ["GP1", "GP2", "GP3"] },
      { id: "G2", name: "Fertigungshalle", form: "halle", prozesse: ["GP4"] }
    ],
    extern: [
      { name: "Lohnabrechnungsdienstleister", prozess: "GP2" },
      { name: "Spedition", prozess: "GP4" }
    ],
    anwendungen: [
      { id: "A1", name: "ERP-System", beschreibung: "Warenwirtschaft und Auftragsbearbeitung" },
      { id: "A2", name: "E-Mail / Groupware", beschreibung: "Interne und externe Kommunikation, Kalender" },
      { id: "A3", name: "Lohnbuchhaltung", beschreibung: "Abrechnungssoftware der Personalabteilung; übermittelt Lohndaten über die Firewall an einen externen Dienstleister" },
      { id: "A4", name: "Verzeichnisdienst", beschreibung: "Zentrale Benutzer- und Rechteverwaltung (Domäne)" },
      { id: "A5", name: "PDM-System", beschreibung: "Konstruktions- und Kalkulationsarchiv" },
      { id: "A6", name: "CAD-Software", beschreibung: "Konstruktion an den CAD-Arbeitsplätzen im Konstruktionsbüro, mit Lizenzserver" }
    ]
  },

  /* Betrachteter Ausschnitt je Vorgehensweise (Schlüssel = id aus data/methoden.js) */
  umfaenge: {
    basis: { prozesse: ["GP1", "GP2"], kurz: "Verwaltung: GP1 und GP2",
      text: "Auftragsabwicklung (GP1) und Personalabrechnung (GP2) mit allen dafür genutzten Anwendungen, IT-Systemen, Räumen und Verbindungen – in der Breite mit den Basis-Anforderungen. " +
        "Konstruktion und Kalkulation (GP3) folgt als nächster Schritt mit der Kern-Absicherung; die Fertigung (GP4) ist ausgeklammert, ihre Anbindung über die Firewall ist Schnittstelle." },
    kern: { prozesse: ["GP3"], kurz: "Kronjuwelen aus GP3",
      text: "Die Kronjuwelen: der Gesamtbestand der Konstruktions- und Kalkulationsdaten aus Konstruktion und Kalkulation (GP3). Wie eng der Verbund um sie gezogen wird, legst du in Station 4 fest. Die übrige Verwaltung bleibt auf dem Stand der Basis-Absicherung." },
    standard: { prozesse: ["GP1", "GP2"], kurz: "Verwaltung: GP1 und GP2",
      text: "Verwaltung am Standort mit Auftragsabwicklung (GP1) und Personalabrechnung (GP2) einschließlich der dafür genutzten IT, Räume und Verbindungen. " +
        "Konstruktion und Kalkulation (GP3) ist mit der Kern-Absicherung als eigener Verbund abgesichert und hier ausgeklammert; die Fertigung (GP4) ist bewusst ausgeklammert." },
    gspp: { prozesse: ["GP1", "GP2", "GP3"], kurz: "Verwaltung: GP1 bis GP3",
      text: "Anwendungsbereich des ISMS ist die gesamte Verwaltung mit GP1 bis GP3. Als erster Informationsverbund wird die Konstruktionsumgebung (GP3) betrachtet. Die Fertigung (GP4) ist ausgeklammert." },
    bcm: { prozesse: ["GP1", "GP2", "GP3", "GP4"], kurz: "Verwaltung und Fertigung: GP1 bis GP4",
      text: "Der ganze Standort mit Verwaltung und Fertigung: alle vier Geschäftsprozesse einschließlich Fertigung und Versand (GP4), weil der Kunde ein BCM für alle lieferrelevanten Prozesse verlangt." }
  },

  /* Station 4 – Teilschritt Geschäftsprozesse */
  prozesse: [
    {
      id: "GP1",
      name: "Auftragsabwicklung",
      beschreibung:
        "Angebote, Aufträge, Lieferscheine und Rechnungen für Industriekunden.",
      informationen: "Kundendaten, Preise, Konstruktionszeichnungen",
      anwendungen: ["A1", "A2", "A4"]
    },
    {
      id: "GP2",
      name: "Personalabrechnung",
      beschreibung:
        "Monatliche Lohn- und Gehaltsabrechnung, Übermittlung an externen Dienstleister.",
      informationen: "Personaldaten, Bankverbindungen, Gehälter",
      anwendungen: ["A3", "A2", "A4"]
    }
  ],

  /* Station 4 – Teilschritt Anwendungen */
  anwendungen: [
    { id: "A1", name: "ERP-System", beschreibung: "Warenwirtschaft und Auftragsbearbeitung" },
    { id: "A2", name: "E-Mail / Groupware", beschreibung: "Interne und externe Kommunikation, Kalender" },
    { id: "A3", name: "Lohnbuchhaltung", beschreibung: "Abrechnungssoftware der Personalabteilung; übermittelt Lohndaten über die Firewall an einen externen Dienstleister" },
    { id: "A4", name: "Verzeichnisdienst", beschreibung: "Zentrale Benutzer- und Rechteverwaltung (Domäne)" }
  ],

  /* Station 4 – Teilschritt IT-Systeme (nach Gruppenbildung) */
  systeme: [
    { id: "S1", name: "Virtualisierungshost", typ: "Server", plattform: "Hypervisor", anzahl: 1, raum: "R1", laeuftAuf: null },
    { id: "S2", name: "Datenbankserver", typ: "Server (VM)", plattform: "Linux", anzahl: 1, raum: null, laeuftAuf: "S1" },
    { id: "S3", name: "Mailserver", typ: "Server (VM)", plattform: "Linux", anzahl: 1, raum: null, laeuftAuf: "S1" },
    { id: "S4", name: "Domänencontroller", typ: "Server (VM)", plattform: "Windows Server", anzahl: 1, raum: null, laeuftAuf: "S1" },
    { id: "N1", name: "Firewall", typ: "Netzkomponente", plattform: "Appliance", anzahl: 1, raum: "R1", laeuftAuf: null },
    { id: "C1", name: "Clients Verwaltung", typ: "Client (Gruppe)", plattform: "Windows 11", anzahl: 38, raum: "R2", laeuftAuf: null },
    { id: "C2", name: "Clients Personalabteilung", typ: "Client (Gruppe)", plattform: "Windows 11", anzahl: 3, raum: "R3", laeuftAuf: null },
    { id: "C3", name: "Notebooks Außendienst", typ: "Client (Gruppe)", plattform: "Windows 11", anzahl: 12, raum: "R2", laeuftAuf: null }
  ],

  /* Station 4 – Teilschritt Räume */
  raeume: [
    { id: "R1", name: "Serverraum", beschreibung: "Erdgeschoss Verwaltung, klimatisiert" },
    { id: "R2", name: "Büros Verwaltung", beschreibung: "1. OG, Großraum- und Einzelbüros" },
    { id: "R3", name: "Personalbüro", beschreibung: "1. OG, abschließbar" },
    { id: "R4", name: "Mobile Arbeitsplätze Außendienst", beschreibung: "Wechselnde Orte außerhalb des Firmengeländes: beim Kunden, im Hotel, unterwegs", genutzt: ["C3"] }
  ],

  /* Station 4 – Teilschritt Kommunikationsverbindungen */
  verbindungen: [
    { id: "K1", name: "Internetanbindung", von: "N1", nach: "Internet", beschreibung: "Glasfaseranschluss des Standorts" },
    { id: "K2", name: "Übermittlung Lohndaten", von: "N1", nach: "Externer Abrechnungsdienstleister", beschreibung: "Verschlüsselte Übertragung (VPN)" }
  ],

  /*
   * Übung 1: Gruppenbildung
   * Rohinventar, wie es z. B. aus einer Inventarisierung kommt.
   * Lösung: Zielgruppe (System-ID) + Begründung.
   */
  rohinventar: [
    {
      id: "I1",
      text: "PC-VW-001 bis PC-VW-020 – Arbeitsplätze Vertrieb, Windows 11, Standard-Image, ERP-Client, Büronetz",
      loesung: "C1",
      begruendung:
        "Gleicher Typ, gleiche Konfiguration, gleiche Anwendungen und gleiches Netz wie die übrigen Verwaltungs-PCs – zusammenfassen."
    },
    {
      id: "I2",
      text: "PC-VW-021 bis PC-VW-038 – Arbeitsplätze Einkauf und Buchhaltung, Windows 11, Standard-Image, ERP-Client, Büronetz",
      loesung: "C1",
      begruendung:
        "Die Abteilung ist eine andere, die technischen und organisatorischen Rahmenbedingungen sind aber gleich – gleiche Gruppe wie I1."
    },
    {
      id: "I3",
      text: "PC-PA-01 bis PC-PA-03 – Arbeitsplätze Personalabteilung, Windows 11, zusätzlich Lohnbuchhaltungs-Client",
      loesung: "C2",
      begruendung:
        "Andere Anwendung mit sensibleren Daten, voraussichtlich höherer Schutzbedarf – nicht mit den Verwaltungs-PCs zusammenfassen."
    },
    {
      id: "I4",
      text: "NB-AD-01 bis NB-AD-12 – Notebooks Außendienst, Windows 11, Standard-Image, mobil und per VPN genutzt",
      loesung: "C3",
      begruendung:
        "Gleiches Betriebssystem, aber andere Einsatzumgebung (mobil, außerhalb der Räume) – eigene Gruppe."
    },
    {
      id: "I5",
      text: "hv-01 – Server mit Hypervisor, betreibt die virtuellen Server",
      loesung: "S1",
      begruendung: "Der Host ist ein eigenes Zielobjekt; die darauf laufenden VMs werden separat erfasst."
    },
    {
      id: "I6",
      text: "db-01 – virtueller Server, Datenbanken für ERP und Lohnbuchhaltung",
      loesung: "S2",
      begruendung: "Eigene Aufgabe (Datenbanken) – eigenes Zielobjekt, Abhängigkeit zum Host dokumentieren."
    },
    {
      id: "I7",
      text: "mail-01 – virtueller Server, E-Mail und Groupware",
      loesung: "S3",
      begruendung: "Eigene Aufgabe (Groupware) – eigenes Zielobjekt."
    },
    {
      id: "I8",
      text: "dc-01 – virtueller Server, Domänencontroller",
      loesung: "S4",
      begruendung: "Zentrale Infrastrukturkomponente – eigenes Zielobjekt."
    },
    {
      id: "I9",
      text: "fw-01 – Firewall-Appliance am Internetübergang",
      loesung: "N1",
      begruendung: "Netzkomponente mit eigener Sicherheitsfunktion – eigenes Zielobjekt."
    }
  ],

  /*
   * Übung 2: Zuordnung Anwendungen → IT-Systeme
   * Spalten der Matrix (der Host S1 wird über die VM-Beziehung abgebildet).
   */
  matrixSpalten: ["S2", "S3", "S4", "N1", "C1", "C2", "C3"],
  anwendungSysteme: {
    A1: ["S2", "C1", "C3"],
    A2: ["S3", "N1", "C1", "C2", "C3"],
    A3: ["S2", "N1", "C2"],
    A4: ["S4", "C1", "C2", "C3"]
  },

  /*
   * Station 5 – Schutzbedarfsfeststellung
   * Werte: "n" = normal, "h" = hoch, "sh" = sehr hoch
   */
  schutzbedarf: {
    /* Von der Geschäftsführung festgelegte Schutzbedarfskategorien (vereinfacht) */
    kategorien: [
      {
        stufe: "n",
        finanziell: "unter 50.000 €",
        aufgaben: "Ausfall bis zu 3 Arbeitstage tolerierbar",
        personendaten: "Missbrauch hätte nur geringe Auswirkungen für Betroffene",
        aussenwirkung: "nur interne Beeinträchtigung"
      },
      {
        stufe: "h",
        finanziell: "50.000 € bis 500.000 €",
        aufgaben: "Ausfall höchstens 1 Arbeitstag tolerierbar",
        personendaten: "Missbrauch hätte erhebliche Auswirkungen (z. B. Gehalts- oder Bankdaten)",
        aussenwirkung: "Ansehensverlust bei Kunden oder Lieferanten"
      },
      {
        stufe: "sh",
        finanziell: "über 500.000 € bzw. existenzbedrohend",
        aufgaben: "Ausfall höchstens 2 Stunden tolerierbar",
        personendaten: "Missbrauch könnte Gesundheit oder wirtschaftliche Existenz Betroffener gefährden",
        aussenwirkung: "landesweiter Ansehensverlust, Verlust wichtiger Kunden"
      }
    ],

    /* Übung 1: Geschäftsprozesse und Anwendungen */
    prozesseAnwendungen: [
      {
        id: "GP1",
        fakten: {
          v: "Konstruktionszeichnungen und Preiskalkulationen wären für Wettbewerber wertvoll. Ein Abfluss könnte Folgeaufträge im Wert von bis zu 300.000 € kosten.",
          i: "Falsche Mengen oder Maße in Aufträgen führen zu Fehlproduktion; der Schaden liegt je Fall bei bis zu 150.000 €.",
          a: "Bei einem Ausfall können Aufträge bis zu drei Arbeitstage telefonisch und auf Papier angenommen werden."
        },
        loesung: { v: "h", i: "h", a: "n" }
      },
      {
        id: "GP2",
        fakten: {
          v: "Verarbeitet Gehalts- und Bankdaten aller 180 Beschäftigten.",
          i: "Fehlerhafte Abrechnungen führen zu Falschzahlungen, Rückforderungen und Vertrauensverlust bei den Beschäftigten.",
          a: "Die Abrechnung läuft monatlich. Ein Ausfall von einigen Tagen außerhalb des Abrechnungsfensters ist unkritisch."
        },
        loesung: { v: "h", i: "h", a: "n" }
      },
      {
        id: "A1",
        fakten: {
          v: "Enthält Kundendaten, Preise und Konstruktionsdaten aus der Auftragsabwicklung.",
          i: "Alle Auftragsdaten werden ausschließlich hier gepflegt.",
          a: "Unterstützt nur die Auftragsabwicklung; deren Ausweichverfahren gilt auch hier."
        },
        loesung: { v: "h", i: "h", a: "n" }
      },
      {
        id: "A2",
        fakten: {
          v: "Laut Richtlinie werden Konstruktions- und Personaldaten nicht per E-Mail versendet; übrige Korrespondenz ist allgemeiner Natur.",
          i: "Aufträge, die per E-Mail eingehen, werden im ERP erfasst und dem Kunden schriftlich bestätigt.",
          a: "Bei einem Ausfall wird auf Telefon ausgewichen; mehrere Tage sind tolerierbar."
        },
        loesung: { v: "n", i: "n", a: "n" }
      },
      {
        id: "A3",
        fakten: {
          v: "Enthält die vollständigen Personal-, Gehalts- und Bankdaten.",
          i: "Berechnet die Auszahlungsbeträge; Fehler wirken sich direkt auf die Zahlungen aus.",
          a: "Wird nur für die monatliche Abrechnung benötigt."
        },
        loesung: { v: "h", i: "h", a: "n" }
      },
      {
        id: "A4",
        fakten: {
          v: "Enthält Benutzerkonten und Passwort-Hashes aller Beschäftigten. Eine Kompromittierung ermöglicht den Zugriff auf alle Systeme.",
          i: "Manipulierte Gruppenmitgliedschaften verschaffen Unberechtigten Zugriff auf Gehalts- und Konstruktionsdaten.",
          a: "Ohne Domänenanmeldung kann in der gesamten Verwaltung niemand arbeiten. Ein Ausfall von mehr als einem halben Arbeitstag ist nicht tolerierbar."
        },
        loesung: { v: "h", i: "h", a: "h" }
      }
    ],

    /*
     * Übung 2: IT-Systeme
     * effekt: "keiner" | "kumulation" | "verteilung"
     * loesung = Ergebnis nach Maximumprinzip und ggf. Effekt
     */
    systeme: [
      { id: "S1", fakten: "Betreibt die virtuellen Server S2, S3 und S4.",
        effekt: "keiner", loesung: { v: "h", i: "h", a: "h" },
        begruendung: "Der Host übernimmt nach dem Maximumprinzip den höchsten Schutzbedarf der darauf laufenden VMs." },
      { id: "S2", fakten: "Hält die Datenbanken von ERP und Lohnbuchhaltung. Fällt der Server aus, stehen Auftragsabwicklung und Personalabrechnung gleichzeitig still. Diesen gleichzeitigen Ausfall toleriert die Geschäftsführung höchstens einen Arbeitstag.",
        effekt: "kumulation", loesung: { v: "h", i: "h", a: "h" },
        begruendung: "Einzeln haben beide Anwendungen bei der Verfügbarkeit nur normalen Schutzbedarf. Der gleichzeitige Ausfall beider Prozesse wiegt schwerer – Kumulationseffekt, Verfügbarkeit hoch." },
      { id: "S3", fakten: "Betreibt ausschließlich E-Mail und Groupware.",
        effekt: "keiner", loesung: { v: "n", i: "n", a: "n" },
        begruendung: "Übernimmt den Schutzbedarf der einzigen Anwendung A2." },
      { id: "S4", fakten: "Einziger Domänencontroller.",
        effekt: "keiner", loesung: { v: "h", i: "h", a: "h" },
        begruendung: "Übernimmt den Schutzbedarf des Verzeichnisdienstes A4." },
      { id: "N1", fakten: "Über die Firewall laufen die Internetanbindung und die Übermittlung der Lohndaten.",
        effekt: "keiner", loesung: { v: "h", i: "h", a: "n" },
        begruendung: "Wegen der Lohndatenübermittlung (A3) gilt für Vertraulichkeit und Integrität der Schutzbedarf hoch." },
      { id: "C1", fakten: "38 gleichartige Arbeitsplätze. Fällt einer aus, wechselt die Person an einen freien Platz oder erhält ein vorrätiges Ersatzgerät.",
        effekt: "verteilung", loesung: { v: "h", i: "h", a: "n" },
        begruendung: "Nach dem Maximumprinzip wäre die Verfügbarkeit hoch (wegen A4). Der Ausfall eines einzelnen Clients beeinträchtigt die Prozesse aber kaum – Verteilungseffekt, Verfügbarkeit normal." },
      { id: "C2", fakten: "3 Arbeitsplätze in der Personalabteilung. Die Kolleginnen vertreten sich gegenseitig, ein Ersatzgerät ist innerhalb eines Tages verfügbar.",
        effekt: "verteilung", loesung: { v: "h", i: "h", a: "n" },
        begruendung: "Wie bei C1: Ein einzelner Ausfall ist durch Vertretung abgedeckt – Verteilungseffekt, Verfügbarkeit normal." },
      { id: "C3", fakten: "12 Notebooks im Außendienst. Der Ausfall eines Geräts betrifft nur eine einzelne Person.",
        effekt: "verteilung", loesung: { v: "h", i: "h", a: "n" },
        begruendung: "Der Ausfall eines Geräts hat nur geringe Auswirkungen – Verteilungseffekt, Verfügbarkeit normal." }
    ],

    /* Übung 3: Räume (Maximumprinzip über die Systeme im Raum) */
    raeume: [
      { id: "R1", loesung: { v: "h", i: "h", a: "h" }, begruendung: "Enthält den Host S1 (und damit alle VMs) sowie die Firewall N1." },
      { id: "R2", loesung: { v: "h", i: "h", a: "n" }, begruendung: "Enthält die Clients C1 und die Notebooks C3 (wenn sie nicht unterwegs sind)." },
      { id: "R3", loesung: { v: "h", i: "h", a: "n" }, begruendung: "Enthält die Clients der Personalabteilung C2." },
      { id: "R4", loesung: { v: "h", i: "h", a: "n" }, begruendung: "An den mobilen Arbeitsplätzen werden die Notebooks C3 genutzt – der Raum übernimmt deren Schutzbedarf." }
    ],

    /* Übung 3: kritische Kommunikationsverbindungen */
    kriterien: [
      { id: "aussen", text: "Außenverbindung (z. B. ins Internet oder zu Dritten)" },
      { id: "v", text: "überträgt Informationen mit hohem Vertraulichkeitsbedarf" },
      { id: "i", text: "überträgt Informationen mit hohem Integritätsbedarf" },
      { id: "a", text: "überträgt Informationen mit hohem Verfügbarkeitsbedarf" },
      { id: "verbot", text: "über sie dürfen bestimmte schutzbedürftige Informationen nicht übertragen werden" }
    ],
    verbindungen: [
      { id: "K1", loesung: ["aussen", "verbot"],
        begruendung: "Außenverbindung ins Internet. Zudem dürfen Konstruktions- und Personaldaten laut Richtlinie nicht per E-Mail nach außen gelangen." },
      { id: "K2", loesung: ["aussen", "v", "i"],
        begruendung: "Außenverbindung zum Dienstleister, über die Gehalts- und Bankdaten mit hoher Vertraulichkeit und Integrität übertragen werden." }
    ]
  }
};
