/*
 * Stationen der Standard-Absicherung (BSI-Standard 200-2): Rahmenschritte Kap. 3–5, Kernschritte Kap. 8, Umsetzung und Aufrechterhaltung Kap. 9–10
 * Texte sind eigene Zusammenfassungen, keine Zitate.
 */
window.GS = window.GS || {};

/* Alle Prozessschritte sind Stationen; keine Schritte außerhalb des Lernpfads mehr */
GS.prozess = { vorher: [], nachher: [] };

GS.stationen = [
  {
    id: "initiierung", nr: 1, titel: "Initiierung", quelle: "BSI-Standard 200-2, Kap. 3",
    status: "verfuegbar", modul: "initiierung",
    kurz: "Wer übernimmt Verantwortung, welche Ziele gelten, und was steht in der Leitlinie?",
    eingabe: "Entschluss der Leitung, Informationssicherheit anzugehen",
    ergebnis: "Verantwortlicher benannt, Ersterfassung, Vorgehensweise, Leitlinie"
  },
  {
    id: "organisation", nr: 2, titel: "Organisation", quelle: "BSI-Standard 200-2, Kap. 4",
    status: "verfuegbar", modul: "organisation",
    kurz: "Welche Rollen braucht der Sicherheitsprozess, und wer eignet sich als ISB?",
    eingabe: "Leitlinie mit Organisationsstruktur",
    ergebnis: "Benannter ISB, Rollen und Zuständigkeiten"
  },
  {
    id: "dokumentation", nr: 3, titel: "Dokumentation", quelle: "BSI-Standard 200-2, Kap. 5",
    status: "verfuegbar", modul: "dokumentation",
    kurz: "Wie werden Informationen klassifiziert und der Leitung berichtet?",
    eingabe: "Sicherheitsorganisation",
    ergebnis: "Klassifikationsschema, Berichts- und Dokumentationsregeln"
  },
  {
    id: "struktur",
    nr: 4,
    titel: "Strukturanalyse",
    quelle: "BSI-Standard 200-2, Kap. 8.1",
    status: "verfuegbar",
    kurz: "Welche Objekte gehören zum Informationsverbund und wie hängen sie zusammen?",
    eingabe: "Festgelegter Geltungsbereich (Informationsverbund)",
    ergebnis: "Bereinigte Objektlisten mit Abhängigkeiten",
    modul: "struktur"
  },
  {
    id: "schutzbedarf",
    nr: 5,
    titel: "Schutzbedarfsfeststellung",
    quelle: "BSI-Standard 200-2, Kap. 8.2",
    status: "verfuegbar",
    meilenstein: "M2",
    modul: "schutzbedarf",
    kurz: "Wie schwer wiegt ein Verlust von Vertraulichkeit, Integrität oder Verfügbarkeit?",
    eingabe: "Objektlisten und Abhängigkeiten aus der Strukturanalyse (Musterlösung)",
    ergebnis: "Schutzbedarf je Zielobjekt mit Begründung"
  },
  {
    id: "modellierung",
    nr: 6,
    titel: "Modellierung",
    quelle: "BSI-Standard 200-2, Kap. 8.3",
    status: "verfuegbar",
    meilenstein: "M3",
    modul: "modellierung",
    kurz: "Welche Bausteine des IT-Grundschutz-Kompendiums gelten für welches Zielobjekt?",
    eingabe: "Zielobjekte mit Schutzbedarf",
    ergebnis: "Modellierungstabelle (Baustein ↔ Zielobjekt)"
  },
  {
    id: "check",
    nr: 7,
    titel: "IT-Grundschutz-Check",
    quelle: "BSI-Standard 200-2, Kap. 8.4",
    status: "verfuegbar",
    meilenstein: "M3",
    modul: "check",
    kurz: "Welche Anforderungen sind bereits erfüllt, welche nicht?",
    eingabe: "Modellierung mit den zugehörigen Anforderungen",
    ergebnis: "Soll-Ist-Vergleich und Defizitliste"
  },
  {
    id: "risiko",
    nr: 8,
    titel: "Risikoanalyse",
    quelle: "BSI-Standard 200-2, Kap. 8.5 und BSI-Standard 200-3",
    status: "verfuegbar",
    meilenstein: "M4",
    modul: "risiko",
    kurz: "Wo reicht der Grundschutz nicht aus und wie werden die Risiken behandelt?",
    eingabe: "Zielobjekte mit hohem Schutzbedarf oder ohne passenden Baustein",
    ergebnis: "Bewertete und behandelte Risiken"
  },
  {
    id: "umsetzung", nr: 9, titel: "Umsetzung", quelle: "BSI-Standard 200-2, Kap. 9",
    status: "verfuegbar", modul: "umsetzung",
    kurz: "In welcher Reihenfolge und von wem werden die fehlenden Maßnahmen umgesetzt?",
    eingabe: "Defizite aus dem Check und Maßnahmen aus der Risikoanalyse",
    ergebnis: "Realisierungsplan mit Reihenfolge, Verantwortung und Aufwand"
  },
  {
    id: "aufrechterhaltung", nr: 10, titel: "Aufrechterhaltung", quelle: "BSI-Standard 200-2, Kap. 10",
    status: "verfuegbar", modul: "aufrechterhaltung",
    kurz: "Wie wird geprüft, ob die Informationssicherheit wirkt, und wie wird sie verbessert?",
    eingabe: "Umgesetzte Maßnahmen und Realisierungsplan",
    ergebnis: "Kennzahlen, Prüfplan und Managementbewertung"
  }
];

