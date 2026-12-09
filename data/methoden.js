/*
 * Vorgehensweisen (Methoden) des Lernpfads.
 * Jede Methode hat eigene Stationen, eine eigene Prozessleiste und einen eigenen Lernstand.
 * Routing: #/<methode>/station/<station>/<tab>
 * Texte sind eigene Zusammenfassungen, keine Zitate.
 */
window.GS = window.GS || {};

GS.methoden = [
  {
    id: "standard",
    titel: "Standard-Absicherung",
    standard: "BSI-Standard 200-2",
    quelle: "BSI-Standard 200-2, Kap. 3–5 und 8–10, Risikoanalyse nach BSI-Standard 200-3",
    status: "verfuegbar",
    kurz: "Umfassender Schutz aller Prozesse und Bereiche des Informationsverbunds – die Vorgehensweise für ein vollständiges Sicherheitskonzept.",
    prozess: GS.prozess,
    stationen: GS.stationen
  },
  {
    id: "basis",
    titel: "Basis-Absicherung",
    standard: "BSI-Standard 200-2",
    quelle: "BSI-Standard 200-2, Kap. 3–6 und 10",
    status: "verfuegbar",
    kurz: "Einstieg ohne Strukturanalyse und Schutzbedarfsfeststellung: nur die Basis-Anforderungen – schnelle Erstabsicherung in der Breite.",
    prozess: GS.basis.prozess,
    stationen: GS.basis.stationen
  },
  {
    id: "kern",
    titel: "Kern-Absicherung",
    standard: "BSI-Standard 200-2",
    quelle: "BSI-Standard 200-2, Kap. 3–5, 7 und 10",
    status: "verfuegbar",
    kurz: "Konzentration auf die besonders gefährdeten Geschäftsprozesse und Informationen („Kronjuwelen“) in einem kleinen, abgeschotteten Bereich – Schutz in der Tiefe.",
    prozess: GS.kern.prozess,
    stationen: GS.kern.stationen
  },
  {
    id: "gspp",
    titel: "Grundschutz++",
    standard: "BSI-Standard 300-1",
    quelle: "BSI-Standard 300-1 (Methodik Grundschutz++, Version 1.0)",
    status: "verfuegbar",
    kurz: "Die neue Methodik im PDCA-Zyklus mit den Prozessschritten PS1–PS5, Zielobjektkategorien und Anwenderkatalog – am selben Fallbeispiel.",
    prozess: GS.gspp.prozess,
    stationen: GS.gspp.stationen
  },
  {
    id: "bcm",
    titel: "Business Continuity Management",
    standard: "BSI-Standard 200-4",
    quelle: "BSI-Standard 200-4 (Business Continuity Management)",
    status: "verfuegbar",
    kurz: "Notfallvorsorge und -bewältigung für zeitkritische Geschäftsprozesse: Initiierung, BAO, Business-Impact-Analyse, Strategien, Pläne, Übungen – am selben Fallbeispiel.",
    prozess: GS.bcm.prozess,
    stationen: GS.bcm.stationen
  }
];
