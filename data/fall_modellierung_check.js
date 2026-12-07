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
    loesung: ["APP.5.3", "APP.6"],
    begruendung: "Der Mailserver läuft unter Linux und ist kein Exchange – daher der allgemeine E-Mail-Baustein. APP.6 Allgemeine Software ist laut Kompendium grundsätzlich auf jede Software anzuwenden, also zusätzlich."
  },
  {
    id: "A3",
    kandidaten: ["APP.6", "APP.4.3", "APP.3.1"],
    loesung: ["APP.6"],
    begruendung: "Auch für die Lohnbuchhaltung gibt es keinen spezifischen Baustein (APP.6). Die Auslagerung an den Dienstleister ist über OPS.2.3 beim Informationsverbund abgebildet."
  },
  {
    id: "A4",
    kandidaten: ["APP.2.1", "APP.2.2", "APP.2.3", "APP.6"],
    loesung: ["APP.2.1", "APP.2.2", "APP.6"],
    begruendung: "Der allgemeine Verzeichnisdienst-Baustein wird um den produktspezifischen Baustein für Active Directory ergänzt; APP.6 gilt grundsätzlich für jede Software. OpenLDAP wird nicht eingesetzt."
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
    loesung: ["SYS.2.1", "SYS.2.2.3", "SYS.3.1"],
    begruendung: "Windows-Notebooks: zusätzlich zu den Client-Bausteinen der Laptop-Baustein (SYS.3.1 gilt für alle Laptops). INF.9 gehört nicht hierher: Das Kompendium wendet ihn auf Räume an, die als mobiler Arbeitsplatz genutzt werden – siehe R4."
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
  },
  {
    id: "R4",
    kandidaten: ["INF.9", "INF.8", "INF.7"],
    loesung: ["INF.9"],
    begruendung: "INF.9 ist laut Kompendium auf alle Räume anzuwenden, die häufig als mobiler Arbeitsplatz genutzt werden. Häuslicher Arbeitsplatz (INF.8) ist im Fallbeispiel nicht vorgesehen."
  }
];

/*
 * Station 7: IT-Grundschutz-Check
 * id = Anforderungskennung, titel = Anforderungstitel und typ jeweils nach IT-Grundschutz-Kompendium Edition 2023.
 * aspekt = der im Interview geprüfte Kern der Anforderung (sinngemäß, gekürzt).
 * status: "ja" | "teilweise" | "nein" | "entbehrlich"
 */