/* Inhalte Station 4 */
GS.inhalte = GS.inhalte || {};
GS.inhalte.struktur = {
  ziel:
    "Die Strukturanalyse liefert das Mengengerüst für alle weiteren Schritte. " +
    "Ohne vollständige Objektlisten und bekannte Abhängigkeiten lässt sich der Schutzbedarf " +
    "später nicht sauber vererben und die Modellierung bleibt lückenhaft.",
  teilschritte: [
    { titel: "Geschäftsprozesse und Informationen", text: "Welche Prozesse liegen im Geltungsbereich und welche Informationen verarbeiten sie?" },
    { titel: "Anwendungen", text: "Welche Anwendungen unterstützen die Prozesse?" },
    { titel: "Netzplan", text: "Wie sind die Systeme miteinander und mit der Außenwelt verbunden?" },
    { titel: "IT-Systeme", text: "Auf welchen Servern, Clients und Netzkomponenten laufen die Anwendungen?" },
    { titel: "ICS-Systeme und sonstige Geräte", text: "Gibt es Steuerungstechnik, IoT-Geräte oder Drucker, die erfasst werden müssen?" },
    { titel: "Räume", text: "Wo stehen die Systeme und wo wird gearbeitet?" }
  ],
  gruppenkriterien: [
    "gleicher Typ",
    "gleiche oder nahezu gleiche Konfiguration",
    "gleiche oder nahezu gleiche Netzanbindung",
    "gleiche administrative und infrastrukturelle Rahmenbedingungen",
    "gleiche Anwendungen bzw. Aufgaben",
    "gleicher Schutzbedarf"
  ],
  praxistipps: [
    "Mit den Geschäftsprozessen beginnen, nicht mit dem Inventar – sonst fehlt die Begründung, warum ein System relevant ist.",
    "Gruppen so groß wie möglich, aber nur so groß, dass alle Mitglieder wirklich gleich behandelt werden können.",
    "Virtuelle Systeme eigenständig erfassen und die Beziehung zum Host dokumentieren.",
    "Abhängigkeiten gleich mit erfassen – sie werden für die Vererbung des Schutzbedarfs benötigt."
  ],
  quiz: [
    {
      frage: "Welches Merkmal ist KEIN Kriterium für die Gruppenbildung?",
      optionen: [
        "Gleicher Schutzbedarf",
        "Gleiche Anwendungen bzw. Aufgaben",
        "Gleiches Anschaffungsdatum",
        "Gleiche Netzanbindung"
      ],
      richtig: 2,
      erklaerung:
        "Das Anschaffungsdatum spielt für die Sicherheitsbetrachtung keine Rolle. Entscheidend ist, ob die Objekte technisch und organisatorisch gleich behandelt werden können."
    },
    {
      frage: "Womit sollte die Strukturanalyse beginnen?",
      optionen: [
        "Mit dem Netzplan",
        "Mit den Geschäftsprozessen und den verarbeiteten Informationen",
        "Mit der Inventarliste der IT-Abteilung",
        "Mit den Räumen"
      ],
      richtig: 1,
      erklaerung:
        "Die Erhebung geht von den Geschäftsprozessen aus. Daraus folgen die Anwendungen, dann die Systeme und Räume, die diese Anwendungen tragen."
    },
    {
      frage: "Warum werden die Abhängigkeiten zwischen den Objekten dokumentiert?",
      optionen: [
        "Damit der Netzplan vollständig ist",
        "Weil das Kompendium es für jeden Baustein vorschreibt",
        "Damit der Schutzbedarf später entlang der Abhängigkeiten vererbt werden kann",
        "Damit sich die Anzahl der Zielobjekte reduziert"
      ],
      richtig: 2,
      erklaerung:
        "Der Schutzbedarf eines IT-Systems ergibt sich aus den Anwendungen, die darauf laufen – und diese aus den Prozessen. Ohne Abhängigkeiten ist diese Ableitung nicht möglich."
    },
    {
      frage: "Wie werden virtuelle Server in der Strukturanalyse behandelt?",
      optionen: [
        "Gar nicht, nur der Host wird erfasst",
        "Als eigene Zielobjekte, die Beziehung zum Host wird dokumentiert",
        "Immer zusammen mit dem Host als eine Gruppe",
        "Nur, wenn sie einen hohen Schutzbedarf haben"
      ],
      richtig: 1,
      erklaerung:
        "VMs haben eigene Aufgaben und eigene Konfigurationen. Sie werden daher eigenständig erfasst; über die Beziehung zum Host wirkt sich ihr Schutzbedarf später auch auf diesen aus."
    }
  ]
};

