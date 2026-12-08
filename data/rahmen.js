/*
 * Rahmenschritte der Standard-Absicherung nach BSI-Standard 200-2:
 * Initiierung (Kap. 3), Organisation (Kap. 4), Dokumentation (Kap. 5), Umsetzung (Kap. 9), Aufrechterhaltung (Kap. 10).
 * Gleiches Fallbeispiel (Brandtwerk Hydraulik GmbH, fiktiv). Texte sind eigene Zusammenfassungen, keine Zitate.
 */
window.GS = window.GS || {};

GS.rahmen = {
  /* Station 1: Inhalte der Leitlinie */
  leitlinie: [
    { id: "L1", titel: "Stellenwert der Informationssicherheit und Bedeutung der wesentlichen Informationen, Prozesse und der IT", loesung: "muss",
      begruendung: "Mindestinhalt: Die Leitlinie erklärt, warum Informationssicherheit für die Aufgabenerfüllung zählt." },
    { id: "L2", titel: "Bezug der Sicherheitsziele zu den Geschäftszielen", loesung: "muss",
      begruendung: "Mindestinhalt: Sicherheitsziele leiten sich aus den Geschäftszielen ab." },
    { id: "L3", titel: "Sicherheitsziele und Kernelemente der Sicherheitsstrategie", loesung: "muss",
      begruendung: "Mindestinhalt: Was soll erreicht werden, und auf welchem Weg?" },
    { id: "L4", titel: "Zusage der Geschäftsführung, die Leitlinie durchzusetzen, und Aussagen zur Erfolgskontrolle", loesung: "muss",
      begruendung: "Mindestinhalt: Ohne Rückhalt der Leitung bleibt die Leitlinie Papier." },
    { id: "L5", titel: "Beschreibung der Organisationsstruktur für den Sicherheitsprozess", loesung: "muss",
      begruendung: "Mindestinhalt: Wer ist wofür zuständig, an wen berichtet der ISB?" },
    { id: "L6", titel: "Wichtige Gefährdungen und gesetzliche Regelungen zur Motivation", loesung: "kann",
      begruendung: "Empfohlene Ergänzung, kein Mindestinhalt." },
    { id: "L7", titel: "Ankündigung eines Schulungs- und Sensibilisierungsprogramms", loesung: "kann",
      begruendung: "Empfohlene Ergänzung, kein Mindestinhalt." },
    { id: "L8", titel: "Freigegebene Ports und Regeln der Firewall", loesung: "nicht",
      begruendung: "Technische Details gehören in die Betriebsdokumentation; die Leitlinie ist ein kurzes Strategiepapier." },
    { id: "L9", titel: "Mindestlänge und Aufbau von Passwörtern", loesung: "nicht",
      begruendung: "Gehört in eine Richtlinie zum Passwortgebrauch, nicht in die Leitlinie." }
  ],

  /* Station 1: Wer übernimmt welche Aufgabe bei der Initiierung? */
  initiierungAufgaben: [
    { id: "I1", titel: "Gesamtverantwortung für Informationssicherheit übernehmen", loesung: "leitung", begruendung: "Die Verantwortung verbleibt bei der obersten Leitungsebene; delegiert wird nur die operative Aufgabe." },
    { id: "I2", titel: "Grundlegende Sicherheitsziele vorgeben und das angestrebte Sicherheitsniveau festlegen", loesung: "leitung", begruendung: "Ziele und Niveau leiten sich aus den Geschäftszielen ab – das entscheidet die Leitung." },
    { id: "I3", titel: "Interne und externe Rahmenbedingungen ermitteln, z. B. Gesetze, Verträge, Kundenanforderungen", loesung: "isb", begruendung: "Vorbereitende Analyse durch den Verantwortlichen für Informationssicherheit." },
    { id: "I4", titel: "Ersterfassung der Prozesse, Anwendungen und IT-Systeme erstellen", loesung: "isb", begruendung: "Operative Aufgabe, Grundlage für die Wahl der Vorgehensweise." },
    { id: "I5", titel: "Über die Vorgehensweise und den Geltungsbereich entscheiden", loesung: "leitung", begruendung: "Managemententscheidung nach Kap. 3.3.5 – auf Grundlage der Vorarbeiten." },
    { id: "I6", titel: "Personal, Zeit und Geld für den Sicherheitsprozess bereitstellen", loesung: "leitung", begruendung: "Nur die Leitung kann Ressourcen zusagen." },
    { id: "I7", titel: "Leitlinie in Kraft setzen und bekannt geben", loesung: "leitung", begruendung: "Die Leitung unterstreicht damit Stellenwert und Erwartungen." }
  ],

  /* Station 2: Wer eignet sich als ISB? */
  isbKandidaten: [
    { id: "O1", titel: "Ein aktiver Administrator übernimmt die Rolle zusätzlich", loesung: "ungeeignet",
      begruendung: "Hohe Wahrscheinlichkeit von Interessenkonflikten: Er müsste Entscheidungen widersprechen, die ihm die eigene Arbeit erleichtern." },
    { id: "O2", titel: "Der IT-Leiter wird ISB und bleibt in der IT-Abteilung angesiedelt", loesung: "ungeeignet",
      begruendung: "Der Standard rät von einer Verortung in der IT ab – Informationssicherheit schrumpft dort leicht auf IT-Sicherheit, und es drohen Rollenkonflikte." },
    { id: "O3", titel: "Ein Mitarbeiter aus dem Qualitätsmanagement, als Stabsstelle der Geschäftsführung, mit einem Fünftel seiner Arbeitszeit, Vortragsrecht und Weiterbildung", loesung: "geeignet",
      begruendung: "Unabhängig, direkt an der Leitung, mit Ressourcen und Qualifikation – so empfiehlt es der Standard." },
    { id: "O4", titel: "Die Datenschutzbeauftragte in Personalunion – Schnittstellen dokumentiert, beide Berichtswege zur Leitung, Unterstützung durch eine Assistenz", loesung: "geeignet",
      begruendung: "Die Rollen schließen sich nicht grundsätzlich aus, wenn Schnittstellen, Berichtswege und Ressourcen geklärt sind – das ist hier der Fall." },
    { id: "O5", titel: "Der Werkschutzleiter, weil er bereits „Sicherheitsbeauftragter“ ist", loesung: "ungeeignet",
      begruendung: "Der Titel ähnelt sich, die Aufgabe nicht: Arbeits- und Werkschutz sind ein anderes Fachgebiet." }
  ],

  /* Station 2: Aufgaben und Rollen */
  rollenAufgaben: [
    { id: "R1", titel: "Sicherheitsvorfälle untersuchen", loesung: "isb", begruendung: "Aufgabe des ISB nach Kap. 4.4." },
    { id: "R2", titel: "Der Leitung über den Stand der Informationssicherheit berichten", loesung: "isb", begruendung: "Der ISB bereitet die Informationen auf und berichtet direkt." },
    { id: "R3", titel: "Die Realisierung von Sicherheitsmaßnahmen anstoßen und überprüfen", loesung: "isb", begruendung: "Aufgabe des ISB nach Kap. 4.4." },
    { id: "R4", titel: "Über die Übernahme eines Restrisikos entscheiden", loesung: "leitung", begruendung: "Die Leitung trägt die Verantwortung für die Konsequenzen." },
    { id: "R5", titel: "Die Einhaltung des Datenschutzrechts überwachen", loesung: "dsb", begruendung: "Aufgabe der oder des Datenschutzbeauftragten." },
    { id: "R6", titel: "Das Sicherheitskonzept freigeben", loesung: "leitung", begruendung: "Der ISB erarbeitet es, die Freigabe erfolgt durch die Leitung (Kap. 5.2.1)." }
  ],

  /* Station 3: Vertraulichkeitsstufen */
  klassifikation: [
    { id: "D1", titel: "Produktkatalog mit Standardzylindern", loesung: "offen", begruendung: "Zur Veröffentlichung bestimmt." },
    { id: "D2", titel: "Speiseplan der Kantine und internes Telefonverzeichnis", loesung: "intern", begruendung: "Nur für Beschäftigte gedacht, ein Abfluss richtet kaum Schaden an." },
    { id: "D3", titel: "Gehalts- und Bankdaten der Beschäftigten", loesung: "vertraulich", begruendung: "Hoher Schutzbedarf (Station 5), Zugriff nur für einen kleinen Personenkreis." },
    { id: "D4", titel: "Zeichnung eines Standardzylinders für ein Kundenangebot", loesung: "vertraulich", begruendung: "Geht gezielt an einen Kunden, darf aber nicht frei verbreitet werden." },
    { id: "D5", titel: "Gesamtbestand der Konstruktionszeichnungen", loesung: "streng", begruendung: "Kronjuwel – existenzbedrohend bei Abfluss (siehe Kern-Absicherung)." },
    { id: "D6", titel: "Kalkulationsgrundlagen mit Kostensätzen und Margen", loesung: "streng", begruendung: "Kronjuwel – ermöglicht systematisches Unterbieten." }
  ],

  /* Station 3: Was gehört in den Managementbericht? */
  bericht: [
    { id: "B1", titel: "Umsetzungsgrad des Sicherheitskonzepts und seine Entwicklung seit dem letzten Bericht", loesung: "bericht", begruendung: "Status und Umsetzungsgrad sind typische Inhalte (Kap. 5.2.1)." },
    { id: "B2", titel: "Die drei größten Risiken mit konkretem Entscheidungsbedarf und Kosten", loesung: "bericht", begruendung: "Die Leitung muss entscheiden können – dafür braucht sie Risiken, Optionen und Kosten." },
    { id: "B3", titel: "Sicherheitsvorfälle des Quartals mit Auswirkungen und Konsequenzen", loesung: "bericht", begruendung: "Berichte über Sicherheitsvorfälle gehören in den Managementbericht." },
    { id: "B4", titel: "Vollständige Liste aller Firewall-Regeln", loesung: "technik", begruendung: "Detailwissen für den Betrieb, für die Leitung nicht entscheidungsrelevant." },
    { id: "B5", titel: "Rohdaten aus den Protokollen des Virenschutzes", loesung: "technik", begruendung: "Verdichtet als Kennzahl sinnvoll, als Rohdaten nicht." },
    { id: "B6", titel: "Ergebnisse von Audits und Fortschritt beim Abbau von Defiziten", loesung: "bericht", begruendung: "Audit-Ergebnisse und Risikobehandlungsplan gehören dazu." }
  ],

  /* Station 9: Umsetzungsreihenfolge */
  umsetzung: [
    { id: "DER.2.1.A2", titel: "Richtlinie zur Behandlung von Sicherheitsvorfällen erstellen", meta: "Defizit aus Station 7 · Basis-Anforderung", loesung: "basis" },
    { id: "CON.3.A15", titel: "Datensicherungen regelmäßig testen", meta: "Defizit aus Station 7 · Basis-Anforderung", loesung: "basis" },
    { id: "ORP.4.A1", titel: "Löschung von Benutzerkennungen zuverlässig regeln", meta: "Defizit aus Station 7 · Basis-Anforderung", loesung: "basis" },
    { id: "SYS.1.5.A11", titel: "Virtualisierungsinfrastruktur über ein gesondertes Managementnetz administrieren", meta: "Standard-Anforderung", loesung: "standard" },
    { id: "SYS.1.1.A24", titel: "Server regelmäßigen Sicherheitsprüfungen unterziehen", meta: "Standard-Anforderung", loesung: "standard" },
    { id: "E1", titel: "Admin-Jumphost mit Zwei-Faktor-Anmeldung für den Hypervisor", meta: "Maßnahme aus der Risikoanalyse (Station 8)", loesung: "zusaetzlich" },
    { id: "E2", titel: "Cyberversicherung für Wiederherstellung und Betriebsunterbrechung", meta: "Risikotransfer aus der Risikoanalyse (Station 8)", loesung: "zusaetzlich" }
  ],
  umsetzungHinweis: {
    basis: "Maßnahmen aus Basis-Anforderungen werden zuerst umgesetzt.",
    standard: "Danach folgen die Maßnahmen aus Standard-Anforderungen.",
    zusaetzlich: "Zusätzliche Maßnahmen für den erhöhten Schutzbedarf werden erst anschließend angepasst und realisiert."
  },

  /* Station 9: Realisierungsplan (Auszug) */
  plan: [
    { massnahme: "Konten Ausgeschiedener sperren, Austrittsprozess um Meldung an die IT ergänzen", anforderungen: "ORP.4.A1", verantwortlich: "Personalleitung, IT-Leitung", termin: "sofort / Q1", aufwand: "2 Personentage" },
    { massnahme: "Patchprozess für Server und Firewall mit monatlichem Wartungsfenster", anforderungen: "OPS.1.1.3.A15", verantwortlich: "IT-Leitung", termin: "Q1", aufwand: "4 Personentage, dann 1 Tag pro Monat" },
    { massnahme: "Richtlinie Sicherheitsvorfälle mit Meldewegen und Notfallkontakten", anforderungen: "DER.2.1.A2", verantwortlich: "ISB", termin: "Q1", aufwand: "5 Personentage" },
    { massnahme: "Halbjährlicher Wiederherstellungstest, beginnend mit dem Datenbankserver", anforderungen: "CON.3.A15, E5", verantwortlich: "Administration", termin: "Q1", aufwand: "2 Personentage je Test" },
    { massnahme: "Schlüsselbuch für den Serverraum, später elektronische Zutrittskontrolle", anforderungen: "INF.2.A6", verantwortlich: "Haustechnik", termin: "Q1 / Q3", aufwand: "gering / ca. 6.000 €" },
    { massnahme: "Managementnetz und Admin-Jumphost mit Zwei-Faktor", anforderungen: "SYS.1.5.A5, SYS.1.5.A11, E1", verantwortlich: "IT-Leitung", termin: "Q2", aufwand: "8 Personentage, ca. 4.000 €" },
    { massnahme: "Cyberversicherung abschließen", anforderungen: "E2", verantwortlich: "Geschäftsführung", termin: "Q2", aufwand: "Jahresprämie laut Angebot" }
  ],

  /* Station 10: Kennzahlen und Prüfmethoden */
  pruefung: [
    { id: "P1", titel: "Anteil der Clients mit aktuellem Virenschutz", loesung: "geeignet", begruendung: "Messbar, aussagekräftig, automatisch erhebbar – der Standard nennt die Aktualität des Virenschutzes als Beispiel." },
    { id: "P2", titel: "Ergebnis des halbjährlichen Wiederherstellungstests", loesung: "geeignet", begruendung: "Übungen und Tests wie die Back-up-Wiederherstellung sind ausdrücklich genannte Prüfmethoden." },
    { id: "P3", titel: "Zeit vom Erscheinen eines kritischen Patches bis zur Installation auf den Servern", loesung: "geeignet", begruendung: "Misst direkt das Defizit aus OPS.1.1.3.A15 und seinen Abbau." },
    { id: "P4", titel: "Seitenzahl des Sicherheitskonzepts", loesung: "ungeeignet", begruendung: "Sagt nichts über Wirksamkeit oder Umsetzung aus." },
    { id: "P5", titel: "Audit der Vorfallrichtlinie durch den ISB, der sie selbst geschrieben hat", loesung: "ungeeignet", begruendung: "Prüfungen sollen nicht von denen durchgeführt werden, die die Vorgaben entwickelt haben." },
    { id: "P6", titel: "Anzahl der gekauften Sicherheitsprodukte", loesung: "ungeeignet", begruendung: "Mehr Produkte bedeuten nicht mehr Sicherheit – keine Aussage über Zielerreichung." },
    { id: "P7", titel: "Externes Audit nach Abschluss der Umsetzung", loesung: "geeignet", begruendung: "Externe Prüfer vermeiden Betriebsblindheit." }
  ]
};

