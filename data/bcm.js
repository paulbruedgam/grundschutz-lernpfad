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
      status: "verfuegbar", modul: "bcmBao",
      kurz: "Stab aufbauen, Detektion, Alarmierung und Eskalation regeln, Sofortmaßnahmen festlegen, Stabsarbeit und Kommunikation vorbereiten.",
      eingabe: "Leitlinie BCMS", ergebnis: "Arbeitsfähige Besondere Aufbauorganisation"
    },
    {
      id: "bia", nr: 4, titel: "Business-Impact-Analyse", quelle: "BSI-Standard 200-4, Kap. 6 und 7",
      status: "verfuegbar", modul: "bcmBia",
      kurz: "Zeitkritische Geschäftsprozesse identifizieren, MTPD, RTO, RPO und Notbetriebsniveau festlegen, Ressourcenabhängigkeiten erheben.",
      eingabe: "Geschäftsprozesse im Geltungsbereich", ergebnis: "Zeitkritische Geschäftsprozesse und Ressourcen mit Wiederanlaufparametern"
    },
    {
      id: "sollist", nr: 5, titel: "Soll-Ist-Vergleich", quelle: "BSI-Standard 200-4, Kap. 8",
      status: "verfuegbar", modul: "bcmSollIst",
      kurz: "Geforderte Wiederanlaufzeiten der Ressourcen mit ihren tatsächlichen Wiederanlaufzeiten vergleichen.",
      eingabe: "BIA-Ergebnisse", ergebnis: "Abweichungen je Ressource"
    },
    {
      id: "risiko", nr: 6, titel: "BCM-Risikoanalyse", quelle: "BSI-Standard 200-4, Kap. 9",
      status: "verfuegbar", modul: "bcmRisiko",
      kurz: "Gefährdungen für zeitkritische Prozesse und Ressourcen einschätzen, bewerten und behandeln.",
      eingabe: "Zeitkritische Ressourcen", ergebnis: "Bewertete Risiken mit Behandlung"
    },
    {
      id: "strategien", nr: 7, titel: "BC-Strategien und -Lösungen", quelle: "BSI-Standard 200-4, Kap. 10",
      status: "verfuegbar", modul: "bcmStrategien",
      kurz: "Mögliche Strategien identifizieren, bewerten und von der Leitung auswählen lassen.",
      eingabe: "Abweichungen und Risiken", ergebnis: "Freigegebene BC-Strategien"
    },
    {
      id: "plaene", nr: 8, titel: "Geschäftsfortführungs- und Wiederanlaufpläne", quelle: "BSI-Standard 200-4, Kap. 11 und 12",
      status: "verfuegbar", modul: "bcmPlaene",
      kurz: "Notfallmaßnahmen in Geschäftsfortführungspläne und Wiederanlaufpläne überführen und freigeben.",
      eingabe: "Freigegebene Strategien", ergebnis: "Freigegebene GFPs und WAPs"
    },
    {
      id: "ueben", nr: 9, titel: "Üben und Testen", quelle: "BSI-Standard 200-4, Kap. 13",
      status: "verfuegbar", modul: "bcmUeben",
      kurz: "Übungsarten auswählen, Jahresübungsplanung erstellen, Übungen durchführen und auswerten.",
      eingabe: "Pläne und BAO", ergebnis: "Jahresübungsplan, Übungsberichte"
    },
    {
      id: "verbesserung", nr: 10, titel: "Leistungsüberprüfung und Verbesserung", quelle: "BSI-Standard 200-4, Kap. 14 und 15",
      status: "verfuegbar", modul: "bcmVerbesserung",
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
        text: "Erfahrung mit einem ISMS nach IT-Grundschutz, aber wenig Personal für das BCM. Gesetzliche oder regulatorische Vorgaben zum BCM bestehen nicht. Die Leitung möchte die zeitkritischsten Prozesse wirksam absichern und das BCMS über mehrere Zyklen ausbauen.",
        loesung: "aufbau", begruendung: "Das Aufbau-BCMS sichert zunächst einen eingeschränkten Umfang mit möglichst vielen zeitkritischen Prozessen vollständig ab und skaliert mit jedem Zyklus – passend bei Erfahrung mit Managementsystemen und knappen Ressourcen." },
      { id: "I3", titel: "Bank mit BCMS nach ISO 22301",
        text: "Ein BCMS ist bereits etabliert, die Aufsicht erwartet die Absicherung aller Geschäftsprozesse, erfahrenes Personal ist vorhanden.",
        loesung: "standard", begruendung: "Etabliertes BCMS, regulatorische Anforderungen an alle Prozesse und gute Ressourcen sprechen für den direkten Einstieg mit dem Standard-BCMS." },
      { id: "I4", titel: "Klinikum mit gesetzlichen Vorgaben",
        text: "Gesetzliche Vorgaben verlangen, dass alle Behandlungs- und Versorgungsprozesse zeitnah untersucht und abgesichert werden. Ein Krisenstab existiert, Personal und Budget für das BCM sind ausreichend vorhanden.",
        loesung: "standard", begruendung: "Die gesetzlichen Vorgaben betreffen alle Prozesse – ein eingeschränkter Umfang reicht nicht. Zusammen mit der guten Ressourcenausstattung spricht das für den direkten Einstieg mit dem Standard-BCMS (Tabelle 3)." },
      { id: "I5", titel: "Start-up mit Onlineshop",
        text: "Zwölf Beschäftigte, keine Vorerfahrung, keine regulatorischen Vorgaben. Der Shop soll nach einem Ausfall schnell wieder laufen; mehr Aufwand ist derzeit nicht drin.",
        loesung: "reaktiv", begruendung: "Einstieg ohne Voraussetzungen; der Rest des BCM wird bewusst zurückgestellt und im nächsten Zyklus nachgeholt." }
    ],

    vorlage: [
      { id: "E1", titel: "Ziel",
        text: "„Die Lieferfähigkeit gegenüber unseren Kunden bleibt auch nach einem Ausfall von IT oder Fertigungsanlagen im Notbetrieb erhalten; vertragliche Liefertermine werden eingehalten.“",
        loesung: "ok", begruendung: "Das Ziel leitet sich aus dem Geschäftszweck und der vertraglichen Anforderung ab und ist überprüfbar." },
      { id: "E2", titel: "Abzusichernder Zeitraum",
        text: "„Das BCMS sichert einen Ausfall von drei Tagen ab.“ Begründung im Entwurf: Die meisten Störungen sind nach drei Tagen behoben.",
        loesung: "korrektur", begruendung: "Zu kurz: Weniger zeitkritische, aber relevante Prozesse würden gar nicht erkannt. Üblich sind 14 bis 30 Tage; die Geschäftsführung legt 30 Tage fest. Großschäden mit monatelanger Wiederbeschaffung, etwa der Verlust von CNC-Bearbeitungszentren, deckt Brandtwerk über Lohnfertigung und das Krisenmanagement ab." },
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
      "Stufe: Standard-BCMS, Aufbau als Projekt, Zyklus am Geschäftsjahr ausgerichtet – Begründung: gute Ressourcenausstattung (Projektbudget, eigene Stelle) und der Kundenwunsch nach einem vollständigen Nachweis; nach Tabelle 3 wäre wegen der ISMS-Erfahrung auch das Aufbau-BCMS mit den lieferrelevanten Prozessen vertretbar gewesen",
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
  },

  /* Station 3 – Aufbau und Befähigung der BAO (Kap. 5) */
  bao: {
    stab: [
      { id: "R1", titel: "Stabsleitung: technischer Geschäftsführer",
        text: "Koordiniert alle Stabsmitglieder und trifft die Entscheidungen; erhält im Notfall Befugnisse über die AAO hinaus. Zwei Stellvertretungen sind benannt.",
        loesung: "kernteam", begruendung: "Die Stabsleitung gehört zum Kernteam, das lageunabhängig alarmiert wird." },
      { id: "R2", titel: "Leitung IT",
        text: "Vertritt IT-Systeme und Dienstleister im Stab.",
        loesung: "kernteam", begruendung: "IT ist eine der vom Standard empfohlenen Rollen des Kernteams." },
      { id: "R3", titel: "Produktionssteuerung (Fertigungsleiter)",
        text: "Kennt Kapazitäten, Aufträge und Liefertermine der Fertigung.",
        loesung: "kernteam", begruendung: "Die Kernteam-Rollen werden an den Schwerpunkt der Institution angepasst; ein Produktionsunternehmen bindet die Produktionssteuerung ein." },
      { id: "R4", titel: "Kommunikation (Leiterin Marketing)",
        text: "Sammelt Informationen und verantwortet die interne und externe Kommunikation.",
        loesung: "kernteam", begruendung: "Kommunikation ist Teil des Kernteams." },
      { id: "R5", titel: "Informationssicherheitsbeauftragter",
        text: "Wird bei Cyberangriffen hinzugezogen.",
        loesung: "erweiterung", begruendung: "Typisches Beispiel für die situative Erweiterung: nur lageabhängig im Stab." },
      { id: "R6", titel: "Externe Fachanwältin",
        text: "Berät zu Vertragsstrafen und Meldepflichten; Vertraulichkeit und Befugnisse sind vertraglich geregelt.",
        loesung: "erweiterung", begruendung: "Externe können zur situativen Erweiterung gehören; Vertraulichkeit und Befugnisse sind explizit zu regeln." },
      { id: "R7", titel: "Protokollierung",
        text: "Führt die Nachweise über Entscheidungen und Ereignisse zusammen.",
        loesung: "assistenz", begruendung: "Die Stabsassistenz besteht mindestens aus Protokollierung und einer weiteren Person; sie entlastet den Stab von Organisatorischem." },
      { id: "R8", titel: "BC-Beauftragte",
        text: "Bringt das Wissen über zeitkritische Prozesse, Ressourcen und die BC-Dokumentation ein.",
        loesung: "assistenz", begruendung: "Die BCB ist Rolle der Vorsorgeorganisation; empfohlen ist, sie in die BAO einzubinden – etwa in der Stabsassistenz." },
      { id: "R9", titel: "Team „Wiederanlauf ERP“",
        text: "Zwei Administratoren und der Dienstleister stellen das ERP-System im Auftrag des Stabs wieder her.",
        loesung: "team", begruendung: "Bewältigungsteams setzen operativ um, was der Stab beauftragt, und melden den Fortschritt zurück." },
      { id: "R10", titel: "Team „Notbetrieb Fertigung“",
        text: "Die Schichtleitungen organisieren Fertigung und Versand im Notbetrieb.",
        loesung: "team", begruendung: "Operative Ebene: Bewältigungsteam in einem zeitkritischen Bereich." }
    ],

    meldungen: [
      { id: "M1", titel: "IT-Helpdesk: E-Mail-Versand verzögert",
        text: "Ursache ist bekannt, der Dienstleister behebt sie in etwa zwei Stunden. Kein zeitkritischer Prozess ist unterbrochen.",
        loesung: "info", begruendung: "Störung: Die AAO behebt sie. Die zentrale Entscheidungsinstanz wird informiert und verfolgt den Verlauf, falls die Störung eskaliert." },
      { id: "M2", titel: "IT-Leitung: ERP-Datenbank beschädigt",
        text: "Die Wiederherstellung dauert mindestens einen Tag. Auftragsabwicklung und Versand stehen.",
        loesung: "alarm", begruendung: "Unterbrechung zeitkritischer Prozesse, im Normalbetrieb nicht rechtzeitig behebbar – die zentrale Entscheidungsinstanz alarmiert die BAO unverzüglich." },
      { id: "M3", titel: "Schichtleiter: Hydraulikleitung geplatzt, Kollege verletzt",
        text: "An einem Prüfstand tritt Öl unter Druck aus; ein Mitarbeiter liegt verletzt am Boden.",
        loesung: "sofort", begruendung: "Leib und Leben gehen vor Sachwerten: Erste Hilfe, Notruf, Bereich sichern. Danach Meldung und Einstufung." },
      { id: "M4", titel: "Personalabteilung: Grippewelle",
        text: "40 % der Fertigungsmitarbeitenden fallen aus; Liefertermine der kommenden Woche sind gefährdet.",
        loesung: "alarm", begruendung: "Ein Notfall kann auch ohne Störung oder Sicherheitsvorfall entstehen. Für massiven Personalausfall braucht es eigene Meldekriterien – hier ist ein Ausfall absehbar, die BAO wird alarmiert." },
      { id: "M5", titel: "Haustechnik: Sicherung im Besprechungsraum ausgelöst",
        text: "Der Elektriker tauscht sie in 20 Minuten.",
        loesung: "info", begruendung: "Störung im Normalbetrieb." },
      { id: "M6", titel: "Pforte: herrenloser Koffer im Eingangsbereich",
        text: "Niemand weiß, wem er gehört.",
        loesung: "sofort", begruendung: "Gefahr durch einen Sicherheitsvorfall: Sofortmaßnahmen nach Checkliste (Bereich räumen, Polizei verständigen), dann Meldung." }
    ],

    reaktionszeit: [
      { phase: "Erkennen und Melden des Ereignisses", stunden: 1 },
      { phase: "Einstufung durch die zentrale Entscheidungsinstanz und Alarmierung", stunden: 0.5 },
      { phase: "Anfahrt der Stabsmitglieder, Konstituierung des Stabs", stunden: 1.5 },
      { phase: "Lagebesprechung, Entscheidung und Ausrufen des Notfalls", stunden: 1 },
      { phase: "Puffer für Unsicherheiten bei der Detektion", stunden: 2 }
    ],

    schema: [
      "Wer ein Ereignis mit Notfallpotenzial bemerkt, meldet es über die Notfallkarte an die Meldestelle (Pforte, rund um die Uhr besetzt) – bei Gefahr für Leib und Leben zuerst Sofortmaßnahmen.",
      "Störungen aus IT-Helpdesk, Haustechnik und Sicherheitsvorfallmanagement mit Notfallpotenzial werden zusätzlich gemeldet.",
      "Zentrale Entscheidungsinstanz: diensthabende Stabsleitung, vertreten durch die BC-Beauftragte – geschult, erfahren und befugt; Einstufung nach Checkliste, dokumentiert.",
      "Notfall oder Krise: Alarmierung des Kernteams über eine Alarmierungs-App mit Rückfallebene Telefonkette; Kanäle funktionieren unabhängig von der IT des Unternehmens.",
      "Der Stab prüft die Einstufung bei der Konstituierung, ruft den Notfall aus oder deeskaliert; Ende des Notfalls wird über dieselben Kanäle kommuniziert.",
      "Nach dem Ereignis: Nacharbeiten bis zum Normalbetrieb und Analyse der Bewältigung."
    ]
  },

  /* Station 4 – Business-Impact-Analyse (Kap. 6, 7) */
  bia: {
    horizonte: [
      { k: "4", stunden: 4, label: "4 Std." }, { k: "24", stunden: 24, label: "24 Std." }, { k: "72", stunden: 72, label: "3 Tage" },
      { k: "168", stunden: 168, label: "7 Tage" }, { k: "336", stunden: 336, label: "14 Tage" }, { k: "720", stunden: 720, label: "30 Tage" }
    ],
    kategorien: ["gering", "mittel", "hoch", "sehr hoch"],
    untragbar: 3,
    szenarien: [
      "Beeinträchtigung der persönlichen Unversehrtheit",
      "Beeinträchtigung der Aufgabenerfüllung",
      "Verstoß gegen Gesetze, Vorschriften und Verträge",
      "Negative Innen- und Außenwirkung",
      "Finanzielle Auswirkungen"
    ],

    /* Höchstes Schadenspotenzial über alle Szenarien je Zeithorizont (1 gering … 4 sehr hoch) */
    prozesse: [
      { id: "GP4", titel: "Fertigung und Versand", profil: [1, 3, 4, 4, 4, 4],
        text: "Der Hauptkunde ruft täglich ab; ab einem Tag Lieferverzug greifen Vertragsstrafen, nach drei Tagen stehen seine Montagebänder.",
        loesung: "24", begruendung: "Bereits bis 24 Stunden wird das Untragbarkeitsniveau (hoch) erreicht – MTPD 24 Stunden." },
      { id: "GP1", titel: "Auftragsabwicklung", profil: [1, 2, 3, 4, 4, 4],
        text: "Neue Aufträge und Rechnungen können einige Tage warten; danach gehen Aufträge verloren und Zahlungseingänge bleiben aus.",
        loesung: "72", begruendung: "Isoliert betrachtet wird „hoch“ nach drei Tagen erreicht – MTPD 3 Tage. Die Abhängigkeit zur Fertigung kommt in Übung 2 hinzu." },
      { id: "GP2", titel: "Personalabrechnung", profil: [1, 1, 2, 3, 4, 4],
        text: "Im ungünstigsten Fall fällt der Ausfall auf den Zahltag; spätestens nach einer Woche ohne Gehalt drohen arbeitsrechtliche Folgen und ein erheblicher Vertrauensverlust.",
        loesung: "168", begruendung: "Bewertet wird der ungünstigste Zeitpunkt. „Hoch“ ab 7 Tagen – MTPD 7 Tage." },
      { id: "GP3", titel: "Konstruktion und Kalkulation", profil: [1, 1, 1, 2, 2, 2],
        text: "Neue Sonderkonstruktionen verzögern sich; laufende Serienaufträge sind nicht betroffen.",
        loesung: "nein", begruendung: "Innerhalb des abzusichernden Zeitraums von 30 Tagen wird das Untragbarkeitsniveau nicht erreicht – nicht zeitkritisch, keine weitere Betrachtung im BCM." }
    ],

    /* Geforderte Wiederanlaufzeiten: RTO = MTPD − BAO-Reaktionszeit (6 Std. inkl. Puffer, Station 3) */
    rto: [
      { id: "T1", titel: "GP4 Fertigung und Versand", mtpd: 24,
        text: "MTPD 24 Stunden.", loesung: "18", begruendung: "24 − 6 = 18 Stunden. Die RTO muss zwingend kürzer sein als die MTPD." },
      { id: "T2", titel: "GP2 Personalabrechnung", mtpd: 168,
        text: "MTPD 7 Tage (168 Stunden).", loesung: "162", begruendung: "168 − 6 = 162 Stunden." },
      { id: "T3", titel: "GP1 Auftragsabwicklung – isoliert betrachtet", mtpd: 72,
        text: "MTPD 3 Tage (72 Stunden), ohne Prozessabhängigkeiten.", loesung: "66", begruendung: "72 − 6 = 66 Stunden." },
      { id: "T4", titel: "GP1 Auftragsabwicklung – mit Prozessabhängigkeit", mtpd: 72, abhaengig: "GP4",
        text: "Ohne Lieferscheine und Versandpapiere aus der Auftragsabwicklung kann GP4 nicht ausliefern – eine für den Notbetrieb unverzichtbare Abhängigkeit.",
        loesung: "18", begruendung: "Die RTO des benötigten Prozesses wird so abgestimmt, dass die RTO des abhängigen Prozesses (GP4: 18 Stunden) eingehalten wird. GP1 übernimmt 18 Stunden; sein Notbetrieb beschränkt sich auf die Versandpapiere." }
    ],

    /* Ressourcen im Notbetrieb; RTO nach dem Minimalprinzip */
    ressourcen: [
      { id: "Q1", titel: "ERP-System", kategorie: "IT", prozesse: ["GP1", "GP4"], rpo: "4 Stunden",
        loesung: "18", begruendung: "Von GP1 (18 Std. nach Abstimmung) und GP4 (18 Std.) benötigt – die kleinste RTO gilt." },
      { id: "Q2", titel: "CNC-Bearbeitungszentren", kategorie: "Maschinen, Geräte, Anlagen", prozesse: ["GP4"],
        loesung: "18", begruendung: "Für den Notbetrieb von GP4 erforderlich." },
      { id: "Q3", titel: "Schichtpersonal mit CNC-Qualifikation", kategorie: "Personal", prozesse: ["GP4"],
        loesung: "18", begruendung: "Personal ist eine eigene Ressourcenkategorie mit RTO." },
      { id: "Q4", titel: "Externer Lohnabrechnungsdienstleister", kategorie: "Dienstleistungen", prozesse: ["GP2"],
        loesung: "162", begruendung: "Nur von GP2 benötigt." },
      { id: "Q5", titel: "Lohnbuchhaltungssoftware", kategorie: "IT", prozesse: ["GP2"], rpo: "24 Stunden",
        loesung: "162", begruendung: "Nur von GP2 benötigt." },
      { id: "Q6", titel: "CAD-Arbeitsplätze", kategorie: "IT", prozesse: ["GP3"],
        loesung: "keine", begruendung: "GP3 ist nicht zeitkritisch; seine Ressourcen werden im BCM nicht weiter betrachtet." },
      { id: "Q7", titel: "Spedition für den Kundenversand", kategorie: "Dienstleistungen", prozesse: ["GP4"],
        loesung: "18", begruendung: "Ohne Spedition keine Auslieferung – zeitkritischer Dienstleister von GP4." }
    ],

    notbetrieb: {
      GP4: "Aufträge des Hauptkunden zuerst; mindestens 60 % der normalen Ausbringung",
      GP1: "Versandpapiere und Auftragsbestätigungen für laufende Aufträge; Angebote zurückgestellt",
      GP2: "Abschlagszahlung in Höhe des Vormonatsnettos; Korrektur im Folgemonat"
    },

    spof: [
      { art: "Wissen (SPoK)", text: "Nur ein Mitarbeiter kann das 5-Achs-Bearbeitungszentrum programmieren." },
      { art: "Technik (SPoF)", text: "Das ERP-System läuft auf einem einzigen Virtualisierungshost und wird von GP1 und GP4 benötigt (Kumulation)." },
      { art: "Kontakt (SPoC)", text: "Lieferabrufe des Hauptkunden gehen nur an das persönliche Postfach eines Disponenten." },
      { art: "Dienstleistung", text: "Eine einzige Spedition übernimmt alle Kundenlieferungen." }
    ]
  },

  /* Station 5 – Soll-Ist-Vergleich (Kap. 8); Soll aus der BIA, Ist (RTA/RPA) von den Ressourcenzuständigen */
  sollist: [
    { id: "V1", res: "Q1", art: "rto", titel: "ERP-System – Wiederanlauf", zustaendig: "IT-Leitung", soll: 18, ist: 36,
      nachweis: "Wiederherstellungstest aus der Datensicherung auf neuer Hardware im letzten Jahr",
      loesung: "rto", begruendung: "RTA 36 Std. > RTO 18 Std.: Der Wiederanlauf dauert doppelt so lange wie gefordert." },
    { id: "V2", res: "Q1", art: "rpo", titel: "ERP-System – Daten", zustaendig: "IT-Leitung", soll: 4, ist: 24,
      nachweis: "Betriebshandbuch: Datensicherung einmal täglich um 22 Uhr",
      loesung: "rpo", begruendung: "Bei täglicher Sicherung gehen bis zu 24 Std. Daten verloren; zulässig sind 4 Std." },
    { id: "V3", res: "Q2", art: "rto", titel: "CNC-Bearbeitungszentren", zustaendig: "Werksleitung", soll: 18, ist: 120,
      nachweis: "Wartungsvertrag: Ersatzspindel ab Werk mit fünf Tagen Lieferzeit",
      loesung: "rto", begruendung: "RTA 120 Std. > RTO 18 Std." },
    { id: "V4", res: "Q3", art: "rto", titel: "Schichtpersonal mit CNC-Qualifikation", zustaendig: "Leitung Personal", soll: 18, ist: 8,
      nachweis: "Springerpool und Mehrfachqualifikation; bei der letzten Grippewelle innerhalb eines Arbeitstags umgesetzt",
      loesung: "ok", begruendung: "RTA 8 Std. ≤ RTO 18 Std." },
    { id: "V5", res: "Q4", art: "rto", titel: "Externer Lohnabrechnungsdienstleister", zustaendig: "Leitung Einkauf", soll: 162, ist: null,
      nachweis: "Vertrag ohne Aussage zur Wiederanlaufzeit; kein BCM-Nachweis des Dienstleisters",
      loesung: "unbekannt", begruendung: "Ohne belastbare RTA ist die Ressource nicht nachweislich abgesichert – im Soll-Ist-Vergleich eine Lücke, die mit dem Dienstleister zu klären ist." },
    { id: "V6", res: "Q5", art: "rto", titel: "Lohnbuchhaltungssoftware", zustaendig: "IT-Leitung", soll: 162, ist: 24,
      nachweis: "Funktionstest: Neuinstallation mit Rücksicherung",
      loesung: "ok", begruendung: "RTA 24 Std. ≤ RTO 162 Std." },
    { id: "V7", res: "Q7", art: "rto", titel: "Spedition für den Kundenversand", zustaendig: "Leitung Einkauf", soll: 18, ist: 12,
      nachweis: "Rahmenvertrag mit einer Ersatzspedition, Abholung binnen 12 Std. nach Abruf",
      loesung: "ok", begruendung: "RTA 12 Std. ≤ RTO 18 Std. – der Ersatzvertrag schließt die Lücke aus der SPoF-Betrachtung." }
  ],

  /* Station 6 – BCM-Risikoanalyse (Kap. 9) */
  risiko: {
    gefaehrdungen: [
      { id: "G 0.1", loesung: "ja", begruendung: "Feuer beeinträchtigt die Verfügbarkeit von Gebäude, Maschinen und IT." },
      { id: "G 0.8", loesung: "ja", begruendung: "Stromausfall legt Fertigung und IT lahm – Verfügbarkeit." },
      { id: "G 0.11", loesung: "ja", begruendung: "Ausfall von Spedition oder Lohndienstleister unterbricht zeitkritische Prozesse." },
      { id: "G 0.14", loesung: "nein", begruendung: "Spionage betrifft nur die Vertraulichkeit; das behandelt das ISMS." },
      { id: "G 0.19", loesung: "nein", begruendung: "Offenlegung betrifft nur die Vertraulichkeit." },
      { id: "G 0.33", loesung: "ja", begruendung: "Personalausfall ist für das BCM direkt relevant." },
      { id: "G 0.39", loesung: "ja", begruendung: "Schadprogramme wie Ransomware führen zum Verlust der Verfügbarkeit." },
      { id: "G 0.22", loesung: "nein", begruendung: "Manipulation betrifft die Integrität. Mit etabliertem ISMS behandelt das BCM sie nicht direkt." }
    ],
    risiken: [
      { id: "BR1", titel: "Ausfall des einzigen Virtualisierungshosts", objekt: "ERP-System",
        text: "SPoF mit Kumulation (GP1, GP4); RTA 36 Std. > RTO 18 Std.; Eintrittshäufigkeit mittel, Schadenspotenzial hoch.",
        loesung: "reduktion", begruendung: "Hohes Risiko mit fehlender BC-Lösung: Reduktion durch eine BC-Strategie, etwa einen zweiten Host mit Replikation." },
      { id: "BR2", titel: "Brand in der Fertigungshalle", objekt: "CNC-Bearbeitungszentren",
        text: "Brandmeldeanlage vorhanden, Häufigkeit selten, Schaden sehr hoch, RTA weit über RTO. Die Geschäftsführung schlägt vor, nur die Feuerversicherung zu erhöhen.",
        loesung: "reduktion", begruendung: "Transfer ist im BCM nur bedingt geeignet: Die Versicherung zahlt, liefert aber keine Zylinder. Nötig sind reduzierende Strategien, etwa Lohnfertigung bei einem Partnerbetrieb." },
      { id: "BR3", titel: "Ausfall der Hauptspedition", objekt: "Spedition",
        text: "Die Ersatzspedition übernimmt binnen 12 Std. (RTA ≤ RTO); Restrisiko gering und innerhalb der Akzeptanzkriterien.",
        loesung: "akzeptanz", begruendung: "Eine BC-Lösung liegt vor; das geringe Restrisiko wird toleriert und im Bericht an die Leitung ausgewiesen." },
      { id: "BR4", titel: "Cyberangriff beim Lohndienstleister", objekt: "Lohnabrechnungsdienstleister",
        text: "RTA unbekannt; im Ernstfall bliebe die Gehaltszahlung aus.",
        loesung: "reduktion", begruendung: "Vertragliche Zusicherungen und eine Notfalllösung (Abschlagszahlung aus eigener Buchhaltung) verringern Wahrscheinlichkeit und Auswirkung." },
      { id: "BR5", titel: "Serverraum in den Keller verlegen", objekt: "IT-Systeme",
        text: "Für den Umbau der Verwaltung ist geplant, den Serverraum in den Keller zu verlegen. Das Gelände liegt in einem Hochwasserrisikogebiet.",
        loesung: "vermeidung", begruendung: "Die risikobehaftete Maßnahme wird nicht umgesetzt – der Serverraum bleibt im Erdgeschoss oder zieht ins Obergeschoss." },
      { id: "BR6", titel: "Ausfall des einzigen 5-Achs-Programmierers", objekt: "Schichtpersonal",
        text: "SPoK: Für Sonderteile kann nur ein Mitarbeiter das 5-Achs-Zentrum programmieren; Häufigkeit mittel, Schaden hoch.",
        loesung: "reduktion", begruendung: "Wissen verteilen: einen zweiten Mitarbeiter qualifizieren, Programme dokumentieren." }
    ]
  },

  /* Station 7 – BC-Strategien (Kap. 10). Bewertung: geeignet nur, wenn RTA ≤ RTO, RPA ≤ RPO, Notbetriebsniveau erreicht und kein gemeinsames Restrisiko */
  strategien: {
    kandidaten: [
      { id: "K1", luecken: ["V1", "V2"], risiko: "BR1", titel: "Zweiter Virtualisierungshost im Fertigungsgebäude",
        text: "Eigener Brandabschnitt, Replikation des ERP-Systems alle 15 Minuten, Umschaltung manuell.",
        rto: 18, rta: 2, rpo: 4, rpa: 0.25, loesung: "geeignet",
        begruendung: "RTA 2 Std. ≤ 18 Std., Datenverlust 15 Minuten ≤ 4 Std.; räumlich getrennt – schließt beide Lücken beim ERP-System." },
      { id: "K2", luecken: ["V1"], risiko: "BR1", titel: "Zweiter Host im selben Rack des Serverraums",
        text: "Günstiger als K1, gleiche Replikation und RTA – aber derselbe Raum, dieselbe Stromversorgung.",
        rto: 18, rta: 2, rpo: 4, rpa: 0.25, gemeinsam: true, loesung: "restrisiko",
        begruendung: "Brand, Wasser oder Stromausfall im Serverraum treffen Original und Ersatz zugleich – ein gemeinsames Restrisiko, das die Strategie entwertet." },
      { id: "K3", luecken: ["V2"], risiko: "BR1", titel: "Zusätzliche Datensicherung zur Mittagszeit",
        text: "Zwei Sicherungen am Tag statt einer.",
        rpo: 4, rpa: 12, loesung: "verfehlt",
        begruendung: "Der mögliche Datenverlust sinkt nur auf 12 Std. – die RPO von 4 Std. wird nicht erreicht." },
      { id: "K4", luecken: ["V3"], titel: "Ersatzspindel auf Lager",
        text: "Eine Ersatzspindel wird vorgehalten; Einbau und Kalibrierung durch den Servicetechniker in 12 Std.",
        rto: 18, rta: 12, loesung: "geeignet",
        begruendung: "RTA 12 Std. ≤ RTO 18 Std. für den häufigsten Maschinenausfall." },
      { id: "K5", luecken: ["V3"], risiko: "BR2", titel: "Lohnfertigung bei einem Partnerbetrieb",
        text: "Rahmenvertrag: Anlauf binnen 16 Std., Kapazität 30 % der normalen Ausbringung. Notbetriebsniveau GP4: 60 %.",
        rto: 18, rta: 16, kapazitaet: 30, niveau: 60, loesung: "niveau",
        begruendung: "Die RTO wird erreicht, das Notbetriebsniveau nicht – die Strategie muss ergänzt werden." },
      { id: "K6", luecken: ["V3"], risiko: "BR2", titel: "Lohnfertigung bei zwei Partnerbetrieben in anderen Regionen",
        text: "Rahmenverträge mit zwei Betrieben außerhalb des Hochwassergebiets: Anlauf binnen 16 Std., zusammen 65 % der Ausbringung.",
        rto: 18, rta: 16, kapazitaet: 65, niveau: 60, loesung: "geeignet",
        begruendung: "RTO und Notbetriebsniveau werden erreicht; die Standorte sind nicht denselben regionalen Bedrohungen ausgesetzt." },
      { id: "K7", luecken: ["V5"], risiko: "BR4", titel: "BC-Fähigkeit des Lohndienstleisters vertraglich zusichern, Notfallabschlag vorbereiten",
        text: "Der Dienstleister sichert eine RTA von 72 Std. zu und weist sein BCM jährlich nach; zusätzlich kann die eigene Buchhaltung Abschläge anweisen.",
        rto: 162, rta: 72, loesung: "geeignet",
        begruendung: "RTA 72 Std. ≤ RTO 162 Std.; die vertragliche Bindung verursacht Kosten und Überwachungsaufwand, schließt aber die Lücke." }
    ],
    bausteine: [
      { id: "B1", titel: "Brandmeldeanlage der Fertigungshalle auf den Lagerbereich erweitern", loesung: "vorsorge",
        begruendung: "Senkt die Eintrittshäufigkeit eines Ausfalls – Vorsorgemaßnahme." },
      { id: "B2", titel: "Netzersatzanlage für Serverraum und Prüfstände", loesung: "vorsorge",
        begruendung: "Der Standard nennt die Netzersatzanlage als Beispiel für Vorsorgemaßnahmen zusätzlich zum Brandschutz." },
      { id: "B3", titel: "Rahmenverträge mit zwei Partnerbetrieben für Lohnfertigung", loesung: "loesung",
        begruendung: "Ermöglicht einen Notbetrieb trotz Ressourcenausfall – BC-Lösung." },
      { id: "B4", titel: "Zweiter Virtualisierungshost mit Replikation", loesung: "loesung",
        begruendung: "Ersatzressource für den Notbetrieb – BC-Lösung." },
      { id: "B5", titel: "Ablauf: Fertigungsaufträge und Zeichnungen an den Partnerbetrieb übergeben, Prüfprotokolle zurückholen", loesung: "notfall",
        begruendung: "Beschreibt, wie im Notfall mit der BC-Lösung gearbeitet wird – Notfallmaßnahme, dokumentiert im Geschäftsfortführungsplan." },
      { id: "B6", titel: "Ablauf: ERP-System auf den zweiten Host umschalten und Datenstand prüfen", loesung: "notfall",
        begruendung: "Notfallmaßnahme für den Wiederanlauf der Ressource, dokumentiert im Wiederanlaufplan." }
    ],
    auswahl: [
      "Ressource ERP-System: K1 zweiter Host im Fertigungsgebäude mit Replikation",
      "Ressource CNC-Bearbeitungszentren: K4 Ersatzspindel für Einzelausfälle und K6 Lohnfertigung bei zwei Partnerbetrieben für Großschäden",
      "Ressource Lohndienstleister: K7 vertragliche BC-Fähigkeit mit Nachweis und Notfallabschlag",
      "Ressource Schichtpersonal: zweiten 5-Achs-Programmierer qualifizieren (aus BR6)",
      "Vorsorge: Erweiterung der Brandmeldeanlage, Netzersatzanlage",
      "Restrisiko Totalverlust des Standorts: von der Geschäftsführung getragen, Bewältigung als Krise"
    ]
  },

  /* Station 8 – Geschäftsfortführungs- und Wiederanlaufpläne (Kap. 11, 12) */
  plaene: {
    zuordnung: [
      { id: "P1", titel: "Versandpapiere aus der Notfallvorlage erstellen und Lieferungen an den Hauptkunden priorisieren", loesung: "gfp",
        begruendung: "Fortführung des Geschäftsprozesses GP4 im Notbetrieb – Geschäftsfortführungsplan." },
      { id: "P2", titel: "ERP-System auf den zweiten Host umschalten, Datenstand und Schnittstellen prüfen", loesung: "wap",
        begruendung: "Wiederanlauf einer Ressource auf Notbetriebsniveau – Wiederanlaufplan." },
      { id: "P3", titel: "Nach Totalschaden ein neues Bearbeitungszentrum der aktuellen Generation beschaffen und einrichten", loesung: "wiederherstellung",
        begruendung: "Rückkehr zum Normalbetrieb, auch in verbessertem Zustand – Wiederherstellung; im Standard nicht zwingend vorab zu planen." },
      { id: "P4", titel: "Abschlagszahlung in Höhe des Vormonats aus der eigenen Buchhaltung anweisen", loesung: "gfp",
        begruendung: "Notfallmaßnahme der Personalabteilung für GP2." },
      { id: "P5", titel: "Ersatzspindel einbauen und Maschine kalibrieren", loesung: "wap",
        begruendung: "Wiederanlauf der Ressource CNC-Bearbeitungszentrum." },
      { id: "P6", titel: "ERP-System zurück auf den reparierten Host migrieren und Notbetriebsdaten nacherfassen", loesung: "wiederherstellung",
        begruendung: "Erreicht wieder das Normalbetriebsniveau – Wiederherstellung." },
      { id: "P7", titel: "Fertigungsaufträge mit Zeichnungen an die Partnerbetriebe übergeben", loesung: "gfp",
        begruendung: "Arbeitsweise der Organisationseinheit mit der BC-Lösung – Geschäftsfortführungsplan Fertigung." }
    ],
    inhalte: [
      { id: "I1", titel: "Geltungsbereich und Zielstellung des Plans", loesung: "ja", begruendung: "Pflichtaspekt der GFP-Vorlage." },
      { id: "I2", titel: "Zeitkritische Geschäftsprozesse der Organisationseinheit mit MTPD und RTO", loesung: "ja", begruendung: "Gibt dem Stab Überblick und Reihenfolge." },
      { id: "I3", titel: "Abhängigkeiten zwischen zeitkritischen Geschäftsprozessen", loesung: "ja", begruendung: "Zeigt, welche Prozesse ein vor-, nachgelagerter oder paralleler Ausfall trifft." },
      { id: "I4", titel: "Zeitkritische Ressourcen mit RTO, RTA, RPO und RPA", loesung: "ja", begruendung: "Pflichtinhalt, gegliedert nach möglichem Ressourcenausfall." },
      { id: "I5", titel: "Notfallmaßnahmen je möglichem Ressourcenausfall", loesung: "ja", begruendung: "Kern des Plans: wie der Prozess innerhalb der RTO auf Notbetriebsniveau fortgeführt wird." },
      { id: "I6", titel: "Interne und externe Kontakte mit im Notfall erreichbaren Telefonnummern", loesung: "ja", begruendung: "Macht unabhängig von möglicherweise ausgefallenen digitalen Telefonbüchern." },
      { id: "I7", titel: "Vollständige Kopie aller Arbeitsanweisungen des Normalbetriebs", loesung: "nein",
        begruendung: "Vorhandene Dokumente werden referenziert – mit Abschnitt und Ablageort, der auch im Notfall zugänglich ist." },
      { id: "I8", titel: "Technische Schritte zur Umschaltung des ERP-Systems", loesung: "nein",
        begruendung: "Gehört in den Wiederanlaufplan der Ressource; der GFP beschreibt die Arbeit mit der bereitgestellten Ressource." }
    ],
    landkarte: [
      { art: "GFP", name: "Fertigung und Versand", bezug: "GP4 und die Versandpapiere aus GP1", freigabe: "Werksleitung" },
      { art: "GFP", name: "Auftragsabwicklung", bezug: "GP1", freigabe: "Leitung Vertrieb" },
      { art: "GFP", name: "Personalabrechnung", bezug: "GP2", freigabe: "Leitung Personal" },
      { art: "WAP", name: "ERP-System", bezug: "Q1, Strategie K1", freigabe: "IT-Leitung" },
      { art: "WAP", name: "CNC-Bearbeitungszentren", bezug: "Q2, Strategien K4 und K6", freigabe: "Werksleitung" },
      { art: "WAP", name: "Lohnabrechnung über Dienstleister", bezug: "Q4, Strategie K7", freigabe: "Leitung Einkauf" }
    ]
  },

  /* Station 9 – Üben und Testen (Kap. 13) */
  ueben: {
    ziele: [
      { id: "U1", titel: "Belegen, dass die Umschaltung des ERP-Systems auf den zweiten Host in 2 Stunden gelingt", loesung: "funktionstest",
        begruendung: "Funktionstests prüfen einzelne Ressourcen oder BC-Lösungen und liefern einen belastbaren RTA-Nachweis." },
      { id: "U2", titel: "Prüfen, ob das Kernteam auch nachts erreichbar ist und die BAO-Reaktionszeit von 6 Stunden hält", loesung: "alarmierung",
        begruendung: "Die Alarmierungsübung prüft Alarmierungswege und präzisiert die BAO-Reaktionszeit; am besten unangekündigt." },
      { id: "U3", titel: "Den GFP Fertigung mit den Schichtleitungen anhand eines Szenarios auf Verständlichkeit und Vollständigkeit durchsprechen", loesung: "planbesprechung",
        begruendung: "Planbesprechungen spielen Pläne theoretisch mit den Anwendenden durch und decken Abhängigkeiten und Voraussetzungen auf." },
      { id: "U4", titel: "Lagebesprechung, Entscheidungsfindung und Protokollierung des Stabs ohne Externe üben", loesung: "stabsuebung",
        begruendung: "Die Stabsübung übt die Zusammenarbeit in der BAO im geschützten Raum." },
      { id: "U5", titel: "Zusammenspiel von Stab, Team „Notbetrieb Fertigung“ und IT üben; die Partnerbetriebe spielt die Übungssteuerung", loesung: "stabsrahmen",
        begruendung: "Die Stabsrahmenübung erweitert die Stabsübung um weitere Teams; die Außenwelt wird simuliert." },
      { id: "U6", titel: "Ersatzspindel einbauen und die Zeit bis zur kalibrierten Maschine messen", loesung: "funktionstest",
        begruendung: "Funktionstest einer BC-Lösung mit messbarem Ergebnis (RTA ≤ 18 Std.?)." },
      { id: "U7", titel: "Unangekündigt am Samstagabend die Alarmierungs-App und die Telefonkette auslösen", loesung: "alarmierung",
        begruendung: "Über einen festgelegten Zeitraum sollen alle Alarmierungswege getestet werden." }
    ],
    jahresplan: [
      { quartal: "Q1", art: "Alarmierungsübung", gegenstand: "Kernteam und Stellvertretungen, außerhalb der Geschäftszeit", nachweis: "BAO-Reaktionszeit" },
      { quartal: "Q1", art: "Planbesprechung", gegenstand: "GFP Fertigung und Versand, GFP Auftragsabwicklung", nachweis: "Verständlichkeit, Abhängigkeiten" },
      { quartal: "Q2", art: "Funktionstest", gegenstand: "Umschaltung ERP-System (WAP ERP)", nachweis: "RTA ≤ 18 Std., RPA ≤ 4 Std." },
      { quartal: "Q2", art: "Funktionstest", gegenstand: "Ersatzspindel CNC (WAP CNC)", nachweis: "RTA ≤ 18 Std." },
      { quartal: "Q3", art: "Stabsübung", gegenstand: "Szenario Ransomware, alle Stabsmitglieder und Stellvertretungen", nachweis: "Stabsarbeit, Entscheidungen" },
      { quartal: "Q4", art: "Stabsrahmenübung", gegenstand: "Szenario Brand Fertigungshalle mit Team Notbetrieb Fertigung", nachweis: "Zusammenspiel, Aktivierung Lohnfertigung" }
    ]
  },

  /* Station 10 – Leistungsüberprüfung und Verbesserung (Kap. 14, 15) */
  verbesserung: {
    bericht: [
      { id: "W1", titel: "Stand der beschlossenen BC-Strategien K1, K4, K6 und K7", loesung: "ja", begruendung: "Status von Maßnahmen aus dem vorangegangenen Zyklus und aus Entscheidungen der Leitung." },
      { id: "W2", titel: "Ergebnisse von BIA und BCM-Risikoanalyse", loesung: "ja", begruendung: "Ausdrücklich genannter Punkt in Kap. 14.4." },
      { id: "W3", titel: "Ergebnis der Alarmierungsübung: BAO-Reaktionszeit 7,5 statt 6 Stunden", loesung: "ja", begruendung: "Abweichungen und Erkenntnisse aus der Leistungsüberprüfung." },
      { id: "W4", titel: "Rückmeldung des Hauptkunden zum BCM-Nachweis", loesung: "ja", begruendung: "Rückmeldungen von Interessengruppen zum BCMS." },
      { id: "W5", titel: "Bewertung, ob Leitlinie und Ziele des BCMS noch angemessen sind", loesung: "ja", begruendung: "Pflichtpunkt der Managementbewertung." },
      { id: "W6", titel: "Vollständige Alarmierungskontaktliste mit privaten Telefonnummern", loesung: "nein", begruendung: "Arbeitsunterlage der BAO; die Leitung braucht verdichtete Aussagen zum Status." },
      { id: "W7", titel: "Wortprotokoll jeder Einlage der Stabsübung", loesung: "nein", begruendung: "Der Bericht fasst Erkenntnisse und Handlungsbedarfe zusammen, nicht die Übungsdokumentation." }
    ],
    befunde: [
      { id: "F1", titel: "Alarmierungsübung: BAO-Reaktionszeit 7,5 Stunden statt der festgelegten 6", loesung: "korrektur",
        begruendung: "Abweichung von einer Vorgabe – mit Folgen: Die RTO von GP4 (24 − 6 = 18 Std.) wäre nicht mehr haltbar, wenn die Reaktionszeit nicht sinkt." },
      { id: "F2", titel: "Planbesprechung: Der GFP Fertigung verweist auf eine veraltete Kontaktliste", loesung: "korrektur",
        begruendung: "Mangel an Aktualität – Korrekturbedarf." },
      { id: "F3", titel: "Schichtleitungen schlagen vor, Notfall-Versandpapiere als vorgedruckten Formularsatz bereitzulegen", loesung: "verbesserung",
        begruendung: "Keine Abweichung, sondern eine Chance, den Notbetrieb zu beschleunigen." },
      { id: "F4", titel: "Interne Revision: Die Leitlinie BCMS wurde entgegen der Vorgabe seit zwei Jahren nicht überprüft", loesung: "korrektur",
        begruendung: "Abweichung von der Dokumentenvorgabe; Ursache untersuchen, ähnliche Fälle prüfen." },
      { id: "F5", titel: "Die Alarmierungs-App bietet seit dem letzten Update eine automatische Rückmeldung der Ankunftszeit", loesung: "verbesserung",
        begruendung: "Verbesserungsmöglichkeit für die Konstituierung des Stabs." }
    ],
    massnahmen: [
      { id: "BCM-K-01", bedarf: "BAO-Reaktionszeit 7,5 Std. > 6 Std.", ursache: "Telefonkette startet erst nach Einstufung; zwei Stellvertretungen ohne App", massnahme: "App für alle Stellvertretungen, Alarmierung parallel zur Einstufung; Wiederholungsübung", zustaendig: "BC-Beauftragte", termin: "31.03.", prio: "hoch" },
      { id: "BCM-K-02", bedarf: "Veraltete Kontaktliste im GFP Fertigung", ursache: "Kein Änderungsanstoß aus der Personalabteilung", massnahme: "Kontaktliste referenzieren statt kopieren; Meldung von Personaländerungen an die BCB", zustaendig: "Werksleitung", termin: "28.02.", prio: "mittel" },
      { id: "BCM-K-03", bedarf: "Leitlinie nicht überprüft", ursache: "Prüftermin nicht im Dokumentenkalender", massnahme: "Prüftermine aller BCM-Dokumente in den Dokumentenkalender; Leitlinie überprüfen und freigeben", zustaendig: "BC-Beauftragte", termin: "31.01.", prio: "mittel" },
      { id: "BCM-V-01", bedarf: "Vorgedruckte Notfall-Versandpapiere", ursache: "Vorschlag aus der Planbesprechung", massnahme: "Formularsatz entwerfen, im Versand und im Stabsraum lagern", zustaendig: "Leitung Versand", termin: "30.04.", prio: "niedrig" }
    ]
  }
};