/* Inhalte Station 5 */
GS.inhalte.schutzbedarf = {
  ziel:
    "Die Schutzbedarfsfeststellung beantwortet, welcher Schaden entstehen kann, wenn Vertraulichkeit, " +
    "Integrität oder Verfügbarkeit verloren gehen. Sie entscheidet, ob die Standard-Anforderungen des " +
    "IT-Grundschutzes ausreichen oder ob für ein Zielobjekt zusätzlich eine Risikoanalyse nötig ist.",
  stufen: [
    { stufe: "n", text: "Die Schadensauswirkungen sind begrenzt und überschaubar." },
    { stufe: "h", text: "Die Schadensauswirkungen können beträchtlich sein." },
    { stufe: "sh", text: "Die Schadensauswirkungen können ein existenziell bedrohliches, katastrophales Ausmaß erreichen." }
  ],
  szenarien: [
    "Verstoß gegen Gesetze, Vorschriften oder Verträge",
    "Beeinträchtigung des informationellen Selbstbestimmungsrechts",
    "Beeinträchtigung der persönlichen Unversehrtheit",
    "Beeinträchtigung der Aufgabenerfüllung",
    "Negative Innen- oder Außenwirkung",
    "Finanzielle Auswirkungen"
  ],
  vorgehen: [
    { titel: "Kategorien definieren", text: "Die Leitungsebene legt fest, was normal, hoch und sehr hoch für die Institution bedeutet – je Schadensszenario." },
    { titel: "Prozesse und Anwendungen", text: "Für jeden Grundwert wird anhand der Schadensszenarien der Schutzbedarf bestimmt und begründet." },
    { titel: "IT-Systeme", text: "Der Schutzbedarf wird über die Abhängigkeiten vererbt (Maximumprinzip) und auf Kumulations- und Verteilungseffekte geprüft." },
    { titel: "Räume", text: "Räume erben den Schutzbedarf der Systeme und Informationen, die sich darin befinden." },
    { titel: "Kommunikationsverbindungen", text: "Kritische Verbindungen werden identifiziert, etwa Außenverbindungen oder Verbindungen mit hochschutzbedürftigen Informationen." }
  ],
  effekte: [
    { titel: "Maximumprinzip", text: "Ein IT-System übernimmt je Grundwert den höchsten Schutzbedarf der Anwendungen, die es unterstützt." },
    { titel: "Kumulationseffekt", text: "Laufen mehrere Anwendungen auf einem System, kann der gemeinsame Schaden höher sein als der jeder einzelnen Anwendung – der Schutzbedarf steigt." },
    { titel: "Verteilungseffekt", text: "Ist eine Anwendung auf mehrere Systeme verteilt oder sind Systeme redundant, kann der Schutzbedarf eines einzelnen Systems niedriger sein – meist bei der Verfügbarkeit." }
  ],
  praxistipps: [
    "Jede Einstufung begründen – die Begründung ist im Audit wichtiger als der Wert selbst.",
    "Fachverantwortliche einbeziehen: Sie kennen die Auswirkungen eines Ausfalls besser als die IT.",
    "Abweichungen vom Maximumprinzip immer ausdrücklich als Kumulations- oder Verteilungseffekt dokumentieren.",
    "Jedes Zielobjekt mit hohem oder sehr hohem Schutzbedarf vormerken – es ist ein Kandidat für die Risikoanalyse."
  ],
  quiz: [
    {
      frage: "Wer legt fest, was „hoch“ und „sehr hoch“ für die Institution bedeutet?",
      optionen: ["Der IT-Betrieb", "Die Leitungsebene", "Der Auditor", "Das BSI verbindlich für alle Institutionen"],
      richtig: 1,
      erklaerung: "Die Definition der Schutzbedarfskategorien hat direkte Auswirkungen auf Ressourcen und den Umgang mit Risiken. Sie liegt daher bei der Leitungsebene; das BSI gibt nur Beispiele."
    },
    {
      frage: "Was besagt das Maximumprinzip?",
      optionen: [
        "Ein IT-System erhält immer den Schutzbedarf „sehr hoch“",
        "Der höchste Schutzbedarf aller Grundwerte gilt für alle drei Grundwerte",
        "Ein IT-System übernimmt je Grundwert den höchsten Schutzbedarf der Anwendungen, die es unterstützt",
        "Der Schutzbedarf wird aus dem Durchschnitt der Anwendungen gebildet"
      ],
      richtig: 2,
      erklaerung: "Das Maximum wird je Grundwert getrennt gebildet. Ein System kann also z. B. bei der Vertraulichkeit hoch und bei der Verfügbarkeit normal sein."
    },
    {
      frage: "Auf einem Server laufen mehrere Anwendungen mit jeweils normalem Verfügbarkeitsbedarf. Ein Ausfall legt alle gleichzeitig lahm und verursacht dadurch einen beträchtlichen Schaden. Wie nennt man das?",
      optionen: ["Verteilungseffekt", "Kumulationseffekt", "Maximumprinzip", "Restrisiko"],
      richtig: 1,
      erklaerung: "Beim Kumulationseffekt addieren sich viele kleine Schäden zu einem größeren. Der Schutzbedarf des Systems liegt dann über dem der einzelnen Anwendungen."
    },
    {
      frage: "Bei welchem Grundwert tritt der Verteilungseffekt typischerweise auf?",
      optionen: ["Vertraulichkeit", "Integrität", "Verfügbarkeit", "Bei keinem, er ist nur theoretisch"],
      richtig: 2,
      erklaerung: "Redundante oder gleichwertige Systeme fangen den Ausfall eines einzelnen Systems auf. Für die Vertraulichkeit hilft eine Verteilung dagegen meist nicht – jedes System enthält ja die Daten."
    },
    {
      frage: "Was folgt aus einem hohen oder sehr hohen Schutzbedarf für ein Zielobjekt?",
      optionen: [
        "Es wird aus dem Informationsverbund ausgeschlossen",
        "Es reicht immer die Umsetzung der Basis-Anforderungen",
        "Es ist ein Kandidat für eine Risikoanalyse nach BSI-Standard 200-3",
        "Es muss sofort ersetzt werden"
      ],
      richtig: 2,
      erklaerung: "Die Standard-Anforderungen sind für normalen Schutzbedarf ausgelegt. Bei hohem oder sehr hohem Schutzbedarf wird geprüft, ob zusätzliche Maßnahmen nötig sind – über die Risikoanalyse (Station 8)."
    }
  ]
};

