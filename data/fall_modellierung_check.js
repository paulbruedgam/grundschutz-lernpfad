/*
 * Fallbeispiel – Stationen 6 (Modellierung) und 7 (IT-Grundschutz-Check)
 */
window.GS = window.GS || {};

GS.fallbeispiel.informationsverbund = {
  id: "IV",
  name: "Informationsverbund (gesamt)",
  beschreibung: "Übergreifende Aspekte für den gesamten Geltungsbereich, einschließlich des Verwaltungsgebäudes"
};

/*
 * Station 6: Zuordnung von Bausteinen
 * kandidaten = angebotene Bausteine (richtige + Ablenker), loesung = richtige Bausteine
 */
GS.fallbeispiel.modellierung = [
  {
    id: "IV",
    kandidaten: ["ISMS.1", "ORP.1", "ORP.2", "ORP.3", "ORP.4", "CON.2", "CON.3", "CON.8", "OPS.1.1.3", "OPS.1.1.4", "OPS.2.2", "OPS.2.3", "DER.2.1", "NET.1.1", "INF.1", "IND.1"],
    loesung: ["ISMS.1", "ORP.1", "ORP.2", "ORP.3", "ORP.4", "CON.2", "CON.3", "OPS.1.1.3", "OPS.1.1.4", "OPS.2.3", "DER.2.1", "NET.1.1", "INF.1"],
    begruendung: "Prozessbausteine gelten einmal für den gesamten Verbund, ebenso das Netzdesign und das (einzige) Gebäude. OPS.2.3 wegen des externen Abrechnungsdienstleisters. Nicht passend: keine eigene Software-Entwicklung (CON.8), keine Cloud-Dienste (OPS.2.2), Fertigung/ICS ist ausgeklammert (IND.1)."
  },
  {
    id: "A1",
    kandidaten: ["APP.6", "APP.4.3", "APP.3.1"],
    loesung: ["APP.6"],
    begruendung: "Für das ERP-System gibt es keinen spezifischen Baustein – es wird mit APP.6 Allgemeine Software modelliert und ist damit ein Kandidat für die Risikoanalyse. Die Datenbank wird beim Datenbankserver S2 modelliert, eine Webanwendung liegt nicht vor."
  },
  {
    id: "A2",
    kandidaten: ["APP.5.3", "APP.5.2", "APP.6"],
    loesung: ["APP.5.3"],
    begruendung: "Der Mailserver läuft unter Linux und ist kein Exchange – daher der allgemeine E-Mail-Baustein."
  },
  {
    id: "A3",
    kandidaten: ["APP.6", "APP.4.3", "APP.3.1"],
    loesung: ["APP.6"],
    begruendung: "Auch für die Lohnbuchhaltung gibt es keinen spezifischen Baustein (APP.6). Die Auslagerung an den Dienstleister ist über OPS.2.3 beim Informationsverbund abgebildet."
  },
  {
    id: "A4",
    kandidaten: ["APP.2.1", "APP.2.2", "APP.2.3"],
    loesung: ["APP.2.1", "APP.2.2"],
    begruendung: "Der allgemeine Verzeichnisdienst-Baustein wird um den produktspezifischen Baustein für Active Directory ergänzt. OpenLDAP wird nicht eingesetzt."
  },
  {
    id: "S1",
    kandidaten: ["SYS.1.1", "SYS.1.5", "SYS.1.3", "SYS.1.2.3"],
    loesung: ["SYS.1.1", "SYS.1.5"],
    begruendung: "Der Host ist ein Server (SYS.1.1) mit Virtualisierungsfunktion (SYS.1.5). Die Betriebssystem-Bausteine der Gäste gehören zu den VMs."
  },
  {
    id: "S2",
    kandidaten: ["SYS.1.1", "SYS.1.3", "APP.4.3", "SYS.1.5", "SYS.1.2.3"],
    loesung: ["SYS.1.1", "SYS.1.3", "APP.4.3"],
    begruendung: "Linux-Server mit relationaler Datenbank. SYS.1.5 gehört zum Host, nicht zur VM."
  },
  {
    id: "S3",
    kandidaten: ["SYS.1.1", "SYS.1.3", "SYS.1.2.3", "SYS.1.5"],
    loesung: ["SYS.1.1", "SYS.1.3"],
    begruendung: "Linux-Server. Der E-Mail-Baustein APP.5.3 ist bereits der Anwendung A2 zugeordnet."
  },
  {
    id: "S4",
    kandidaten: ["SYS.1.1", "SYS.1.2.3", "SYS.1.3", "SYS.1.5"],
    loesung: ["SYS.1.1", "SYS.1.2.3"],
    begruendung: "Windows Server als Domänencontroller."
  },
  {
    id: "N1",
    kandidaten: ["NET.3.2", "NET.3.3", "NET.2.1", "SYS.1.1"],
    loesung: ["NET.3.2", "NET.3.3"],
    begruendung: "Firewall-Appliance, die zugleich den VPN-Tunnel zum Dienstleister terminiert. Ein WLAN wird nicht betrieben."
  },
  {
    id: "C1",
    kandidaten: ["SYS.2.1", "SYS.2.2.3", "SYS.3.1", "SYS.2.3"],
    loesung: ["SYS.2.1", "SYS.2.2.3"],
    begruendung: "Stationäre Windows-Clients."
  },
  {
    id: "C2",
    kandidaten: ["SYS.2.1", "SYS.2.2.3", "SYS.3.1", "SYS.2.3"],
    loesung: ["SYS.2.1", "SYS.2.2.3"],
    begruendung: "Stationäre Windows-Clients – gleiche Bausteine wie C1, aber eigene Gruppe wegen des höheren Schutzbedarfs."
  },
  {
    id: "C3",
    kandidaten: ["SYS.2.1", "SYS.2.2.3", "SYS.3.1", "INF.9", "SYS.4.1"],
    loesung: ["SYS.2.1", "SYS.2.2.3", "SYS.3.1", "INF.9"],
    begruendung: "Windows-Notebooks: zusätzlich zum Client-Baustein der Laptop-Baustein und – wegen des Einsatzes unterwegs – der mobile Arbeitsplatz."
  },
  {
    id: "R1",
    kandidaten: ["INF.2", "INF.7", "INF.8"],
    loesung: ["INF.2"],
    begruendung: "Serverraum."
  },
  {
    id: "R2",
    kandidaten: ["INF.7", "INF.2", "INF.10"],
    loesung: ["INF.7"],
    begruendung: "Büroräume."
  },
  {
    id: "R3",
    kandidaten: ["INF.7", "INF.10", "INF.8"],
    loesung: ["INF.7"],
    begruendung: "Büroraum der Personalabteilung."
  }
];