/*
 * BCMS-Stufenmodell (BSI-Standard 200-4, Kap. 2.6): zwei Dimensionen und Geltung je Prozessschritt.
 * Codes: R = Reaktiv-BCMS, A = Aufbau-BCMS, S = Standard-BCMS. Die Zuordnung folgt Abbildung 11 (BCM-Prozess Gesamtübersicht)
 * und Kap. 2.6.2; die Teilschritte sind den Stationen dieser App zugeordnet.
 */
GS.bcm.stufen = {
  namen: { R: "Reaktiv-BCMS", A: "Aufbau-BCMS", S: "Standard-BCMS" },
  dimensionen: [
    { stufe: "R", methodik: "vereinfacht", umfang: "eingeschränkt" },
    { stufe: "A", methodik: "vollständig", umfang: "eingeschränkt" },
    { stufe: "S", methodik: "vollständig", umfang: "alle Geschäftsprozesse im Geltungsbereich" }
  ],
  /* Übergänge zwischen den Stufen (Kap. 2.6.1, Abbildung 9) */
  pfade: [
    { id: "a", von: "R", nach: "S", text: "Vom Reaktiv-BCMS nach einem Zyklus direkt zum Standard-BCMS" },
    { id: "b", von: "R", nach: "A", text: "Vom Reaktiv-BCMS nach einem Zyklus zum Aufbau-BCMS" },
    { id: "c", von: "A", nach: "S", text: "Vom Aufbau-BCMS mit jedem Zyklus den Umfang an Geschäftsprozessen erweitern, bis alle betrachtet werden" }
  ],
  /* Vor- und Nachteile (Kap. 2.6.1, Tabelle 2) */
  vergleich: [
    { stufe: "R", vorteil: "Schnelle Fähigkeit zur Notfallbewältigung", nachteil: "Lücken in der Absicherung von Bereichen, die nicht oder nur teilweise betrachtet werden" },
    { stufe: "A", vorteil: "Schrittweiser und damit ressourcenschonender Aufbau", nachteil: "Bereiche außerhalb des eingeschränkten Umfangs werden nicht betrachtet" },
    { stufe: "S", vorteil: "Vollständige Absicherung und damit gesteigerte Resilienz", nachteil: "Größerer Ressourcenbedarf in einem Zyklus als bei den Einstiegsstufen" }
  ],
  /* Kriterien, bei denen eher Aufbau- oder Standard-BCMS zum Einstieg empfohlen werden (Kap. 2.6.1) */
  kriterien: [
    "Gesetzliche oder regulatorische Anforderungen, die eine zeitnahe Absicherung aller betroffenen Geschäftsprozesse voraussetzen",
    "Vorerfahrung mit Managementsystemen, z. B. ein etabliertes ISMS nach IT-Grundschutz oder ISO 27001",
    "Vorerfahrung in einzelnen Aspekten des BCM oder der Krisenbewältigung, z. B. eine bereits etablierte BAO",
    "Ein BCMS ist bereits etabliert, z. B. nach BSI-Standard 100-4 oder ISO 22301",
    "Gute Ressourcenausstattung, z. B. ausreichend Personal mit Wissen und Erfahrung im BCM"
  ],
  /* Gegenüberstellung der Stufen anhand der Kriterien (Kap. 2.6.1, Tabelle 3); leer = nicht angekreuzt */
  kriterienTabelle: [
    { kriterium: "Es existieren gesetzliche bzw. regulatorische Anforderungen", A: "X (sofern alle regulierten Geschäftsprozesse im GP-Umfang liegen)", S: "X" },
    { kriterium: "Es existiert solide Vorerfahrung mit Managementsystemen", A: "X", S: "" },
    { kriterium: "Es existiert Vorerfahrung in einzelnen Aspekten des BCM oder der Krisenbewältigung", A: "X", S: "" },
    { kriterium: "BCMS ist bereits etabliert", A: "", S: "X" },
    { kriterium: "Ressourcenausstattung ist gut", A: "X", S: "X" }
  ],
  /* Geltung der Prozessschritte je Station (Abbildung 11) */
  schritte: {
    initiierung: [{ teil: "Initiierung des BCMS", gilt: "RAS" }],
    konzeption: [
      { teil: "Definition und Abgrenzung, BC-Aufbauorganisation, Leitlinie", gilt: "RAS" },
      { teil: "Dokumentation (formale Vorgaben an die Dokumente nur im Aufbau- und Standard-BCMS)", gilt: "RAS" },
      { teil: "Analyse der erweiterten Rahmenbedingungen und der Interessengruppen", gilt: "AS" }
    ],
    bao: [
      { teil: "Aufbau der BAO, Detektion, Alarmierung und Eskalation, Sofortmaßnahmen, Fähigkeit zur Stabsarbeit, Notfallkommunikation, Störbetrieb und Deeskalation, Analyse der Bewältigung", gilt: "RAS" },
      { teil: "Geschäftsordnung des Stabs", gilt: "AS" },
      { teil: "Grundsätze der Stabsarbeit (statt Geschäftsordnung)", gilt: "R" }
    ],
    bia: [
      { teil: "BIA-Vorfilter", gilt: "RA" },
      { teil: "Business-Impact-Analyse", gilt: "RAS" }
    ],
    sollist: [{ teil: "Soll-Ist-Vergleich", gilt: "RAS" }],
    risiko: [{ teil: "BCM-Risikoanalyse", gilt: "AS", reaktiv: "Entfällt im Reaktiv-BCMS: Es greift auf vorhandene Sicherheits- und Vorsorgemaßnahmen zurück und geht nach dem Soll-Ist-Vergleich direkt zur einfachen Geschäftsfortführungsplanung über." }],
    strategien: [{ teil: "Business-Continuity-Strategien und -Lösungen", gilt: "AS", reaktiv: "Entfällt im Reaktiv-BCMS: Statt BC-Strategien werden mit vorhandenen Mitteln oder kleinen Investitionen Notfallmaßnahmen im Geschäftsfortführungsplan festgelegt (Kap. 11.2.2)." }],
    plaene: [
      { teil: "Geschäftsfortführungsplanung", gilt: "RAS", reaktiv: "Im Reaktiv-BCMS rudimentär: vorhandene Lösungen sowie schnell und einfach umsetzbare Notfallmaßnahmen." },
      { teil: "Wiederanlauf- und Wiederherstellungsplanung", gilt: "AS" }
    ],
    ueben: [{ teil: "Üben und Testen", gilt: "RAS", reaktiv: "Auch im Reaktiv-BCMS unverzichtbar, dort mit einfachen Übungs- und Testarten (Kap. 13.1)." }],
    verbesserung: [
      { teil: "Leistungsüberprüfung und Berichterstattung", gilt: "AS" },
      { teil: "Aufrechterhaltung und Verbesserung", gilt: "RAS" },
      { teil: "Weiterentwicklung des Reaktiv-BCMS (Übergang in die nächste Stufe planen)", gilt: "R" }
    ]
  }
};
GS.bcm.stationen.forEach(function (st) { st.stufen = GS.bcm.stufen.schritte[st.id]; });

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
      frage: "In welchen beiden Dimensionen vereinfachen die Einstiegsstufen das Standard-BCMS?",
      optionen: ["Budget und Personal", "Methodik und Umfang der Geschäftsprozesse", "Dokumentation und Übungen", "Geltungsbereich und Leitlinie"],
      richtig: 1,
      erklaerung: "Das Reaktiv-BCMS vereinfacht die Methodik und schränkt den Umfang ein; das Aufbau-BCMS nutzt die vollständige Methodik mit eingeschränktem Umfang (Kap. 2.6)."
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