/* Inhalte Station 6 */
GS.inhalte.modellierung = {
  ziel:
    "Bei der Modellierung wird der Informationsverbund mit den Bausteinen des IT-Grundschutz-Kompendiums nachgebildet. " +
    "Jedem Zielobjekt werden die passenden Bausteine zugeordnet. Die Anforderungen dieser Bausteine bilden das Soll für den IT-Grundschutz-Check.",
  vorgehen: [
    { titel: "Prozessbausteine", text: "ISMS, ORP, CON, OPS und DER werden in der Regel einmal auf den gesamten Informationsverbund angewendet." },
    { titel: "Systembausteine", text: "APP, SYS, NET, INF und IND werden den einzelnen Zielobjekten zugeordnet – oft mehrere je Objekt (allgemein + spezifisch)." },
    { titel: "Reihenfolge festlegen", text: "Das Kompendium kennzeichnet Bausteine mit R1, R2 oder R3; R1-Bausteine sind vorrangig umzusetzen, weil sie die Grundlage für einen effektiven Sicherheitsprozess bilden." },
    { titel: "Lücken erkennen", text: "Gibt es keinen passenden Baustein, wird das Zielobjekt für eine Risikoanalyse vorgemerkt; ggf. entsteht ein benutzerdefinierter Baustein." },
    { titel: "Dokumentieren", text: "Die Zuordnung wird in einer Modellierungstabelle festgehalten, inkl. Begründung für nicht angewendete Bausteine." }
  ],
  praxistipps: [
    "Erst den allgemeinen, dann den spezifischen Baustein wählen – z. B. SYS.1.1 und zusätzlich SYS.1.3.",
    "Bei Virtualisierung: Der Host erhält SYS.1.5, jede VM ihre eigenen Server-Bausteine.",
    "Begründen, warum ein naheliegender Baustein nicht modelliert wird (z. B. kein WLAN, keine Cloud).",
    "Objekte, für die nur APP.6 passt, direkt für die Risikoanalyse vormerken."
  ],
  quiz: [
    {
      frage: "Auf welches Zielobjekt werden Bausteine wie ISMS.1 oder ORP.4 angewendet?",
      optionen: ["Auf jedes einzelne IT-System", "Einmal auf den gesamten Informationsverbund", "Nur auf Räume", "Nur auf Anwendungen mit hohem Schutzbedarf"],
      richtig: 1,
      erklaerung: "Prozessbausteine regeln übergreifende Aspekte und werden deshalb in der Regel einmal für den gesamten Informationsverbund modelliert."
    },
    {
      frage: "Für das ERP-System gibt es keinen spezifischen Baustein. Was ist richtig?",
      optionen: [
        "Das ERP-System wird nicht modelliert",
        "Es wird mit APP.6 Allgemeine Software modelliert und für die Risikoanalyse vorgemerkt",
        "Es erhält automatisch den Datenbank-Baustein",
        "Es muss ersetzt werden"
      ],
      richtig: 1,
      erklaerung: "Ein allgemeiner Baustein deckt Grundanforderungen ab. Weil die spezifischen Gefährdungen nicht abgebildet sind, folgt eine Risikoanalyse."
    },
    {
      frage: "Welche Bausteine erhält ein virtueller Linux-Datenbankserver?",
      optionen: ["SYS.1.5 und APP.4.3", "SYS.1.1, SYS.1.3 und APP.4.3", "Nur SYS.1.5", "SYS.1.2.3 und APP.4.3"],
      richtig: 1,
      erklaerung: "Die VM ist ein eigenständiger Server mit Linux und Datenbank. SYS.1.5 Virtualisierung gehört zum Host."
    },
    {
      frage: "Wozu dient die Modellierung im weiteren Vorgehen?",
      optionen: [
        "Sie ersetzt die Schutzbedarfsfeststellung",
        "Sie liefert das Soll (die Anforderungen) für den IT-Grundschutz-Check",
        "Sie ist nur für die Zertifizierung relevant",
        "Sie legt die Risikoakzeptanzkriterien fest"
      ],
      richtig: 1,
      erklaerung: "Aus den zugeordneten Bausteinen ergibt sich die Menge der Anforderungen, die im IT-Grundschutz-Check mit dem Ist-Zustand verglichen wird."
    }
  ]
};