/*
 * Station 7: IT-Grundschutz-Check
 * Anforderungen sinngemäß und gekürzt; Nummerierung vereinfacht (nicht die Kompendium-Kennungen).
 * status: "ja" | "teilweise" | "nein" | "entbehrlich"
 */
GS.fallbeispiel.check = [
  {
    id: "K01", baustein: "CON.3", ziel: "IV", typ: "Basis",
    anforderung: "Regelungen zur Datensicherung festlegen",
    interview: "IT-Leiter: „Wir haben ein schriftliches Datensicherungskonzept, zuletzt 2025 aktualisiert.“ Das Dokument liegt vor.",
    status: "ja",
    begruendung: "Konzept liegt vor und ist aktuell."
  },
  {
    id: "K02", baustein: "CON.3", ziel: "IV", typ: "Standard",
    anforderung: "Wiederherstellung regelmäßig testen",
    interview: "Administrator: „Die nächtliche Sicherung läuft zuverlässig. Eine Rücksicherung haben wir bisher noch nie ausprobiert.“",
    status: "nein",
    begruendung: "Ohne Wiederherstellungstest ist nicht nachgewiesen, dass die Sicherungen im Ernstfall nutzbar sind."
  },
  {
    id: "K03", baustein: "OPS.1.1.3", ziel: "IV", typ: "Basis",
    anforderung: "Sicherheitsupdates zeitnah einspielen",
    interview: "Administrator: „Windows-Clients patchen sich automatisch. Linux-Server und Firewall machen wir manuell, wenn Zeit ist – da sind wir teils Monate hinterher.“",
    status: "teilweise",
    begruendung: "Für die Clients erfüllt, für Server und Firewall nicht."
  },
  {
    id: "K04", baustein: "ORP.4", ziel: "IV", typ: "Basis",
    anforderung: "Benutzerkonten geregelt einrichten und entziehen",
    interview: "Personalleiterin: „Neue Konten beantragen wir per Formular. Bei Austritten informieren wir die IT – manchmal geht das aber unter.“ Stichprobe: zwei Konten Ausgeschiedener sind noch aktiv.",
    status: "teilweise",
    begruendung: "Der Einrichtungsprozess ist geregelt, der Entzug funktioniert nachweislich nicht zuverlässig."
  },
  {
    id: "K05", baustein: "ORP.4", ziel: "IV", typ: "Basis",
    anforderung: "Voreingestellte Passwörter ändern",
    interview: "Administrator: „Bei jeder Inbetriebnahme ändern wir die Standardpasswörter.“ Stichprobe an Firewall und Hypervisor bestätigt dies.",
    status: "ja",
    begruendung: "Aussage durch Stichprobe bestätigt."
  },
  {
    id: "K06", baustein: "SYS.1.5", ziel: "S1", typ: "Basis",
    anforderung: "Administrationsschnittstellen des Hypervisors vom übrigen Netz trennen",
    interview: "Administrator: „Die Managementoberfläche erreiche ich bequem von meinem Büro-PC aus, wie jeder andere im Büronetz auch.“",
    status: "nein",
    begruendung: "Die Administrationsschnittstelle ist aus dem allgemeinen Büronetz erreichbar."
  },
  {
    id: "K07", baustein: "SYS.1.5", ziel: "S1", typ: "Standard",
    anforderung: "Live-Migration virtueller Maschinen absichern",
    interview: "Administrator: „Wir haben nur einen einzigen Host. Live-Migration gibt es bei uns nicht.“",
    status: "entbehrlich",
    begruendung: "Die Funktion wird nicht genutzt. Die Begründung wird dokumentiert und bei einem zweiten Host neu bewertet."
  },
  {
    id: "K08", baustein: "NET.3.2", ziel: "N1", typ: "Basis",
    anforderung: "Restriktives Firewall-Regelwerk (alles verboten, was nicht erlaubt ist)",
    interview: "Administrator: „Standardmäßig ist alles gesperrt, jede Freigabe ist dokumentiert.“ Das Regelwerk wurde eingesehen.",
    status: "ja",
    begruendung: "Regelwerk eingesehen, Aussage bestätigt."
  },
  {
    id: "K09", baustein: "INF.2", ziel: "R1", typ: "Basis",
    anforderung: "Zutritt zum Serverraum regeln und nachvollziehen",
    interview: "Hausmeister: „Schlüssel haben ich und die drei Admins. Ein Schlüsselbuch führen wir nicht.“",
    status: "teilweise",
    begruendung: "Der Personenkreis ist eingeschränkt, die Schlüsselausgabe ist aber nicht dokumentiert."
  },
  {
    id: "K10", baustein: "APP.5.3", ziel: "A2", typ: "Basis",
    anforderung: "E-Mails auf Schadprogramme und Spam prüfen",
    interview: "Administrator: „Virenscanner und Spamfilter sind am Mailserver aktiv.“ Die Konfiguration wurde gezeigt.",
    status: "ja",
    begruendung: "Konfiguration eingesehen."
  },
  {
    id: "K11", baustein: "DER.2.1", ziel: "IV", typ: "Basis",
    anforderung: "Vorgehen bei Sicherheitsvorfällen festlegen",
    interview: "IT-Leiter: „Ein dokumentiertes Verfahren haben wir nicht. Wenn etwas passiert, entscheide ich das im Einzelfall.“",
    status: "nein",
    begruendung: "Es gibt kein festgelegtes Vorgehen."
  }
];