GS.inhalte = GS.inhalte || {};

GS.inhalte.initiierung = {
  ziel:
    "Informationssicherheit beginnt bei der obersten Leitungsebene: Sie übernimmt die Gesamtverantwortung, initiiert den Sicherheitsprozess und benennt einen Verantwortlichen. " +
    "Danach werden Rahmenbedingungen, Sicherheitsziele und das angemessene Sicherheitsniveau bestimmt, die Ersterfassung erstellt, die Vorgehensweise gewählt und die Leitlinie verabschiedet.",
  vorgehen: [
    { titel: "Verantwortung übernehmen", text: "Die Leitung initiiert, steuert und kontrolliert den Prozess, stellt Ressourcen bereit und benennt einen Verantwortlichen für Informationssicherheit." },
    { titel: "Rahmenbedingungen und Ziele", text: "Gesetze, Verträge, Geschäftsziele und Abhängigkeiten ermitteln; allgemeine Sicherheitsziele formulieren; Sicherheitsniveau der Geschäftsprozesse grob einschätzen." },
    { titel: "Ersterfassung", text: "Prozesse, Anwendungen, IT-Systeme, Räume und Netzübersicht grob erfassen." },
    { titel: "Vorgehensweise wählen", text: "Basis-, Kern- oder Standard-Absicherung und den Geltungsbereich festlegen – als Managemententscheidung." },
    { titel: "Leitlinie", text: "Kurzes Strategiepapier mit Stellenwert, Zielen, Strategie, Zusage der Leitung und Organisation; bekannt geben und regelmäßig aktualisieren." }
  ],
  praxistipps: [
    "Die Leitlinie kurz halten – mehr als 20 Seiten haben sich nicht bewährt.",
    "Möglichst viele Bereiche an der Leitlinie beteiligen, damit sich alle mit ihr identifizieren.",
    "Die Leitung nachweislich über Risiken aufklären – nach einem Vorfall gilt das als Bringschuld der Fachleute."
  ],
  quiz: [
    {
      frage: "Wo verbleibt die Verantwortung für Informationssicherheit, wenn ein ISB benannt ist?",
      optionen: ["Beim ISB", "Bei der IT-Leitung", "Bei der obersten Leitungsebene", "Beim BSI"],
      richtig: 2,
      erklaerung: "Delegiert wird die operative Aufgabe; die Verantwortung bleibt bei der Leitung."
    },
    {
      frage: "Welcher Inhalt gehört nicht zu den Mindestinhalten der Leitlinie?",
      optionen: ["Sicherheitsziele und Kernelemente der Strategie", "Beschreibung der Organisationsstruktur", "Konkrete Firewall-Regeln", "Zusage der Leitung, die Leitlinie durchzusetzen"],
      richtig: 2,
      erklaerung: "Technische Details gehören in nachgeordnete Dokumente."
    },
    {
      frage: "Wann sollten neue Beschäftigte die Leitlinie erläutert bekommen?",
      optionen: ["Nach der Probezeit", "Bevor sie Zugang zur Informationsverarbeitung erhalten", "Nur auf Nachfrage", "Beim jährlichen Audit"],
      richtig: 1,
      erklaerung: "So kennen sie Stellenwert und Regeln, bevor sie mit Informationen arbeiten."
    }
  ]
};