GS.inhalte.bcmBao = {
  ziel:
    "Die Besondere Aufbauorganisation (BAO) bewältigt Notfälle und Krisen mit kurzen Entscheidungswegen. Sie wird vorab aufgebaut und befähigt: Stab und Bewältigungsteams, " +
    "Detektion, Alarmierung und Eskalation, Sofortmaßnahmen, Regeln der Stabsarbeit, Stabsraum, Kommunikation sowie Deeskalation und Auswertung.",
  vorgehen: [
    { titel: "Aufbau der BAO", text: "Stab aus Kernteam, situativer Erweiterung und Stabsassistenz; Bewältigungsteams auf der operativen Ebene. Rollen mit Aufgaben, Rechten und Stellvertretungen festlegen, Besetzung von der Leitung freigeben." },
    { titel: "Detektion, Alarmierung, Eskalation", text: "Meldewege und Kanäle festlegen, vorhandene Prozesse einbinden; eine zentrale Entscheidungsinstanz stuft ein und alarmiert die BAO bei Notfall oder Krise." },
    { titel: "Sofortmaßnahmen", text: "Im Notfallhandbuch dokumentieren, mit Regelungen zum Schutz von Leib und Leben; als Checklisten, abgestimmt mit der Fachkraft für Arbeitssicherheit." },
    { titel: "Stabsarbeit", text: "Methoden und Geschäftsordnung: Konstituierung und Auflösung, Zusammenarbeit, Protokollierung, Befugnisse; BAO-Reaktionszeit zentral festlegen." },
    { titel: "Befähigung", text: "Schulung, Lagebild und Visualisierung, Stabsraum mit Ausstattung; Freigabe durch die Leitung." },
    { titel: "Kommunikation und Nachbereitung", text: "Interne und externe Kommunikation planen; Notfall offiziell beenden, Nacharbeiten bis zum Normalbetrieb, Bewältigung analysieren." }
  ],
  praxistipps: [
    "Kommunikationskanäle vorsehen, die ohne die eigene IT funktionieren – bei Ransomware sind E-Mail und Telefonanlage oft mitbetroffen.",
    "Die BAO-Reaktionszeit in Alarmierungsübungen messen; sie geht in die Berechnung der Wiederanlaufzeiten in der BIA ein.",
    "Sofortmaßnahmen der Arbeitssicherheit nicht neu erfinden, sondern verweisen und um BCM-Schritte ergänzen, etwa den Arbeitsstand zeitkritischer Prozesse prüfen."
  ],
  quiz: [
    {
      frage: "Welche Aufgabe hat die taktische Ebene der BAO?",
      optionen: ["Ziele und Prioritäten festlegen", "Lage analysieren, Maßnahmen beschließen und ihre Wirkung überwachen", "Maßnahmen umsetzen", "Presseanfragen beantworten"],
      richtig: 1,
      erklaerung: "Strategisch: Ziele und Prioritäten; taktisch: Lage, Maßnahmen, Überwachung; operativ: Umsetzung und Rückmeldung (Kap. 5.1)."
    },
    {
      frage: "Welche Eigenschaften muss die zentrale Entscheidungsinstanz haben?",
      optionen: ["Sie muss der IT angehören", "Sie muss geschult, erfahren und befugt sein", "Sie muss extern besetzt sein", "Sie muss die Leitung vorab um Zustimmung bitten"],
      richtig: 1,
      erklaerung: "Kap. 5.2.2: Nur so wird schnell und richtig eingestuft. Geeignet sind oft die Stabsleitung oder die BC-Beauftragte."
    },
    {
      frage: "Was müssen die Sofortmaßnahmen im Notfallhandbuch mindestens enthalten?",
      optionen: ["Pressemitteilungen", "Regelungen zum Schutz von Leib und Leben", "Wiederanlaufpläne der IT", "Die Ergebnisse der BIA"],
      richtig: 1,
      erklaerung: "Kap. 5.3: Leib und Leben gehen vor Sachwerten."
    },
    {
      frage: "Was umfasst die BAO-Reaktionszeit?",
      optionen: ["Die Dauer des Wiederanlaufs", "Den Zeitraum vom Erkennen und Alarmieren über die Konstituierung bis zum Ausrufen des Notfalls", "Die Anfahrtszeit des Dienstleisters", "Die Zeit bis zur Deeskalation"],
      richtig: 1,
      erklaerung: "Sie wird zentral festgelegt, mit Puffer versehen und in der BIA von der maximal tolerierbaren Ausfallzeit abgezogen (Kap. 5.5.1, 7.2.1)."
    }
  ]
};

