/*
 * Station 8 – Risikoanalyse nach BSI-Standard 200-3
 */
window.GS = window.GS || {};

/* Beispielmatrix nach BSI-Standard 200-3, Abbildung 3: MATRIX[schaden][haeufigkeit] */
GS.risikoMatrix = {
  haeufigkeit: ["selten", "mittel", "haeufig", "sehrhaeufig"],
  schaden: ["vernachlaessigbar", "begrenzt", "betraechtlich", "existenzbedrohend"],
  namen: {
    selten: "selten", mittel: "mittel", haeufig: "häufig", sehrhaeufig: "sehr häufig",
    vernachlaessigbar: "vernachlässigbar", begrenzt: "begrenzt", betraechtlich: "beträchtlich", existenzbedrohend: "existenzbedrohend"
  },
  kategorien: { gering: "gering", mittel: "mittel", hoch: "hoch", sehrhoch: "sehr hoch" },
  werte: {
    vernachlaessigbar: ["gering", "gering", "gering", "gering"],
    begrenzt: ["gering", "gering", "mittel", "hoch"],
    betraechtlich: ["mittel", "mittel", "hoch", "sehrhoch"],
    existenzbedrohend: ["mittel", "hoch", "sehrhoch", "sehrhoch"]
  }
};

GS.risikoKategorie = function (h, s) {
  if (!h || !s) return null;
  var M = GS.risikoMatrix;
  return M.werte[s][M.haeufigkeit.indexOf(h)];
};

