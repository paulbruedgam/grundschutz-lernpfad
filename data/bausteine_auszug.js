/*
 * Auszug aus dem IT-Grundschutz-Kompendium (Bausteinkennungen und -titel, abgeglichen mit Edition 2023,
 * Prüfung: node tools/check-kompendium.js <Volltext des Kompendiums>).
 * Nur Kennung, Titel und Umsetzungsreihenfolge (r: R1/R2/R3 laut Modellierungstabelle des Kompendiums) –
 * keine Anforderungstexte.
 */
window.GS = window.GS || {};

GS.schichten = {
  ISMS: { name: "Sicherheitsmanagement", art: "Prozess" },
  ORP: { name: "Organisation und Personal", art: "Prozess" },
  CON: { name: "Konzepte und Vorgehensweisen", art: "Prozess" },
  OPS: { name: "Betrieb", art: "Prozess" },
  DER: { name: "Detektion und Reaktion", art: "Prozess" },
  APP: { name: "Anwendungen", art: "System" },
  SYS: { name: "IT-Systeme", art: "System" },
  IND: { name: "Industrielle IT", art: "System" },
  NET: { name: "Netze und Kommunikation", art: "System" },
  INF: { name: "Infrastruktur", art: "System" }
};

GS.bausteine = [
  { id: "ISMS.1", titel: "Sicherheitsmanagement", r: "R1" },
  { id: "ORP.1", titel: "Organisation", r: "R1" },
  { id: "ORP.2", titel: "Personal", r: "R1" },
  { id: "ORP.3", titel: "Sensibilisierung und Schulung zur Informationssicherheit", r: "R1" },
  { id: "ORP.4", titel: "Identitäts- und Berechtigungsmanagement", r: "R1" },
  { id: "CON.1", titel: "Kryptokonzept", r: "R3" },
  { id: "CON.2", titel: "Datenschutz", r: "R2" },
  { id: "CON.3", titel: "Datensicherungskonzept", r: "R1" },
  { id: "CON.6", titel: "Löschen und Vernichten", r: "R1" },
  { id: "CON.8", titel: "Software-Entwicklung", r: "R3" },
  { id: "CON.9", titel: "Informationsaustausch", r: "R3" },
  { id: "OPS.1.1.2", titel: "Ordnungsgemäße IT-Administration", r: "R1" },
  { id: "OPS.1.1.3", titel: "Patch- und Änderungsmanagement", r: "R1" },
  { id: "OPS.1.1.4", titel: "Schutz vor Schadprogrammen", r: "R1" },
  { id: "OPS.1.1.5", titel: "Protokollierung", r: "R1" },
  { id: "OPS.1.2.5", titel: "Fernwartung", r: "R3" },
  { id: "OPS.2.2", titel: "Cloud-Nutzung", r: "R2" },
  { id: "OPS.2.3", titel: "Nutzung von Outsourcing", r: "R2" },
  { id: "DER.2.1", titel: "Behandlung von Sicherheitsvorfällen", r: "R1" },
  { id: "APP.2.1", titel: "Allgemeiner Verzeichnisdienst", r: "R2" },
  { id: "APP.2.2", titel: "Active Directory Domain Services", r: "R2" },
  { id: "APP.2.3", titel: "OpenLDAP", r: "R2" },
  { id: "APP.3.1", titel: "Webanwendungen und Webservices", r: "R2" },
  { id: "APP.4.3", titel: "Relationale Datenbanken", r: "R2" },
  { id: "APP.5.2", titel: "Microsoft Exchange und Outlook", r: "R2" },
  { id: "APP.5.3", titel: "Allgemeiner E-Mail-Client und -Server", r: "R2" },
  { id: "APP.6", titel: "Allgemeine Software", r: "R2" },
  { id: "APP.7", titel: "Entwicklung von Individualsoftware", r: "R3" },
  { id: "SYS.1.1", titel: "Allgemeiner Server", r: "R2" },
  { id: "SYS.1.2.3", titel: "Windows Server", r: "R2" },
  { id: "SYS.1.3", titel: "Server unter Linux und Unix", r: "R2" },
  { id: "SYS.1.5", titel: "Virtualisierung", r: "R2" },
  { id: "SYS.2.1", titel: "Allgemeiner Client", r: "R2" },
  { id: "SYS.2.2.3", titel: "Clients unter Windows", r: "R2" },
  { id: "SYS.2.3", titel: "Clients unter Linux und Unix", r: "R2" },
  { id: "SYS.3.1", titel: "Laptops", r: "R2" },
  { id: "SYS.4.1", titel: "Drucker, Kopierer und Multifunktionsgeräte", r: "R2" },
  { id: "IND.1", titel: "Prozessleit- und Automatisierungstechnik", r: "R2" },
  { id: "NET.1.1", titel: "Netzarchitektur und -design", r: "R2" },
  { id: "NET.2.1", titel: "WLAN-Betrieb", r: "R2" },
  { id: "NET.3.1", titel: "Router und Switches", r: "R2" },
  { id: "NET.3.2", titel: "Firewall", r: "R2" },
  { id: "NET.3.3", titel: "VPN", r: "R2" },
  { id: "INF.1", titel: "Allgemeines Gebäude", r: "R2" },
  { id: "INF.2", titel: "Rechenzentrum sowie Serverraum", r: "R2" },
  { id: "INF.7", titel: "Büroarbeitsplatz", r: "R2" },
  { id: "INF.8", titel: "Häuslicher Arbeitsplatz", r: "R2" },
  { id: "INF.9", titel: "Mobiler Arbeitsplatz", r: "R2" },
  { id: "INF.10", titel: "Besprechungs-, Veranstaltungs- und Schulungsräume", r: "R2" },
  { id: "INF.12", titel: "Verkabelung", r: "R2" }
];

GS.schichtVon = function (bid) { return bid.split(".")[0]; };