GS.inhalte.bcmBia = {
  ziel:
    "Die Business-Impact-Analyse (BIA) stellt einheitlich fest, welche Geschäftsprozesse zeitkritisch sind und wie lange sie ausfallen dürfen. Sie liefert die Kenngrößen für die weitere " +
    "Planung – maximal tolerierbare Ausfallzeit (MTPD), geforderte Wiederanlaufzeit (RTO), maximal zulässiger Datenverlust (RPO) und Notbetriebsniveau – sowie die zeitkritischen Ressourcen.",
  vorgehen: [
    { titel: "BIA-Vorfilter (nur Reaktiv- und Aufbau-BCMS)", text: "Grobe Vorauswahl der zeitkritischsten Prozesse. Im Standard-BCMS werden alle Prozesse im Geltungsbereich analysiert – Brandtwerk braucht den Vorfilter nicht." },
    { titel: "Vorbereitung", text: "Geschäftsprozesse erheben; Zeithorizonte, Schadensszenarien, Schadenskategorien und Untragbarkeitsniveau festlegen; Ressourcenkategorien definieren; Erhebung planen." },
    { titel: "Zeitkritische Prozesse", text: "Schadenspotenzial je Szenario und Zeithorizont bewerten; daraus MTPD, RTO (MTPD minus BAO-Reaktionszeit), Notbetriebsniveau ableiten und begründen." },
    { titel: "Prozessabhängigkeiten", text: "Unverzichtbare Abhängigkeiten im Notbetrieb erfassen und die RTO des benötigten Prozesses abstimmen – er wird dadurch selbst zeitkritisch." },
    { titel: "Ressourcen und SPoF", text: "Für den Notbetrieb zwingend erforderliche Ressourcen je Kategorie mit RTO (Minimalprinzip) und RPO erheben; Single Points of Failure identifizieren." },
    { titel: "Auswertung", text: "Ergebnisse auf Vollständigkeit, Korrektheit und Nachvollziehbarkeit prüfen, zur Gesamtübersicht zusammenfassen und von der Leitung freigeben lassen." }
  ],
  praxistipps: [
    "Die Prozessverantwortlichen bewerten selbst, die BC-Beauftragte moderiert – für die finanziellen Szenarien hilft das Controlling.",
    "Immer den ungünstigsten Ausfallzeitpunkt bewerten, etwa den Zahltag bei der Personalabrechnung oder das Quartalsende.",
    "Nur Ressourcen erfassen, die im Notbetrieb zwingend nötig sind; Komfortwerkzeuge des Normalbetriebs bleiben außen vor."
  ],
  quiz: [
    {
      frage: "Wie wird die geforderte Wiederanlaufzeit (RTO) eines Geschäftsprozesses abgeleitet?",
      optionen: ["RTO = MTPD + BAO-Reaktionszeit", "RTO = MTPD − BAO-Reaktionszeit (ggf. mit Puffer)", "RTO = RPO", "RTO = abzusichernder Zeitraum"],
      richtig: 1,
      erklaerung: "Die Reaktionszeit bis zum Ausrufen des Notfalls wird von der MTPD abgezogen; die RTO muss zwingend kürzer sein als die MTPD (Kap. 7.1.2, 7.2.1)."
    },
    {
      frage: "Mehrere zeitkritische Prozesse benötigen dieselbe Ressource. Welche RTO erhält sie?",
      optionen: ["Den Durchschnitt", "Die größte RTO", "Die kleinste RTO", "Keine – sie wird doppelt erfasst"],
      richtig: 2,
      erklaerung: "Minimalprinzip nach Kap. 7.2.3."
    },
    {
      frage: "Was beschreibt das Notbetriebsniveau?",
      optionen: ["Den maximal zulässigen Datenverlust", "Wie leistungsfähig der Notbetrieb sein soll, z. B. prozentual oder über priorisierte Aktivitäten", "Die Zahl der Stabsmitglieder", "Den Zeitpunkt der Deeskalation"],
      richtig: 1,
      erklaerung: "Minimum Business Continuity Objective (MBCO), je Geschäftsprozess individuell festgelegt."
    },
    {
      frage: "Eine einzige Person kann ein Bearbeitungszentrum programmieren. Welche Art von SPoF ist das?",
      optionen: ["Single Point of Contact", "Single Point of Knowledge", "Kumulationseffekt", "Kein SPoF"],
      richtig: 1,
      erklaerung: "Wissen, das nur eine Person besitzt, ist ein Single Point of Knowledge (Kap. 7.2.4)."
    }
  ]
};

