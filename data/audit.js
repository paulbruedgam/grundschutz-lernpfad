/*
 * Auditübung „Fehler finden“: Auszüge aus einem absichtlich fehlerhaften Sicherheitskonzept des Fallbeispiels.
 * Je Eintrag: in Ordnung oder fehlerhaft – mit Begründung und Fundstelle im Standard.
 * Satz "isms" gilt für Standard-, Basis- und Kern-Absicherung (BSI-Standard 200-2/200-3), "gspp" für BSI-Standard 300-1, "bcm" für BSI-Standard 200-4.
 */
window.GS = window.GS || {};

GS.audit = {
  methoden: { standard: "isms", basis: "isms", kern: "isms", gspp: "gspp", bcm: "bcm" },
  saetze: {
    isms: {
      titel: "Sicherheitskonzept nach BSI-Standard 200-2",
      einleitung: "Ein Auditor sieht sich Auszüge aus dem Sicherheitskonzept von Brandtwerk an. Einige Einträge sind methodisch fehlerhaft, andere in Ordnung. Wie beurteilst du sie?",
      eintraege: [
        { id: "P1", dokument: "Leitlinie", eintrag: "„Diese Leitlinie wurde vom Informationssicherheitsbeauftragten in Kraft gesetzt.“", loesung: "fehler",
          begruendung: "Die Leitlinie wird von der Leitung verabschiedet; sie dokumentiert deren Verantwortung und Zusage (BSI-Standard 200-2, Kap. 3.4)." },
        { id: "P2", dokument: "Geltungsbereich", eintrag: "Schnittstelle zum externen Lohnabrechnungsdienstleister: Datenübermittlung, Verantwortliche und vertragliche Regelungen sind beschrieben.", loesung: "ok",
          begruendung: "Schnittstellen eines Geltungsbereichs sind festzuhalten (Kap. 3.3.4, 6.1)." },
        { id: "P3", dokument: "Schutzbedarf", eintrag: "S2 Datenbankserver – Vertraulichkeit: normal. Begründung: Der Server steht im abgeschlossenen Serverraum.", loesung: "fehler",
          begruendung: "Auf S2 läuft die Lohnbuchhaltung (A3) mit hoher Vertraulichkeit; nach dem Maximumprinzip erbt der Server sie. Ein Schutz durch den Raum senkt den Schutzbedarf nicht – er ist eine Maßnahme (Kap. 8.2)." },
        { id: "P4", dokument: "Schutzbedarf", eintrag: "C1 Clients Verwaltung – Verfügbarkeit: normal statt hoch. Begründung: Verteilungseffekt; 38 gleichartige Arbeitsplätze, bei Ausfall eines Geräts stehen freie Plätze und vorrätige Ersatzgeräte bereit.", loesung: "ok",
          begruendung: "Abweichungen vom Maximumprinzip sind zulässig, wenn sie nachvollziehbar begründet sind. Redundanz wie Ausweicharbeitsplätze ist das typische Beispiel für den Verteilungseffekt bei der Verfügbarkeit (Kap. 8.2)." },
        { id: "P5", dokument: "Modellierung", eintrag: "Prüfstand mit eigener Steuersoftware: kein passender Baustein im Kompendium. Daher nicht modelliert und nicht weiter betrachtet.", loesung: "fehler",
          begruendung: "Zielobjekte, die nicht hinreichend modelliert werden können, lösen eine Risikoanalyse aus (Kap. 8.5)." },
        { id: "P6", dokument: "IT-Grundschutz-Check", eintrag: "OPS.1.1.3.A1 Konzept für das Patch- und Änderungsmanagement (B) – Status: entbehrlich. Begründung: Die Firewall schützt die Server.", loesung: "fehler",
          begruendung: "„Entbehrlich“ setzt voraus, dass die Anforderung nicht relevant ist oder gleichwertig anders erfüllt wird. Eine Firewall ersetzt kein Patchmanagement (Kap. 8.4)." },
        { id: "P7", dokument: "IT-Grundschutz-Check", eintrag: "ORP.2.A2 Geregelte Verfahrensweise beim Weggang (B) – Status: ja. Bemerkung: Die Austritts-Checkliste existiert, VPN-Zugänge werden darin aber nicht gesperrt.", loesung: "fehler",
          begruendung: "Die Bemerkung beschreibt selbst eine Lücke. „ja“ heißt vollständig umgesetzt; richtig wäre „teilweise“ mit Maßnahme (Kap. 8.4)." },
        { id: "P8", dokument: "IT-Grundschutz-Check", eintrag: "NET.3.3.A5 Sperrung nicht mehr benötigter VPN-Zugänge – Status: nein. Verantwortlich: –. Termin: –.", loesung: "fehler",
          begruendung: "Zu jeder nicht oder teilweise erfüllten Anforderung gehören Verantwortliche und ein Umsetzungstermin (Kap. 8.4)." },
        { id: "P9", dokument: "IT-Grundschutz-Check", eintrag: "INF.9.A3 Zutritts- und Zugriffsschutz (B) – Status: nein. Risiko übernommen durch die IT-Leitung.", loesung: "fehler",
          begruendung: "Zwei Fehler: Bei Basis-Anforderungen ist eine Risikoübernahme ausgeschlossen, und Risiken trägt die Leitung, nicht die IT-Leitung (Kap. 8.4)." },
        { id: "P10", dokument: "Risikoanalyse", eintrag: "Risiko „Ausfall des Virtualisierungshosts“: eingestuft als hoch. Behandlung: Risikoakzeptanz, freigegeben vom ISB.", loesung: "fehler",
          begruendung: "Verbleibende Risiken müssen der Leitung zur Zustimmung vorgelegt werden; der ISB kann sie nicht übernehmen (BSI-Standard 200-3, Kap. 6)." },
        { id: "P11", dokument: "Risikoanalyse", eintrag: "Risiko „Ausspähen der Konstruktionsdaten“: Behandlung durch Risikoreduktion mit Segmentierung und Mehr-Faktor-Anmeldung; Restrisiko von der Geschäftsführung schriftlich übernommen.", loesung: "ok",
          begruendung: "Behandlungsoption, Maßnahmen und Übernahme des Restrisikos durch die Leitung sind dokumentiert (BSI-Standard 200-3, Kap. 6)." },
        { id: "P12", dokument: "Aufrechterhaltung", eintrag: "Die Administration prüft jährlich die von ihr umgesetzten Maßnahmen und meldet das Ergebnis an den ISB.", loesung: "fehler",
          begruendung: "Prüfungen sollen nicht von denen durchgeführt werden, die die Maßnahmen umgesetzt haben (Kap. 10.1)." }
      ]
    },

    gspp: {
      titel: "ISMS nach Grundschutz++ (BSI-Standard 300-1)",
      einleitung: "Brandtwerk dokumentiert sein ISMS nach Grundschutz++. Ein interner Auditor prüft Auszüge aus Anforderungspaket, Umsetzungsstatus und Risikoregister. Welche Einträge sind in Ordnung?",
      eintraege: [
        { id: "G1", dokument: "Schutzbedarf", eintrag: "GP2 Personalabrechnung: Schutzbedarf hoch (Vertraulichkeit). Risikobetrachtung: entfällt, die implizite Risikobetrachtung des BSI deckt das ab.", loesung: "fehler",
          begruendung: "Bei hohem Schutzbedarf in mindestens einem Schutzziel ist eine explizite Risikobetrachtung erforderlich (Kap. 2.6, 2.11; Anhang 3, MK 32)." },
        { id: "G2", dokument: "Zielobjektkategorien", eintrag: "Asset „Serverraum“: Zielobjektkategorie Serverräume. Die Anforderungen von Räumen für technische Infrastruktur, Räumen und Standorten werden nicht herangezogen.", loesung: "fehler",
          begruendung: "Die übergeordneten Zielobjektkategorien sind dem Asset ebenfalls zuzuordnen; auch ihre Anforderungen gelten (Kap. 3.4.2)." },
        { id: "G3", dokument: "Umsetzungsstatus", eintrag: "GC.9.1.1.2 Stellvertreterregelungen (MUSS): nicht erfüllt. Risiko von der Geschäftsführung akzeptiert.", loesung: "fehler",
          begruendung: "MUSS-Anforderungen sind verpflichtend; eine Risikobetrachtung oder Risikoakzeptanz kann ihre Erfüllung nicht ersetzen (Kap. 4.1.2)." },
        { id: "G4", dokument: "Umsetzungsstatus", eintrag: "DET.5.10 Patchmanagement (SOLLTE): nicht erfüllt, in der Umsetzungsplanung für das 2. Quartal. Das verbleibende Risiko wurde der Institutionsleitung mitgeteilt und wird von ihr getragen.", loesung: "ok",
          begruendung: "Temporäre Nichterfüllung mit Planung; das noch nicht mitigierte Risiko trägt die Institutionsleitung (Kap. 4.1.1, 4.1.2)." },
        { id: "G5", dokument: "Umsetzungsstatus", eintrag: "BER.3.12 Sperre bei Inaktivität (SOLLTE): dauerhaft nicht erfüllt, weil die Prüfstände eine durchgehende Anzeige brauchen. Eine Risikobetrachtung wurde nicht durchgeführt.", loesung: "fehler",
          begruendung: "Eine dauerhafte Nichterfüllung einer SOLLTE-Anforderung löst eine Risikobetrachtung aus (Kap. 4.1.2; Anhang 3, MK 34)." },
        { id: "G6", dokument: "Umsetzungsstatus", eintrag: "KONF.11.8 Verschlüsselung at-rest (KANN, erhöht) für eine Anwendung eines Geschäftsprozesses mit normalem Schutzbedarf: nicht erfüllt, keine weitere Betrachtung.", loesung: "ok",
          begruendung: "KANN-Anforderungen sind optional (Kap. 3.4.2, 4.1.2)." },
        { id: "G7", dokument: "Umsetzungsstatus", eintrag: "DEV.1.1 Verfahren zur Entwicklung von IT-Produkten (MUSS): nicht anwendbar. Begründung: Brandtwerk entwickelt weder Software noch andere IT-Produkte.", loesung: "ok",
          begruendung: "„Nicht anwendbar“ ist zulässig, wenn die zugrunde liegende Komponente im Informationsverbund nicht existiert; die Begründung ist dokumentiert (Kap. 4.1.1)." },
        { id: "G8", dokument: "Risikoregister", eintrag: "Risiko R3 „Ausfall des Datensicherungsdienstleisters“: Risikoeigentümer wird später festgelegt.", loesung: "fehler",
          begruendung: "Jedes Risiko ist einem Risikoeigentümer zuzuweisen; er gehört zu den Mindestangaben im Risikoregister (Anhang 3, MK 15, 16)." },
        { id: "G9", dokument: "Umsetzungsplan", eintrag: "Maßnahme M4 „Härtung der Clients“: ohne zugeordnete Anforderung, ohne Datum, ohne verantwortliche Person.", loesung: "fehler",
          begruendung: "Für jede Maßnahme sind mindestens die zugehörige Anforderung, das Datum der Umsetzung oder Überprüfung und die dokumentierende bzw. prüfende Person festzuhalten (Kap. 4.3)." },
        { id: "G10", dokument: "Risikobehandlung", eintrag: "Umsetzungsplanung für R1 vom Risikoeigentümer autorisiert; Restrisiko von der Institutionsleitung freigegeben.", loesung: "ok",
          begruendung: "So verlangen es die Mindestkriterien (Anhang 3, MK 30, 31)." }
      ]
    },

    bcm: {
      titel: "BCMS nach BSI-Standard 200-4",
      einleitung: "Die BC-Beauftragte von Brandtwerk lässt Auszüge aus BIA, Plänen und Managementbewertung prüfen. Welche Einträge sind in Ordnung?",
      eintraege: [
        { id: "B1", dokument: "BIA", eintrag: "Auftragsabwicklung: MTPD 3 Tage, RTO 4 Tage.", loesung: "fehler",
          begruendung: "Die RTO muss zwingend kürzer sein als die MTPD; die Reaktionszeit der BAO wird von der MTPD abgezogen (Kap. 7)." },
        { id: "B2", dokument: "BIA", eintrag: "BIA-Vorfilter im Standard-BCMS angewendet; nicht zeitkritische Prozesse wurden vorab aussortiert.", loesung: "fehler",
          begruendung: "Der BIA-Vorfilter ist für Reaktiv- und Aufbau-BCMS vorgesehen; im Standard-BCMS entfällt er, und die BIA betrachtet die Geschäftsprozesse des Geltungsbereichs (Kap. 6, 7)." },
        { id: "B3", dokument: "Soll-Ist-Vergleich", eintrag: "ERP-System: geforderte Wiederanlaufzeit 18 Std., tatsächliche Wiederanlaufzeit laut IT 36 Std. Ergebnis: keine Abweichung.", loesung: "fehler",
          begruendung: "Die tatsächliche Wiederanlaufzeit liegt über der geforderten – das ist eine Abweichung, die behandelt werden muss (Kap. 8)." },
        { id: "B4", dokument: "BCM-Risikoanalyse", eintrag: "Lohnbuchhaltung: Risiko „Abfluss von Gehaltsdaten“ bewertet und behandelt.", loesung: "fehler",
          begruendung: "Die BCM-Risikoanalyse betrachtet Gefährdungen für die Verfügbarkeit; Vertraulichkeitsrisiken behandelt das ISMS (Kap. 9.3)." },
        { id: "B5", dokument: "BAO", eintrag: "Stab der BAO: Die Stabsassistenz besteht aus der Protokollierung und einer weiteren Person.", loesung: "ok",
          begruendung: "Das entspricht der Mindestbesetzung der Stabsassistenz (Kap. 5)." },
        { id: "B6", dokument: "Wiederanlaufplan", eintrag: "Wiederanlaufplan Datenbankserver: Wiederanlauf bis Notbetriebsniveau geplant; die Wiederherstellung des Normalbetriebs ist nicht vorab geplant.", loesung: "ok",
          begruendung: "Die Wiederherstellungsplanung ist optional (Kap. 12)." },
        { id: "B7", dokument: "Geschäftsfortführungsplan", eintrag: "GFP Auftragsabwicklung: von der Leitung freigegeben, Verantwortliche und Alarmierung benannt.", loesung: "ok",
          begruendung: "Pläne werden freigegeben und benennen Zuständigkeiten (Kap. 11)." },
        { id: "B8", dokument: "Leistungsüberprüfung", eintrag: "Reaktiv-BCMS: seit drei Jahren unverändert, ein nächster Schritt ist nicht geplant.", loesung: "fehler",
          begruendung: "Das Reaktiv-BCMS ist nach einem Zyklus zu einem Aufbau- oder Standard-BCMS weiterzuentwickeln (Kap. 2.6)." },
        { id: "B9", dokument: "Managementbewertung", eintrag: "Die Managementbewertung berücksichtigt weder die Ergebnisse der BIA noch die der BCM-Risikoanalyse.", loesung: "fehler",
          begruendung: "Ergebnisse von BIA und BCM-Risikoanalyse gehören zu den Eingaben der Managementbewertung (Kap. 14.4)." }
      ]
    }
  }
};