GS.inhalte.organisation = {
  ziel:
    "Ein Sicherheitsprozess braucht eine passende Organisation: klar definierte Rollen, qualifizierte Personen mit ausreichenden Ressourcen und die Einbindung der " +
    "Informationssicherheit in alle relevanten Abläufe. Zentrale Rolle ist der oder die Informationssicherheitsbeauftragte (ISB).",
  vorgehen: [
    { titel: "In Abläufe integrieren", text: "Informationssicherheit gehört in Geschäftsprozesse, Projekte und Beschaffung – nicht als Nachgedanke." },
    { titel: "Rollen festlegen", text: "Je nach Größe: ISB, IS-Management-Team, IS-Koordinierungsausschuss, Bereichs- oder Projekt-ISB, ICS-ISB." },
    { titel: "ISB benennen", text: "Hauptansprechpartner für alle Belange der Informationssicherheit; berät und unterstützt die Leitung." },
    { titel: "Unabhängigkeit sichern", text: "Am besten als Stabsstelle der Leitung, mit direktem Vortragsrecht – nicht in der IT-Abteilung." },
    { titel: "Zusammenarbeit regeln", text: "Schnittstellen zu Datenschutz, Notfallmanagement, IT-Betrieb und externen Dienstleistern festlegen." }
  ],
  praxistipps: [
    "Bezeichnungen wie CISO oder ISM sind gleichwertig – entscheidend sind Aufgaben, Befugnisse und Ressourcen.",
    "Eine Personalunion von ISB und Datenschutzbeauftragter ist möglich, wenn Schnittstellen, Berichtswege und Kapazität geklärt sind.",
    "Kleine Institutionen brauchen kein großes Gremium – aber eine Vertretung des ISB."
  ],
  quiz: [
    {
      frage: "Wo sollte der ISB organisatorisch angesiedelt sein?",
      optionen: ["In der IT-Abteilung", "Als Stabsstelle direkt bei der Leitung", "In der Personalabteilung", "Beim externen Dienstleister"],
      richtig: 1,
      erklaerung: "So bleibt der ISB unabhängig und hat direkten Zugang zur Leitung."
    },
    {
      frage: "Warum ist ein aktiver Administrator als ISB problematisch?",
      optionen: ["Weil Administratoren nicht qualifiziert sind", "Weil es zu Interessenkonflikten kommt", "Weil das BSI es verbietet", "Weil Administratoren keine Berichte schreiben"],
      richtig: 1,
      erklaerung: "Er müsste Entscheidungen widersprechen, die ihm die eigene Arbeit erleichtern."
    },
    {
      frage: "Was muss der ISB jederzeit haben?",
      optionen: ["Administratorrechte auf allen Systemen", "Ein direktes Vortragsrecht bei der Leitung", "Ein eigenes Budget ohne Abstimmung", "Zugriff auf alle Kronjuwelen"],
      richtig: 1,
      erklaerung: "Nur so kann er die Leitung rechtzeitig über Vorfälle, Risiken und Maßnahmen informieren. Bei Kronjuwelen kann es sogar sinnvoll sein, dass der ISB sie nicht einsehen darf."
    }
  ]
};