GS.inhalte.bcmSollIst = {
  ziel:
    "Im Soll-Ist-Vergleich prüfen die Ressourcenzuständigen, ob die in der BIA geforderten Werte mit den vorhandenen Maßnahmen erreicht werden: Die tatsächliche Wiederanlaufzeit (RTA) " +
    "wird der geforderten (RTO) gegenübergestellt, der tatsächliche Datenverlust (RPA, etwa aus dem Sicherungszyklus) dem zulässigen (RPO).",
  vorgehen: [
    { titel: "Ressourcenzuständige identifizieren", text: "Die BC-Beauftragte ermittelt je Ressourcenkategorie die Zuständigen, z. B. IT-Leitung, Leitung Personal, Werksleitung, Einkauf für Dienstleistungen." },
    { titel: "RTA ermitteln", text: "Am besten aus Übungen und Tests; im ersten Zyklus realistisch geschätzt. Für Dienstleistungen Verträge und SLA prüfen." },
    { titel: "Vergleichen", text: "RTA ≤ RTO und Sicherungszyklus ≤ RPO? Nachweis und Testergebnis dokumentieren." },
    { titel: "Auswerten und freigeben", text: "Übersicht der unzureichend abgesicherten Ressourcen und möglicher Risiken mit der Leitung abstimmen; sie nimmt die Ergebnisse zur Kenntnis und bestätigt sie." }
  ],
  praxistipps: [
    "Eine unbekannte RTA ist keine Erfüllung – sie zeigt, dass ein Nachweis fehlt.",
    "Ein ISMS nach 200-2 hilft: Die Strukturanalyse nennt die Zuständigen für Anwendungen und Systeme.",
    "Wiederherstellungstests liefern belastbarere RTA-Werte als Herstellerangaben."
  ],
  quiz: [
    {
      frage: "Was bezeichnet die RTA?",
      optionen: ["Die geforderte Wiederanlaufzeit", "Die real erreichbare Zeit vom Ausrufen des Notfalls bis zur produktiven BC-Lösung", "Die BAO-Reaktionszeit", "Den maximal tolerierbaren Datenverlust"],
      richtig: 1,
      erklaerung: "Recovery Time Actual, tatsächliche Wiederanlaufzeit (Kap. 8)."
    },
    {
      frage: "Womit wird die RPO verglichen?",
      optionen: ["Mit der MTPD", "Mit dem Datensicherungszyklus bzw. dem tatsächlichen Datenverlust (RPA)", "Mit der RTO", "Mit der Zahl der Server"],
      richtig: 1,
      erklaerung: "Kap. 8.2: RPO gegen den vom IT-Betrieb festgelegten Sicherungszyklus."
    },
    {
      frage: "Wie wird die RTA eines externen Dienstleisters ermittelt?",
      optionen: ["Gar nicht – Dienstleister sind ausgenommen", "Über Verträge und SLA sowie die BCM-Fähigkeit des Dienstleisters", "Durch Raten", "Über die Schutzbedarfsfeststellung"],
      richtig: 1,
      erklaerung: "Kap. 8.2 verweist für Dienstleistungen auf Verträge, SLA und vorhandenes BCM des Dienstleisters."
    },
    {
      frage: "Was nimmt die Institutionsleitung nach dem Soll-Ist-Vergleich zur Kenntnis?",
      optionen: ["Nur die Kosten", "Zeitkritische Prozesse und Ressourcen, unzureichend abgesicherte Ressourcen und mögliche Risiken aus den Lücken", "Die Stabsbesetzung", "Die Übungsplanung"],
      richtig: 1,
      erklaerung: "Kap. 8.3."
    }
  ]
};