/* Inhalte Station 7 */
GS.inhalte.check = {
  ziel:
    "Der IT-Grundschutz-Check ist ein Soll-Ist-Vergleich: Für jede Anforderung der modellierten Bausteine wird festgestellt, " +
    "ob sie erfüllt ist. Grundlage sind Interviews mit den Zuständigen, ergänzt durch Stichproben und Begehungen.",
  status: [
    { k: "ja", text: "Alle Aspekte der Anforderung sind vollständig, wirksam und angemessen umgesetzt." },
    { k: "teilweise", text: "Die Anforderung ist nur zum Teil umgesetzt." },
    { k: "nein", text: "Die Anforderung ist noch nicht oder größtenteils nicht umgesetzt." },
    { k: "entbehrlich", text: "Die Anforderung ist im konkreten Umfeld nicht relevant (z. B. Funktion wird nicht genutzt) – mit dokumentierter Begründung." }
  ],
  vorgehen: [
    { titel: "Vorbereiten", text: "Ansprechpartner je Baustein festlegen, Unterlagen sichten, Termine planen." },
    { titel: "Interviews führen", text: "Anforderung für Anforderung mit den Zuständigen durchgehen und Aussagen festhalten." },
    { titel: "Stichproben", text: "Aussagen durch Einsicht in Konfigurationen, Dokumente oder durch Begehung überprüfen." },
    { titel: "Status festlegen", text: "Umsetzungsstatus mit Begründung dokumentieren; bei „teilweise“ und „nein“ den Handlungsbedarf notieren." },
    { titel: "Ergebnis übergeben", text: "Die Defizite fließen in den Realisierungsplan und in die Risikoanalyse ein." }
  ],
  praxistipps: [
    "Nie nur auf Aussagen verlassen – eine kurze Stichprobe entlarvt viele „Ja“-Antworten.",
    "„Entbehrlich“ ist kein Ausweg für unbequeme Anforderungen; entbehrlich ist eine Anforderung nur, wenn sie nicht relevant ist oder nachweislich gleichwertig anders erfüllt wird – immer mit Begründung. Bei Basis-Anforderungen ist eine Risikoübernahme ausgeschlossen.",
    "Bei „teilweise“ konkret festhalten, was fehlt – das ist später die Maßnahme.",
    "Interviews kurz halten und nach Bausteinen bündeln."
  ],
  quiz: [
    {
      frage: "Welche Umsetzungsstatus kennt der IT-Grundschutz-Check?",
      optionen: ["erfüllt / nicht erfüllt", "ja / teilweise / nein / entbehrlich", "gering / mittel / hoch", "geplant / umgesetzt / geprüft"],
      richtig: 1,
      erklaerung: "Jede Anforderung erhält einen dieser vier Status; „entbehrlich“ immer mit Begründung."
    },
    {
      frage: "CON.3.A9 regelt die Online-Datensicherung. Brandtwerk sichert ausschließlich im eigenen Haus und nutzt keinen Online-Speicher. Welcher Status ist richtig?",
      optionen: ["ja", "nein", "entbehrlich – mit Begründung", "teilweise"],
      richtig: 2,
      erklaerung: "Die Anforderung trifft fachlich nicht zu. Die Begründung wird dokumentiert und bei Änderungen neu geprüft."
    },
    {
      frage: "Worauf stützt sich der IT-Grundschutz-Check?",
      optionen: [
        "Ausschließlich auf vorhandene Dokumente",
        "Auf Interviews, ergänzt durch Stichproben und Begehungen",
        "Auf automatische Schwachstellenscans",
        "Auf die Selbsteinschätzung der Geschäftsführung"
      ],
      richtig: 1,
      erklaerung: "Interviews liefern den Großteil der Informationen; Stichproben sichern die Aussagen ab."
    },
    {
      frage: "Was geschieht mit Anforderungen im Status „teilweise“ oder „nein“?",
      optionen: [
        "Sie werden gestrichen",
        "Sie fließen als Defizite in den Realisierungsplan und ggf. in die Risikoanalyse ein",
        "Sie gelten nach einem Jahr automatisch als erfüllt",
        "Sie werden an das BSI gemeldet"
      ],
      richtig: 1,
      erklaerung: "Aus den Defiziten werden Maßnahmen abgeleitet, priorisiert und umgesetzt – Basis-Anforderungen zuerst."
    }
  ]
};