GS.inhalte.dokumentation = {
  ziel:
    "Der Sicherheitsprozess wird so dokumentiert, dass Entscheidungen später nachvollziehbar sind – mit angemessenem Aufwand. Grundlage ist ein einfaches Klassifikationsschema " +
    "für Informationen. Die Leitung erhält regelmäßig verdichtete Berichte, aus denen sie Entscheidungen ableiten kann.",
  vorgehen: [
    { titel: "Klassifikationsschema", text: "Wenige, klar abgegrenzte Stufen, etwa offen, intern, vertraulich, streng vertraulich – so einfach, dass alle es anwenden können." },
    { titel: "Berichte an die Leitung", text: "Status und Umsetzungsgrad, Audit-Ergebnisse, Vorfälle, Erfolge und Probleme, Abbau von Defiziten – kurz und entscheidungsorientiert." },
    { titel: "Dokumentation im Prozess", text: "Konzepte, Richtlinien, Check-Ergebnisse und Entscheidungen festhalten; oft reicht ein Wiki oder eine Tabelle." },
    { titel: "Anforderungen an Dokumente", text: "Aktuell, versioniert, mit Verantwortlichen, für die Zielgruppe verständlich, angemessen geschützt." },
    { titel: "Informationsfluss und Meldewege", text: "Festlegen, wer wen worüber informiert – auch bei Sicherheitsvorfällen." }
  ],
  praxistipps: [
    "Bei der Basis-Absicherung die Dokumentation besonders schlank halten.",
    "Ist eine Zertifizierung geplant, sind bestimmte Referenzdokumente Pflicht – früh berücksichtigen.",
    "Den Managementbericht kurz halten: Die Leitung braucht Überblick und Entscheidungsbedarf, keine technischen Details."
  ],
  quiz: [
    {
      frage: "Welche Eigenschaft sollte ein Klassifikationsschema haben?",
      optionen: ["Möglichst viele Stufen", "Einfach verständlich und leicht anwendbar", "Für jede Datei eine eigene Stufe", "Nur für die IT-Abteilung verständlich"],
      richtig: 1,
      erklaerung: "Jede zusätzliche Stufe erschwert die Anwendung und den Austausch mit anderen Institutionen."
    },
    {
      frage: "Muss für jede Dokumentationspflicht ein eigenes Dokument entstehen?",
      optionen: ["Ja, immer", "Nein, meist reicht es, die Information an geeigneter Stelle festzuhalten", "Nur bei der Standard-Absicherung", "Nur bei Kronjuwelen"],
      richtig: 1,
      erklaerung: "Ein Wiki, vorhandene Texte oder Tabellen genügen in der Regel."
    },
    {
      frage: "Wer gibt das Sicherheitskonzept frei?",
      optionen: ["Der ISB", "Die IT-Leitung", "Die Leitungsebene", "Der Datenschutzbeauftragte"],
      richtig: 2,
      erklaerung: "Der ISB erarbeitet es, die Leitung gibt es frei."
    }
  ]
};