GS.fallbeispiel.risiko = {
  /* Übung 1: Gefährdungsübersicht für den Datenbankserver S2 */
  uebersicht: {
    ziel: "S2",
    hinweis: "S2 hat in allen Grundwerten hohen Schutzbedarf (Verfügbarkeit durch Kumulation) und hält die Daten beider Kernprozesse.",
    eintraege: [
      { g: "G 0.1", relevanz: "indirekt", begruendung: "Ein Feuer trifft Host und Serverraum. Für die VM bringt es gegenüber G 0.25 Ausfall keine neuen Aspekte." },
      { g: "G 0.13", relevanz: "nicht", begruendung: "Eine virtuelle Maschine hat keine eigene Abstrahlung – die Gefährdung kann nicht auf dieses Zielobjekt einwirken." },
      { g: "G 0.14", relevanz: "direkt", begruendung: "Die Datenbanken enthalten Konstruktions- und Gehaltsdaten – lohnendes Ziel für Spionage." },
      { g: "G 0.25", relevanz: "direkt", begruendung: "Ein Ausfall legt Auftragsabwicklung und Personalabrechnung gleichzeitig lahm." },
      { g: "G 0.28", relevanz: "direkt", begruendung: "Schwachstellen in Betriebssystem oder Datenbanksoftware wirken unmittelbar auf den Server." },
      { g: "G 0.32", relevanz: "direkt", begruendung: "Datenbankadministratoren können ohne weitere Kontrolle auf Gehaltsdaten zugreifen." },
      { g: "G 0.42", relevanz: "indirekt", begruendung: "Social Engineering richtet sich gegen Personen. Die Auswirkung auf den Server geht nicht über G 0.30 bzw. G 0.32 hinaus." },
      { g: "G 0.45", relevanz: "direkt", begruendung: "Datenverlust in den Datenbanken trifft beide Prozesse; die Wiederherstellung wurde nie getestet." }
    ],
    zusaetzlich: {
      id: "G z.1",
      titel: "Gleichzeitiger Ausfall beider Kernprozesse im Abrechnungszeitraum",
      text: "Fällt S2 in den letzten Tagen des Monats aus, verzögern sich Lohnzahlung und Rechnungsstellung gleichzeitig. Konkretisiert G 0.25 Ausfall von Geräten oder Systemen."
    }
  },

  /* Übung 2: Risikoeinstufung */
  risiken: [
    {
      id: "RS1", ziel: "S2", g: "G 0.25",
      szenario: "Ausfall des Datenbankservers",
      fakten: [
        "Seit der Inbetriebnahme gab es einen schweren Hardwareausfall am Host – vor vier Jahren.",
        "Die Wiederherstellung aus der Sicherung wurde nie getestet; der Administrator schätzt zwei bis drei Arbeitstage.",
        "Stillstand beider Kernprozesse: geschätzter Schaden rund 120.000 €."
      ],
      h: "mittel", s: "betraechtlich",
      begruendung: "Ein Ereignis in vier Jahren entspricht „mittel“ (alle fünf Jahre bis einmal im Jahr). 120.000 € liegen in der Kategorie „hoch“ des Schutzbedarfs bzw. „beträchtlich“."
    },
    {
      id: "RS2", ziel: "S1", g: "G 0.30",
      szenario: "Unberechtigte Administration des Hypervisors",
      fakten: [
        "Die Managementoberfläche ist aus dem gesamten Büronetz erreichbar (Defizit SYS.1.5.A5 aus dem IT-Grundschutz-Check).",
        "Mehrmals im Jahr werden Büro-Clients über Phishing kompromittiert.",
        "Wer den Hypervisor kontrolliert, hat Zugriff auf alle Server inklusive Lohn- und Konstruktionsdaten; Schaden geschätzt bis 400.000 €."
      ],
      h: "haeufig", s: "betraechtlich",
      begruendung: "Mehrere Gelegenheiten pro Jahr = „häufig“. 400.000 € liegen unter der Existenzgrenze von 500.000 € – „beträchtlich“."
    },
    {
      id: "RS3", ziel: "N1", g: "G 0.28",
      szenario: "Ausnutzung einer Schwachstelle der Firewall",
      fakten: [
        "Firmware-Updates werden teils Monate verspätet eingespielt (Defizit OPS.1.1.3.A15).",
        "Für das Firewall-Modell wurden im letzten Jahr mehrere kritische Schwachstellen veröffentlicht, die aktiv ausgenutzt werden.",
        "Ein Angreifer im internen Netz könnte Ransomware verteilen; Wiederherstellung und Betriebsunterbrechung werden auf über 600.000 € geschätzt."
      ],
      h: "haeufig", s: "existenzbedrohend",
      begruendung: "Schwachstellen dieses Modells werden mehrmals im Jahr veröffentlicht und kurz danach aktiv ausgenutzt; mit einer erfolgreichen Ausnutzung ist daher mehrmals im Jahr zu rechnen = „häufig“. Über 500.000 € gelten nach den Kategorien der Geschäftsführung als existenzbedrohend."
    },
    {
      id: "RS4", ziel: "C3", g: "G 0.17",
      szenario: "Verlust eines Außendienst-Notebooks",
      fakten: [
        "Pro Jahr gehen ein bis zwei Notebooks verloren.",
        "Die Festplatten sind vollständig verschlüsselt, Daten liegen zentral auf den Servern.",
        "Schaden: Wiederbeschaffung des Geräts, ca. 1.500 €."
      ],
      h: "haeufig", s: "vernachlaessigbar",
      begruendung: "Ein- bis zweimal im Jahr = „häufig“. Dank Verschlüsselung bleibt es beim Gerätewert – „vernachlässigbar“."
    }
  ],

  /* Übung 3: Entscheidungen den Behandlungsoptionen zuordnen */
  entscheidungen: [
    { id: "E1", text: "Die Managementoberfläche des Hypervisors wird in ein eigenes Managementnetz verlegt; Zugriff nur über einen Admin-Jumphost mit Zwei-Faktor-Anmeldung.", option: "B" },
    { id: "E2", text: "Eine Cyberversicherung übernimmt die Kosten für Wiederherstellung und Betriebsunterbrechung nach einem Angriff.", option: "C" },
    { id: "E3", text: "Der Fernwartungszugang des ERP-Herstellers wird abgeschaltet; Wartung findet nur noch vor Ort statt.", option: "A" },
    { id: "E4", text: "Die Geschäftsführung trägt das verbleibende mittlere Risiko beim Hypervisor bewusst und unterschreibt die Risikoübernahme.", option: "D" },
    { id: "E5", text: "Für den Datenbankserver wird halbjährlich die Wiederherstellung getestet und ein Hardware-Servicevertrag mit vier Stunden Reaktionszeit abgeschlossen.", option: "B" },
    { id: "E6", text: "Der Verlust einzelner verschlüsselter Notebooks wird ohne weitere Maßnahmen hingenommen.", option: "D" }
  ],

  /* Ergebnis: Risikoregister (vorher/nachher) */
  register: [
    {
      id: "RS1", optionen: ["B"],
      massnahme: "Halbjährlicher Wiederherstellungstest, Hardware-Servicevertrag mit 4 h Reaktionszeit (E5).",
      nachher: { h: "mittel", s: "begrenzt" },
      restrisiko: "Die Ausfallzeit sinkt auf unter einen Arbeitstag – Restrisiko gering."
    },
    {
      id: "RS2", optionen: ["B", "D"],
      massnahme: "Eigenes Managementnetz, Jumphost mit Zwei-Faktor-Anmeldung (E1); Restrisiko von der Geschäftsführung übernommen (E4).",
      nachher: { h: "selten", s: "betraechtlich" },
      restrisiko: "Mittleres Restrisiko, schriftlich von der Geschäftsführung akzeptiert."
    },
    {
      id: "RS3", optionen: ["B", "C"],
      massnahme: "Wartungsvertrag mit Firmware-Updates innerhalb von 72 h und Schwachstellenmonitoring; Cyberversicherung für Wiederherstellungskosten (E2).",
      nachher: { h: "selten", s: "betraechtlich" },
      restrisiko: "Häufigkeit sinkt durch zeitnahe Updates, der finanzielle Schaden wird teilweise auf die Versicherung übertragen; die Betriebsunterbrechung bleibt. Den Transfer entscheidet die Geschäftsführung, das mittlere Restrisiko wird ihr zur Akzeptanz vorgelegt."
    },
    {
      id: "RS4", optionen: ["D"],
      massnahme: "Keine zusätzliche Maßnahme; Verschlüsselung bleibt Pflicht (E6).",
      nachher: { h: "haeufig", s: "vernachlaessigbar" },
      restrisiko: "Geringes Risiko, akzeptiert."
    }
  ]
};