GS.inhalte.bcmRisiko = {
  ziel:
    "Während die BIA die Auswirkungen eines Ausfalls untersucht, betrachtet die BCM-Risikoanalyse dessen Ursachen. Zielobjekte sind die zeitkritischen Ressourcen; " +
    "bewertet wird, gegen welche Gefährdungen der Geschäftsbetrieb abgesichert werden soll.",
  vorgehen: [
    { titel: "Methode wählen und vorbereiten", text: "Zum Beispiel nach BSI-Standard 200-3; vorhandene Risikoanalysen oder eine themenübergreifende Analyse sind möglich, wenn alle zeitkritischen Ressourcen erfasst sind." },
    { titel: "Gefährdungsübersicht", text: "Aus den elementaren Gefährdungen die auswählen, die die Verfügbarkeit betreffen. Gefährdungen nur für Vertraulichkeit oder Integrität behandelt das ISMS." },
    { titel: "Risikoeinschätzung", text: "Eintrittshäufigkeit und Schadenspotenzial einschätzen – unter Berücksichtigung vorhandener Maßnahmen und der Wiederanlauffähigkeit (RTA im Vergleich zur RTO)." },
    { titel: "Risikobewertung", text: "Mit den Akzeptanzkriterien abgleichen; hohe Risiken unbedingt weiter behandeln." },
    { titel: "Risikobehandlung", text: "Vermeidung, Reduktion, Transfer, Akzeptanz – Transfer ist im BCM nur bedingt geeignet, Akzeptanz genau zu prüfen. Ergebnisse und Restrisiken an die Leitung berichten." }
  ],
  praxistipps: [
    "Die Risikoanalyse direkt nach BIA und Soll-Ist-Vergleich durchführen, solange die Ergebnisse aktuell sind.",
    "SPoF aus der BIA gezielt betrachten – sie sind besonders verwundbare Stellen.",
    "Restrisiken sind tolerierbar, wenn Geschäftsfortführungspläne die Folgeschäden begrenzen."
  ],
  quiz: [
    {
      frage: "In welchen BCMS-Stufen wird eine BCM-Risikoanalyse durchgeführt?",
      optionen: ["In allen drei Stufen", "Nur im Aufbau- und Standard-BCMS", "Nur im Standard-BCMS", "Nur im Reaktiv-BCMS"],
      richtig: 1,
      erklaerung: "Das Reaktiv-BCMS geht nach dem Soll-Ist-Vergleich direkt zu einer einfachen Geschäftsfortführungsplanung mit vorhandenen Mitteln über (Kap. 2.6.2)."
    },
    {
      frage: "Welche Gefährdungen sind für die BCM-Risikoanalyse relevant, wenn ein ISMS etabliert ist?",
      optionen: ["Alle 47 elementaren Gefährdungen", "Nur solche, die die Verfügbarkeit betreffen", "Nur Naturkatastrophen", "Nur Cyberangriffe"],
      richtig: 1,
      erklaerung: "Kap. 9.3: Vertraulichkeit und Integrität deckt das ISMS ab."
    },
    {
      frage: "Warum ist der Risikotransfer im BCM nur bedingt geeignet?",
      optionen: ["Versicherungen sind verboten", "Er sichert nicht den Geschäftsbetrieb, und gesetzliche oder vertragliche Pflichten bleiben bestehen", "Er ist zu teuer", "Er ist nur im Reaktiv-BCMS erlaubt"],
      richtig: 1,
      erklaerung: "Kap. 9.6."
    },
    {
      frage: "Was unterscheidet die BCM-Risikoanalyse von der BIA?",
      optionen: ["Nichts", "Die BIA betrachtet Auswirkungen, die Risikoanalyse Ursachen eines Ausfalls", "Die Risikoanalyse ersetzt die BIA", "Die BIA betrachtet nur IT"],
      richtig: 1,
      erklaerung: "Kap. 9."
    },
    {
      frage: "Was sind die Zielobjekte der BCM-Risikoanalyse?",
      optionen: ["Alle IT-Systeme", "Die zeitkritischen Ressourcen aus der BIA", "Nur die Gebäude", "Die nicht zeitkritischen Prozesse"],
      richtig: 1,
      erklaerung: "Die Risiken der Prozesse werden aus denen der zeitkritischen Ressourcen abgeleitet."
    }
  ]
};