GS.inhalte.umsetzung = {
  ziel:
    "Nach Check und Risikoanalyse werden die fehlenden Maßnahmen geplant, umgesetzt, begleitet und überwacht. Weil Geld und Personal begrenzt sind, " +
    "werden die Ergebnisse gesichtet, Kosten geschätzt, eine Reihenfolge festgelegt und Verantwortliche bestimmt.",
  vorgehen: [
    { titel: "Ergebnisse sichten", text: "Defizite aus dem Check und Maßnahmenvorschläge der Risikoanalyse zusammenführen und konsolidieren." },
    { titel: "Kosten und Aufwand schätzen", text: "Investitionen und Personalaufwand aufbereiten; die Leitung entscheidet über das Budget und trägt ein verbleibendes Restrisiko." },
    { titel: "Reihenfolge festlegen", text: "Zuerst Basis-, dann Standard-Anforderungen, danach zusätzliche Maßnahmen für erhöhten Schutzbedarf; ergänzend Lebenszyklus, Abhängigkeiten, Bausteine mit großem Einfluss (Server vor Clients) und Bausteine mit vielen Defiziten berücksichtigen." },
    { titel: "Aufgaben und Verantwortung", text: "Wer setzt was bis wann um, wer überwacht die Umsetzung?" },
    { titel: "Realisierung begleiten", text: "Schulungen und Sensibilisierung rechtzeitig einplanen, damit neue Maßnahmen akzeptiert werden." }
  ],
  praxistipps: [
    "Reicht das Budget nicht, das Restrisiko mithilfe der Kreuzreferenztabellen transparent machen und der Leitung zur Entscheidung vorlegen.",
    "Die Umsetzungshinweise zu den Bausteinen sind Beispiele, keine Pflicht – eigene Maßnahmen sind erlaubt.",
    "Einen Realisierungsplan führen und den Fortschritt im Managementbericht zeigen."
  ],
  quiz: [
    {
      frage: "In welcher Reihenfolge werden Maßnahmen grundsätzlich umgesetzt?",
      optionen: ["Erhöhter Schutzbedarf, Standard, Basis", "Basis, Standard, danach zusätzliche Maßnahmen", "Nach Kosten aufsteigend", "In der Reihenfolge der Bausteinnummern"],
      richtig: 1,
      erklaerung: "So steht das Fundament, bevor auf erhöhten Schutzbedarf aufgebaut wird."
    },
    {
      frage: "Was passiert, wenn das Budget nicht für alle Maßnahmen reicht?",
      optionen: ["Die fehlenden Anforderungen werden gestrichen", "Das entstehende Restrisiko wird transparent gemacht und der Leitung zur Entscheidung vorgelegt", "Der ISB entscheidet allein", "Die Maßnahmen werden auf das nächste Jahr verschoben, ohne Dokumentation"],
      richtig: 1,
      erklaerung: "Erst wenn die Leitung das Restrisiko für tragbar erklärt, geht es weiter."
    },
    {
      frage: "Sind die Umsetzungshinweise des BSI verbindlich?",
      optionen: ["Ja, sie müssen wörtlich umgesetzt werden", "Nein, sie sind Beispiele und können durch eigene Maßnahmen ersetzt werden", "Nur bei Basis-Anforderungen", "Nur bei einer Zertifizierung"],
      richtig: 1,
      erklaerung: "Verbindlich sind die Anforderungen, nicht die beispielhaften Maßnahmen."
    }
  ]
};