GS.fallbeispiel.check = [
  {
    id: "CON.3.A6", baustein: "CON.3", ziel: "IV", typ: "Standard",
    titel: "Entwicklung eines Datensicherungskonzepts",
    aspekt: "Ein Datensicherungskonzept ist erstellt und aktuell.",
    interview: "IT-Leiter: „Wir haben ein schriftliches Datensicherungskonzept, zuletzt 2025 aktualisiert.“ Das Dokument liegt vor und enthält Verfahren, Zuständigkeiten und Sicherungspläne.",
    status: "ja",
    begruendung: "Konzept liegt vor und ist aktuell."
  },
  {
    id: "CON.3.A15", baustein: "CON.3", ziel: "IV", typ: "Basis",
    titel: "Regelmäßiges Testen der Datensicherungen",
    aspekt: "Es wird regelmäßig getestet, ob sich gesicherte Daten einwandfrei und in angemessener Zeit zurückspielen lassen.",
    interview: "Administrator: „Die nächtliche Sicherung läuft zuverlässig. Eine Rücksicherung haben wir bisher noch nie ausprobiert.“",
    status: "nein",
    begruendung: "Ohne Wiederherstellungstest ist nicht nachgewiesen, dass die Sicherungen im Ernstfall nutzbar sind."
  },
  {
    id: "OPS.1.1.3.A15", baustein: "OPS.1.1.3", ziel: "IV", typ: "Basis",
    titel: "Regelmäßige Aktualisierung von IT-Systemen und Software",
    aspekt: "Patches werden zeitnah nach Veröffentlichung bewertet, priorisiert und eingespielt.",
    interview: "Administrator: „Windows-Clients patchen sich automatisch. Linux-Server und Firewall machen wir manuell, wenn Zeit ist – da sind wir teils Monate hinterher.“",
    status: "teilweise",
    begruendung: "Für die Clients erfüllt, für Server und Firewall nicht."
  },
  {
    id: "ORP.4.A1", baustein: "ORP.4", ziel: "IV", typ: "Basis",
    titel: "Regelung für die Einrichtung und Löschung von Benutzenden und Benutzendengruppen",
    aspekt: "Es ist geregelt, wie Benutzerkennungen eingerichtet und gelöscht werden.",
    interview: "Personalleiterin: „Neue Konten beantragen wir per Formular. Bei Austritten informieren wir die IT – manchmal geht das aber unter.“ Stichprobe: zwei Konten Ausgeschiedener sind noch aktiv.",
    status: "teilweise",
    begruendung: "Der Einrichtungsprozess ist geregelt, die Löschung funktioniert nachweislich nicht zuverlässig."
  },
  {
    id: "ORP.4.A23", baustein: "ORP.4", ziel: "IV", typ: "Basis",
    titel: "Regelung für passwortverarbeitende Anwendungen und IT-Systeme",
    aspekt: "Standardpasswörter werden durch starke Passwörter ersetzt, vordefinierte Kennungen geändert.",
    interview: "Administrator: „Bei jeder Inbetriebnahme ändern wir die Standardpasswörter und benennen die Admin-Konten um.“ Stichprobe an Firewall und Hypervisor bestätigt dies.",
    status: "ja",
    begruendung: "Aussage durch Stichprobe bestätigt. Im echten Check sind auch die übrigen Teile der Anforderung zu prüfen."
  },
  {
    id: "SYS.1.5.A5", baustein: "SYS.1.5", ziel: "S1", typ: "Basis",
    titel: "Schutz der Administrationsschnittstellen",
    aspekt: "Die Administrationszugänge des Hypervisors sind eingeschränkt und aus nicht vertrauenswürdigen Netzen nicht erreichbar.",
    interview: "Administrator: „Die Managementoberfläche erreiche ich bequem von meinem Büro-PC aus, wie jeder andere im Büronetz auch.“",
    status: "nein",
    begruendung: "Die Administrationsschnittstelle ist aus dem allgemeinen Büronetz erreichbar."
  },
  {
    id: "CON.3.A9", baustein: "CON.3", ziel: "IV", typ: "Standard",
    titel: "Voraussetzungen für die Online-Datensicherung",
    aspekt: "Wird ein Online-Speicher für die Datensicherung genutzt, sind Vertrag, Speicherort und Dienstgüte geregelt.",
    interview: "IT-Leiter: „Unsere Sicherungen bleiben im Haus, die Sicherungsmedien lagern im Tresor der Buchhaltung. Einen Online-Speicher nutzen wir nicht und planen das auch nicht.“",
    status: "entbehrlich",
    begruendung: "Es wird kein Online-Speicher genutzt. Die Begründung wird dokumentiert und bei einer Änderung des Sicherungsverfahrens neu bewertet."
  },
  {
    id: "NET.3.2.A2", baustein: "NET.3.2", ziel: "N1", typ: "Basis",
    titel: "Festlegen der Firewall-Regeln",
    aspekt: "Eindeutige Regeln legen die zugelassenen Verbindungen fest; alle anderen werden unterbunden (Allowlist).",
    interview: "Administrator: „Standardmäßig ist alles gesperrt, jede Freigabe ist dokumentiert.“ Das Regelwerk wurde eingesehen.",
    status: "ja",
    begruendung: "Regelwerk eingesehen, Aussage bestätigt."
  },
  {
    id: "INF.2.A6", baustein: "INF.2", ziel: "R1", typ: "Basis",
    titel: "Zutrittskontrolle",
    aspekt: "Der Zutritt zum Serverraum ist kontrolliert, Zutrittsrechte sind geregelt vergeben und jeder Zutritt wird erfasst.",
    interview: "Hausmeister: „Schlüssel haben ich und die drei Admins. Ein Schlüsselbuch führen wir nicht.“",
    status: "teilweise",
    begruendung: "Der Personenkreis ist eingeschränkt, Schlüsselausgabe und Zutritte werden aber nicht erfasst."
  },
  {
    id: "APP.5.3.A4", baustein: "APP.5.3", ziel: "A2", typ: "Basis",
    titel: "Spam- und Virenschutz auf dem E-Mail-Server",
    aspekt: "Ein- und ausgehende E-Mails werden auf Spam und Schadcode geprüft; der Umgang mit nicht prüfbaren verschlüsselten E-Mails ist festgelegt.",
    interview: "Administrator: „Virenscanner und Spamfilter sind am Mailserver aktiv, für ein- und ausgehende Mails. Verschlüsselte Anhänge, die der Scanner nicht öffnen kann, landen in Quarantäne.“ Die Konfiguration wurde gezeigt.",
    status: "ja",
    begruendung: "Konfiguration eingesehen, beide Teile der Anforderung sind erfüllt."
  },
  {
    id: "DER.2.1.A2", baustein: "DER.2.1", ziel: "IV", typ: "Basis",
    titel: "Erstellung einer Richtlinie zur Behandlung von Sicherheitsvorfällen",
    aspekt: "Eine Richtlinie regelt Zweck, Ziel und Vorgehen bei Sicherheitsvorfällen.",
    interview: "IT-Leiter: „Ein dokumentiertes Verfahren haben wir nicht. Wenn etwas passiert, entscheide ich das im Einzelfall.“",
    status: "nein",
    begruendung: "Es gibt keine Richtlinie und kein festgelegtes Vorgehen."
  }
];