/* Inhalte Station 8 */
GS.inhalte.risiko = {
  ziel:
    "Der IT-Grundschutz deckt normalen Schutzbedarf und typische Einsatzszenarien ab. Für Zielobjekte mit hohem oder sehr hohem Schutzbedarf, " +
    "ohne passenden Baustein oder in untypischen Einsatzszenarien wird zusätzlich eine Risikoanalyse nach BSI-Standard 200-3 durchgeführt.",
  ausloeser: [
    "hoher oder sehr hoher Schutzbedarf in mindestens einem Grundwert",
    "kein hinreichend passender Baustein im Kompendium",
    "Einsatz in einem Szenario, das der IT-Grundschutz nicht vorsieht"
  ],
  schritte: [
    { titel: "Gefährdungsübersicht", text: "Relevante elementare Gefährdungen (G 0.1 – G 0.47) je Zielobjekt ermitteln, ergänzt um zusätzliche Gefährdungen." },
    { titel: "Risikoeinstufung", text: "Eintrittshäufigkeit und Schadenshöhe einschätzen und über die Risikomatrix eine Risikokategorie ableiten." },
    { titel: "Risikobehandlung", text: "Für mittlere, hohe und sehr hohe Risiken eine Option wählen: Vermeidung, Reduktion, Transfer oder Akzeptanz." },
    { titel: "Konsolidierung", text: "Zusätzliche Maßnahmen in das Sicherheitskonzept übernehmen; Restrisiken von der Leitung akzeptieren lassen." }
  ],
  haeufigkeit: [
    { k: "selten", text: "höchstens alle fünf Jahre" },
    { k: "mittel", text: "einmal alle fünf Jahre bis einmal im Jahr" },
    { k: "haeufig", text: "einmal im Jahr bis einmal im Monat" },
    { k: "sehrhaeufig", text: "mehrmals im Monat" }
  ],
  schaden: [
    { k: "vernachlaessigbar", text: "gering, kann vernachlässigt werden" },
    { k: "begrenzt", text: "begrenzt und überschaubar", fall: "unter 50.000 €" },
    { k: "betraechtlich", text: "kann beträchtlich sein", fall: "50.000 € bis 500.000 €" },
    { k: "existenzbedrohend", text: "kann existenziell bedrohliches, katastrophales Ausmaß erreichen", fall: "über 500.000 €" }
  ],
  optionen: [
    { k: "A", titel: "Vermeidung", text: "Die Risikoursache wird ausgeschlossen, z. B. durch Umstrukturierung des Prozesses." },
    { k: "B", titel: "Reduktion", text: "Zusätzliche Sicherheitsmaßnahmen senken Häufigkeit oder Schaden." },
    { k: "C", titel: "Transfer", text: "Das Risiko wird mit anderen geteilt, z. B. über Versicherung oder Outsourcing." },
    { k: "D", titel: "Akzeptanz", text: "Das Risiko wird auf nachvollziehbarer Grundlage bewusst getragen – Entscheidung der Leitung." }
  ],
  quiz: [
    {
      frage: "Wann ist eine Risikoanalyse nach BSI-Standard 200-3 erforderlich?",
      optionen: [
        "Für jedes Zielobjekt im Informationsverbund",
        "Bei hohem/sehr hohem Schutzbedarf, fehlendem passenden Baustein oder untypischem Einsatzszenario",
        "Nur bei einer ISO-27001-Zertifizierung",
        "Nur nach einem Sicherheitsvorfall"
      ],
      richtig: 1,
      erklaerung: "Für normalen Schutzbedarf hat das BSI die Risikobewertung bereits in die Bausteine eingearbeitet. Explizit analysiert wird nur, was darüber hinausgeht."
    },
    {
      frage: "Was bedeutet „indirekt relevant“ bei der Gefährdungsübersicht?",
      optionen: [
        "Die Gefährdung kann nicht auf das Zielobjekt einwirken",
        "Die Gefährdung wirkt ein, geht aber nicht über andere, allgemeinere Gefährdungen hinaus",
        "Die Gefährdung wird an einen Dienstleister übertragen",
        "Die Gefährdung ist besonders schwerwiegend"
      ],
      richtig: 1,
      erklaerung: "Indirekt relevante Gefährdungen müssen für dieses Zielobjekt nicht gesondert behandelt werden, weil sie bereits durch andere abgedeckt sind."
    },
    {
      frage: "Ein Unternehmen schließt für ein Risiko eine Cyberversicherung ab. Welche Option ist das?",
      optionen: ["Vermeidung", "Reduktion", "Transfer", "Akzeptanz"],
      richtig: 2,
      erklaerung: "Das finanzielle Risiko wird mit einer anderen Partei geteilt – Risikotransfer."
    },
    {
      frage: "Wer muss verbleibende Restrisiken akzeptieren?",
      optionen: ["Der ISB", "Der Administrator", "Die Leitungsebene", "Der Auditor"],
      richtig: 2,
      erklaerung: "Restrisiken werden der Leitungsebene zur Zustimmung vorgelegt. Damit ist dokumentiert, dass sich die Institution des Restrisikos bewusst ist."
    },
    {
      frage: "Aus welchen beiden Größen ergibt sich das Risiko in der Risikomatrix?",
      optionen: ["Schutzbedarf und Anzahl der Systeme", "Eintrittshäufigkeit und Schadenshöhe", "Kosten und Nutzen", "Umsetzungsstatus und Baustein"],
      richtig: 1,
      erklaerung: "Die Matrix verknüpft die eingeschätzte Eintrittshäufigkeit mit der potenziellen Schadenshöhe zu einer Risikokategorie."
    }
  ]
};