GS.inhalte.aufrechterhaltung = {
  ziel:
    "Ein einmal erreichtes Sicherheitsniveau hält nicht von selbst. Der Sicherheitsprozess wird regelmäßig auf Wirksamkeit und Effizienz geprüft, die Leitung bewertet ihn " +
    "(Managementbewertung), und die Ergebnisse fließen als Verbesserungen zurück – ein kontinuierlicher Kreislauf.",
  vorgehen: [
    { titel: "Messung festlegen", text: "WAS wird gemessen, WER ist verantwortlich, WANN wird ausgewertet – mit einer sinnvollen, kleinen Zahl von Zielen." },
    { titel: "Prüfen", text: "Kennzahlen, Auswertung von Vorfällen, Übungen und Tests, interne und externe Audits, Reifegradbewertung, gegebenenfalls Zertifizierung." },
    { titel: "Unabhängig prüfen", text: "Prüfungen nicht durch diejenigen, die die Vorgaben entwickelt haben; externe Fachleute gegen Betriebsblindheit." },
    { titel: "Strategie überprüfen", text: "Passen Ziele, Strategie und Organisation noch zu den Rahmenbedingungen?" },
    { titel: "Ergebnisse übernehmen", text: "Erkenntnisse in Konzept, Maßnahmen und Organisation einarbeiten; Beschlüsse dokumentieren." }
  ],
  praxistipps: [
    "Bei Häufung von Vorfällen oder großen Änderungen nicht auf den Routinetermin warten.",
    "Automatisiertes Monitoring liefert Kennzahlen mit wenig Aufwand.",
    "In kleinen Institutionen reichen oft eine Durchsicht der Dokumente und ein Workshop zu Erfahrungen und Problemen."
  ],
  quiz: [
    {
      frage: "Was legt die Sicherheitsstrategie für die Messung der Zielerreichung mindestens fest?",
      optionen: ["Nur das Budget", "Was gemessen wird, wer verantwortlich ist und wann ausgewertet wird", "Die Namen aller Prüfer", "Die Anzahl der Audits pro Jahr"],
      richtig: 1,
      erklaerung: "WAS, WER und WANN – mit einer sinnvollen Anzahl von Zielen."
    },
    {
      frage: "Wer sollte ein Audit der Vorfallrichtlinie nicht durchführen?",
      optionen: ["Die interne Revision", "Ein externer Auditor", "Die Person, die die Richtlinie geschrieben hat", "Ein Bereichs-ISB eines anderen Standorts"],
      richtig: 2,
      erklaerung: "Prüfer und Ersteller sollen getrennt sein."
    },
    {
      frage: "Wann muss die Leitung außerhalb des Routinetermins über den Sicherheitsprozess beraten?",
      optionen: ["Nie", "Bei Häufung von Vorfällen oder gravierenden Änderungen der Rahmenbedingungen", "Nur bei einer Zertifizierung", "Nur auf Wunsch des Datenschutzbeauftragten"],
      richtig: 1,
      erklaerung: "Die Managementbewertung findet regelmäßig und bei Bedarf statt."
    }
  ]
};
