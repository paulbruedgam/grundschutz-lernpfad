/*
 * Auszug aus dem IT-Grundschutz-Kompendium (Bausteinkennungen und -titel, abgeglichen mit Edition 2023,
 * Prüfung: node tools/check-kompendium.js <Volltext des Kompendiums>).
 * Nur Kennung, Titel und Schicht – keine Anforderungstexte.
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
  { id: "ISMS.1", titel: "Sicherheitsmanagement" },
  { id: "ORP.1", titel: "Organisation" },
  { id: "ORP.2", titel: "Personal" },
  { id: "ORP.3", titel: "Sensibilisierung und Schulung zur Informationssicherheit" },
  { id: "ORP.4", titel: "Identitäts- und Berechtigungsmanagement" },
  { id: "CON.2", titel: "Datenschutz" },
  { id: "CON.3", titel: "Datensicherungskonzept" },
  { id: "CON.8", titel: "Software-Entwicklung" },
  { id: "OPS.1.1.3", titel: "Patch- und Änderungsmanagement" },
  { id: "OPS.1.1.4", titel: "Schutz vor Schadprogrammen" },
  { id: "OPS.2.2", titel: "Cloud-Nutzung" },
  { id: "OPS.2.3", titel: "Nutzung von Outsourcing" },
  { id: "DER.2.1", titel: "Behandlung von Sicherheitsvorfällen" },
  { id: "APP.2.1", titel: "Allgemeiner Verzeichnisdienst" },
  { id: "APP.2.2", titel: "Active Directory Domain Services" },
  { id: "APP.2.3", titel: "OpenLDAP" },
  { id: "APP.3.1", titel: "Webanwendungen und Webservices" },
  { id: "APP.4.3", titel: "Relationale Datenbanken" },
  { id: "APP.5.2", titel: "Microsoft Exchange und Outlook" },
  { id: "APP.5.3", titel: "Allgemeiner E-Mail-Client und -Server" },
  { id: "APP.6", titel: "Allgemeine Software" },
  { id: "SYS.1.1", titel: "Allgemeiner Server" },
  { id: "SYS.1.2.3", titel: "Windows Server" },
  { id: "SYS.1.3", titel: "Server unter Linux und Unix" },
  { id: "SYS.1.5", titel: "Virtualisierung" },
  { id: "SYS.2.1", titel: "Allgemeiner Client" },
  { id: "SYS.2.2.3", titel: "Clients unter Windows" },
  { id: "SYS.2.3", titel: "Clients unter Linux und Unix" },
  { id: "SYS.3.1", titel: "Laptops" },
  { id: "SYS.4.1", titel: "Drucker, Kopierer und Multifunktionsgeräte" },
  { id: "IND.1", titel: "Prozessleit- und Automatisierungstechnik" },
  { id: "NET.1.1", titel: "Netzarchitektur und -design" },
  { id: "NET.2.1", titel: "WLAN-Betrieb" },
  { id: "NET.3.2", titel: "Firewall" },
  { id: "NET.3.3", titel: "VPN" },
  { id: "INF.1", titel: "Allgemeines Gebäude" },
  { id: "INF.2", titel: "Rechenzentrum sowie Serverraum" },
  { id: "INF.7", titel: "Büroarbeitsplatz" },
  { id: "INF.8", titel: "Häuslicher Arbeitsplatz" },
  { id: "INF.9", titel: "Mobiler Arbeitsplatz" },
  { id: "INF.10", titel: "Besprechungs-, Veranstaltungs- und Schulungsräume" }
];

GS.schichtVon = function (bid) { return bid.split(".")[0]; };