GS.inhalte.bcmStrategien = {
  ziel:
    "Mit BC-Strategien legt die Institutionsleitung fest, wie die zeitkritischen Ressourcen abgesichert werden: Vorsorgemaßnahmen senken die Eintrittshäufigkeit, BC-Lösungen ermöglichen einen Notbetrieb, " +
    "Notfallmaßnahmen beschreiben die Arbeit damit. Grundlage sind die Lücken aus dem Soll-Ist-Vergleich und die Risiken aus der BCM-Risikoanalyse.",
  vorgehen: [
    { titel: "Strategien identifizieren", text: "Je Ressourcenkategorie mögliche Strategien sammeln (meist die BC-Beauftragte); sie sollen mindestens den abzusichernden Zeitraum abdecken." },
    { titel: "Strategien bewerten", text: "Erreichbare RTA und RPA im Vergleich zu RTO und RPO, erreichbares Notbetriebsniveau, Restrisiken (etwa gemeinsame regionale Bedrohungen), finanzieller Aufwand." },
    { titel: "Auswahl durch die Leitung", text: "Je Ressourcenkategorie eine oder mehrere Strategien, kombiniert oder eigene; die dokumentierte Entscheidung ist der Auftrag zur Umsetzungsplanung." },
    { titel: "Umsetzen", text: "Vorsorgemaßnahmen und BC-Lösungen realisieren, Notfallmaßnahmen in GFP und WAP beschreiben." }
  ],
  praxistipps: [
    "Eine Strategie besteht selten aus einer Maßnahme: Ausweichfertigung braucht Verträge, Datenübergabe und Qualitätsprüfung.",
    "Bei Ausweichlösungen prüfen, ob sie denselben Bedrohungen ausgesetzt sind wie das Original – Hochwasser, Stromnetz, Zulieferer.",
    "Laufende Kosten und Überwachungsaufwand gehören in die Bewertung, etwa für die vertragliche BC-Fähigkeit eines Dienstleisters."
  ],
  quiz: [
    {
      frage: "Wann ist eine BC-Strategie für eine Ressource wirksam?",
      optionen: ["Wenn sie günstig ist", "Wenn RTA ≤ RTO und RPA ≤ RPO gelten und das Notbetriebsniveau erreicht wird", "Wenn sie die Eintrittshäufigkeit senkt", "Wenn der Dienstleister zustimmt"],
      richtig: 1,
      erklaerung: "Kap. 10.2 nennt zusätzlich Restrisiken und finanzielle Aufwände als Kriterien."
    },
    {
      frage: "Wer wählt die BC-Strategien aus?",
      optionen: ["Die BC-Beauftragte", "Die IT-Leitung", "Die Institutionsleitung", "Der Stab"],
      richtig: 2,
      erklaerung: "Kap. 10.3: Die dokumentierte Entscheidung ist der Auftrag an die BC-Beauftragte für die Umsetzungsplanung."
    },
    {
      frage: "Ein Ausweichrechenzentrum liegt im selben Hochwassergebiet. Welches Bewertungskriterium ist betroffen?",
      optionen: ["Notbetriebsniveau", "Restrisiko", "RPO", "Finanzieller Aufwand"],
      richtig: 1,
      erklaerung: "Gemeinsame regionale Bedrohungen sind ein Restrisiko der Strategie."
    },
    {
      frage: "Wozu dienen Vorsorgemaßnahmen?",
      optionen: ["Sie beschreiben den Notbetrieb", "Sie senken die Eintrittshäufigkeit eines Ausfalls", "Sie ersetzen die BIA", "Sie regeln die Alarmierung"],
      richtig: 1,
      erklaerung: "BC-Lösungen ermöglichen den Notbetrieb, Notfallmaßnahmen beschreiben die Arbeit damit."
    }
  ]
};

GS.inhalte.bcmPlaene = {
  ziel:
    "Geschäftsfortführungspläne (GFP) beschreiben auf Prozessebene, wie die Organisationseinheiten im Notfall mit den Notfallmaßnahmen weiterarbeiten. Wiederanlaufpläne (WAP) beschreiben, " +
    "wie ausgefallene Ressourcen innerhalb der RTO auf Notbetriebsniveau gebracht werden. Die Wiederherstellung führt zurück in den Normalbetrieb.",
  vorgehen: [
    { titel: "GFP vorbereiten", text: "Aufteilung festlegen (etwa je Organisationseinheit), einheitliche Vorlage erstellen, mit BIA-Ergebnissen vorausfüllen, Erstellung planen." },
    { titel: "GFP erstellen", text: "Übergreifende Maßnahmen (Aktivierung, Rechte und Pflichten, Meldewege) und Notfallmaßnahmen je möglichem Ressourcenausfall – für alle zeitkritischen Prozesse." },
    { titel: "WAP erstellen", text: "Je zeitkritischer Ressource: wie die BC-Lösung in Betrieb genommen und der Wiederanlauf innerhalb der RTO erreicht wird." },
    { titel: "Qualitätssichern und freigeben", text: "Vollständigkeit, Plausibilität, Aktualität prüfen; Freigabe etwa durch die Leitungen der Organisationseinheiten. Wirksamkeit zeigt sich erst in Übungen." },
    { titel: "Wiederherstellung vorbedenken", text: "Nicht zwingend vorab zu planen; hilfreiche Vorüberlegungen erleichtern die Rückkehr zum Normalbetrieb." }
  ],
  praxistipps: [
    "Die Organisationseinheiten schreiben ihre GFP selbst – die BC-Beauftragte liefert Vorlage, vorausgefüllte BIA-Daten und Qualitätssicherung.",
    "Pläne müssen auch ohne IT erreichbar sein: ausgedruckt im Stabsraum oder auf einem gesicherten Notfall-Laptop.",
    "Nach Erstellung der Pläne der Leitung ein aktualisiertes Bild der Risikosituation geben."
  ],
  quiz: [
    {
      frage: "Was unterscheidet Wiederanlauf und Wiederherstellung?",
      optionen: ["Nichts", "Wiederanlauf erreicht das Notbetriebsniveau, Wiederherstellung das Normalbetriebsniveau", "Wiederherstellung ist schneller", "Wiederanlauf betrifft nur Gebäude"],
      richtig: 1,
      erklaerung: "Kap. 12 unterscheidet die Begriffe konsequent."
    },
    {
      frage: "Für welche Geschäftsprozesse muss ein Geschäftsfortführungsplan dokumentiert werden?",
      optionen: ["Für alle Prozesse", "Für alle zeitkritischen Geschäftsprozesse", "Nur für IT-Prozesse", "Nur für Prozesse mit hohem Risiko"],
      richtig: 1,
      erklaerung: "Kap. 11 – im Aufbau- und Standard-BCMS auch dann, wenn das Ausfallrisiko gering ist."
    },
    {
      frage: "Was zeigt die Qualitätssicherung der Pläne nicht?",
      optionen: ["Ob Vorgaben eingehalten sind", "Ob die Pläne aktuell sind", "Ob die Notfallmaßnahmen tatsächlich wirksam sind", "Ob Kontakte vollständig sind"],
      richtig: 2,
      erklaerung: "Die Wirksamkeit lässt sich erst durch Übungen und Tests feststellen (Kap. 11.3, 13)."
    },
    {
      frage: "Wohin gehören die technischen Schritte zum Umschalten eines IT-Systems?",
      optionen: ["In die Leitlinie BCMS", "In den Geschäftsfortführungsplan", "In den Wiederanlaufplan der Ressource", "In die BIA"],
      richtig: 2,
      erklaerung: "Der GFP beschreibt die Arbeit der Organisationseinheit mit der bereitgestellten Ressource."
    }
  ]
};

GS.inhalte.bcmUeben = {
  ziel:
    "Erst Übungen und Tests zeigen, ob BAO, BC-Lösungen und Pläne im Ernstfall funktionieren. Eine Jahresübungsplanung stellt sicher, dass alle Elemente in festgelegten Abständen geübt werden; " +
    "Auswertungen liefern Korrektur- und Verbesserungsbedarfe.",
  vorgehen: [
    { titel: "Rahmenbedingungen festlegen", text: "Übungsarten, Zielgruppen, Häufigkeit und Umfang je Übungsart festlegen und dokumentieren." },
    { titel: "Jahresübungsplanung", text: "Übungen über das Jahr verteilen, so dass alle relevanten Rollen, Pläne und Ressourcen abgedeckt werden; Ressourcen und Termine abstimmen." },
    { titel: "Übungsarten", text: "Planbesprechung, Stabsübung, Stabsrahmenübung, Alarmierungsübung, Funktionstest – vom theoretischen Durchsprechen bis zum messbaren Test." },
    { titel: "Vorbereiten und durchführen", text: "Übungskonzept, Drehbuch und Einlagen; Beobachtende und Übungssteuerung; Sicherheit des Normalbetriebs beachten." },
    { titel: "Auswerten und nachbereiten", text: "Ergebnisse dokumentieren, Korrekturbedarfe und Verbesserungsmöglichkeiten in den BCM-Maßnahmenplan übernehmen." }
  ],
  praxistipps: [
    "Klein anfangen: Planbesprechungen und Alarmierungsübungen sind mit wenig Aufwand möglich und bringen schnell Erkenntnisse.",
    "Funktionstests in Wartungsfenster legen, damit der Normalbetrieb nicht gefährdet wird.",
    "Die gemessene BAO-Reaktionszeit zurück in die BIA spielen – sie bestimmt alle RTO."
  ],
  quiz: [
    {
      frage: "Was unterscheidet einen Test von einer Übung im Sinne des Standards?",
      optionen: ["Nichts", "Ein Test erwartet ein objektiv gemessenes Ergebnis „bestanden“ oder „nicht bestanden“", "Tests sind immer unangekündigt", "Übungen betreffen nur IT"],
      richtig: 1,
      erklaerung: "Der Standard folgt ISO 22398: Tests sind eine besondere Form der Übung (Kap. 13)."
    },
    {
      frage: "Welche Übungsart prüft das Zusammenspiel von Stab und weiteren Teams und simuliert die Außenwelt?",
      optionen: ["Planbesprechung", "Stabsübung", "Stabsrahmenübung", "Funktionstest"],
      richtig: 2,
      erklaerung: "Kap. 13.7."
    },
    {
      frage: "Womit lässt sich die BAO-Reaktionszeit präzisieren?",
      optionen: ["Mit der BIA", "Mit Alarmierungsübungen", "Mit der Leitlinie", "Mit Funktionstests der IT"],
      richtig: 1,
      erklaerung: "Kap. 5.5.1 und 13.8."
    },
    {
      frage: "Wozu dient eine Planbesprechung?",
      optionen: ["Pläne mit den Anwendenden theoretisch anhand eines Szenarios durchspielen", "Server umschalten", "Die Presse informieren", "Die BIA ersetzen"],
      richtig: 0,
      erklaerung: "Kap. 13.5: Plausibilität, Verständlichkeit, Abhängigkeiten und Voraussetzungen werden geprüft."
    }
  ]
};

GS.inhalte.bcmVerbesserung = {
  ziel:
    "Die Leistungsüberprüfung zeigt mit Kennzahlen, Überprüfungen und der Managementbewertung, ob das BCMS geeignet, angemessen und wirksam ist. Die Aufrechterhaltung und Verbesserung " +
    "steuert die daraus abgeleiteten Korrektur- und Verbesserungsmaßnahmen über einen BCM-Maßnahmenplan – und stößt den nächsten Zyklus an.",
  vorgehen: [
    { titel: "Überwachen und messen", text: "Messziele, Kennzahlen und Zielwerte festlegen, etwa den Abdeckungsgrad der Ressourcen mit RTA ≤ RTO; regelmäßig erheben und bewerten." },
    { titel: "Dienstleister bewerten", text: "Vertraglich zugesicherte BC-Fähigkeit externer Dienstleister bewerten und überwachen." },
    { titel: "Überprüfungen", text: "Interne Revisionen und externe Audits; Abweichungen zeitnah bewerten, Ursachen untersuchen, ähnliche Fälle prüfen." },
    { titel: "Managementbewertung", text: "Die BC-Beauftragte berichtet den Status; die Leitung bewertet Eignung, Angemessenheit und Wirksamkeit und trifft Entscheidungen." },
    { titel: "BCM-Maßnahmenplan", text: "Je Maßnahme Bedarf, Ursache, Maßnahme, Status, Zuständige, Ressourcen und Termin dokumentieren; Umsetzung überwachen." }
  ],
  praxistipps: [
    "Korrekturen und Verbesserungen mit ISMS und Qualitätsmanagement in einem gemeinsamen Werkzeug steuern.",
    "Veränderungen gegenüber dem letzten Bericht hervorheben – so wird die Reife des BCMS sichtbar.",
    "Den Revisionsordner aktuell halten: Dokumente, Nachweise, Kennzahlen und geschlossene Abweichungen."
  ],
  quiz: [
    {
      frage: "Wer bewertet, ob das BCMS geeignet, angemessen und wirksam ist?",
      optionen: ["Die BC-Beauftragte", "Die Institutionsleitung", "Der externe Auditor allein", "Der Stab"],
      richtig: 1,
      erklaerung: "Kap. 14.4: auf Basis des Berichts der BC-Beauftragten."
    },
    {
      frage: "Was gehört mindestens zu jeder Maßnahme im BCM-Maßnahmenplan?",
      optionen: ["Nur der Titel", "Bedarf, Ursache, Maßnahme, Umsetzungsstatus, Zuständige und benötigte Ressourcen", "Die Kosten des Vorjahres", "Die Namen aller Mitarbeitenden"],
      richtig: 1,
      erklaerung: "Kap. 15.2; zusätzlich sollte der Fertigstellungstermin dokumentiert werden."
    },
    {
      frage: "Eine Alarmierungsübung ergibt eine längere BAO-Reaktionszeit als festgelegt. Was folgt daraus?",
      optionen: ["Nichts", "Korrekturbedarf – und die RTO der zeitkritischen Prozesse sind zu überprüfen", "Die MTPD wird verlängert", "Die Übung wird wiederholt, bis 6 Stunden herauskommen"],
      richtig: 1,
      erklaerung: "RTO = MTPD − BAO-Reaktionszeit; entweder die Reaktionszeit sinkt, oder BIA und Strategien müssen angepasst werden."
    },
    {
      frage: "Was ist ein Beispiel für eine Kennzahl des BCMS?",
      optionen: ["Anzahl der E-Mails pro Tag", "Abdeckungsgrad der zeitkritischen Ressourcen mit RTA ≤ RTO", "Umsatz pro Mitarbeitendem", "Zahl der Serverräume"],
      richtig: 1,
      erklaerung: "Der Standard nennt den Abdeckungsgrad ausreichend abgesicherter Ressourcen aus dem Soll-Ist-Vergleich als Kriterium zur Einschätzung der Reife."
    }
  ]
};
