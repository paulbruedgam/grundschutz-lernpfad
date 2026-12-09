/* Basis-Absicherung: Rahmenschritte Initiierung, Organisation, Dokumentation (Kap. 3–5) und Aufrechterhaltung (Kap. 10) */
window.GS = window.GS || {};
GS.module = GS.module || {};

(function () {
  var ui = GS.ui, R = GS.basisRahmen;

  function station(M, tabs, teilziele) {
    GS.module[M] = { render: function (root, tab) { ui.station(root, M, tabs, tab); }, teilziele: teilziele };
  }
  function items(arr) {
    return arr.map(function (x) { return { id: x.id, kennung: x.id, titel: x.titel, loesung: x.loesung, begruendung: x.begruendung }; });
  }
  function tabelle(kopf, zeilen) {
    return '<div class="table-wrap"><table class="table"><thead><tr>' + kopf.map(function (k) { return "<th>" + ui.esc(k) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      zeilen.map(function (z) { return "<tr>" + z.map(function (c) { return "<td>" + ui.esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
  }

  /* ---------- Station 1: Initiierung ---------- */
  station("basisInitiierung", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.basisInitiierung,
        '<section class="card hinweis"><h3>Ausgangslage im Fallbeispiel</h3><p>' + ui.esc(GS.basis.ausgangslage) + "</p></section>",
        { tab: "ersterfassung", text: "Weiter zur Übung" });
    } },
    { id: "ersterfassung", titel: "Übung 1: Ersterfassung", prog: "ersterfassung", render: function (el) {
      ui.einordnen(el, {
        key: "binit.ersterfassung", modul: "basisInitiierung", teilziel: "ersterfassung",
        hilfsmittel: ["Ausgehend von den wesentlichen Geschäftsprozessen werden erfasst: Geschäftsprozesse mit fachverantwortlicher Stelle, Anwendungen mit zugehörigem Prozess, IT-Systeme und sonstige Objekte mit Plattform und Aufstellungsort, wesentliche Räume mit höherem Sicherheitsniveau (z. B. Serverräume).", "Dazu eine rudimentäre Netzübersicht und die Markierung der Objekte, für die voraussichtlich mehr als „normal“ nötig ist.", "Nur wesentliche Objekte, ähnliche zu Gruppen zusammengefasst; die Schutzbedarfsfeststellung folgt erst später (BSI-Standard 200-2, Kap. 3.2.4)."],
        intro: "<h3>Übung 1: Was gehört in die Ersterfassung?</h3><p>Der ISB stellt mit den Fachbereichen die Ersterfassung zusammen. Sie soll schnell entstehen und als Entscheidungshilfe für die Vorgehensweise dienen. Was nimmt er auf?</p>",
        optionen: [{ k: "dazu", label: "gehört hinein" }, { k: "nicht", label: "gehört nicht hinein" }],
        items: items(R.ersterfassung)
      });
    } },
    { id: "kriterien", titel: "Übung 2: Passt die Basis?", prog: "kriterien", render: function (el) {
      ui.einordnen(el, {
        key: "binit.kriterien", modul: "basisInitiierung", teilziel: "kriterien",
        hilfsmittel: ["Die Basis-Absicherung ist empfehlenswert, wenn die Geschäftsprozesse kein deutlich erhöhtes Gefährdungspotenzial haben, das angestrebte Sicherheitsniveau normal ist, keine Assets mit existenzbedrohendem Schadenspotenzial vorhanden sind und kleinere Sicherheitsvorfälle toleriert werden können (BSI-Standard 200-2, Kap. 3.3.1).", "Sie ist ein Einstieg, besonders für Institutionen am Anfang des Sicherheitsprozesses; Ziel bleibt mittelfristig die Standard-Absicherung (Kap. 3.3)."],
        intro: "<h3>Übung 2: Passt die Basis-Absicherung zu Brandtwerk?</h3><p>Der ISB legt der Geschäftsführung die Ergebnisse der Ersterfassung vor. Spricht die jeweilige Feststellung für oder gegen die Basis-Absicherung?</p>",
        optionen: [{ k: "fuer", label: "spricht dafür" }, { k: "gegen", label: "spricht dagegen" }],
        items: items(R.kriterien)
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      el.innerHTML = '<section class="card"><h3>Managemententscheidung der Geschäftsführung</h3>' + tabelle(["Punkt", "Festlegung"], R.entscheidung) + "</section>" +
        '<div class="callout ok">Ein Kriterium trifft nicht zu: Es gibt Kronjuwelen. Die Geschäftsführung entscheidet sich trotzdem bewusst für die Basis-Absicherung als schnellen Einstieg in der Breite und legt die Kern-Absicherung als nächsten Schritt fest – so sieht es BSI-Standard 200-2, Kap. 3.3.1 als Weiterentwicklung vor.</div>' +
        '<section class="card"><h3>Leitlinie (Auszug)</h3><p>Die Leitlinie mit Stellenwert, Zielen, Strategie, Organisation und Zusage der Geschäftsführung wird verabschiedet und allen Beschäftigten bekannt gegeben. Die Strategie nennt den Weg: Basis-Absicherung, danach Kern-Absicherung für die Konstruktions- und Kalkulationsdaten, Ziel Standard-Absicherung.</p></section>';
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("basisInitiierung"), prog: "quiz" }
  ], ["ersterfassung", "kriterien", "quiz"]);

  /* ---------- Station 2: Organisation ---------- */
  station("basisOrganisation", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.basisOrganisation, null, { tab: "umfang", text: "Weiter zur Übung" });
    } },
    { id: "umfang", titel: "Übung 1: Wie viel Organisation?", prog: "umfang", render: function (el) {
      ui.einordnen(el, {
        key: "borg.umfang", modul: "basisOrganisation", teilziel: "umfang",
        hilfsmittel: ["Kap. 4.2: In kleinen Institutionen nimmt der ISB alle Aufgaben wahr, in mittelgroßen sind IS-Management-Team und ISB zusammengefasst, große Institutionen haben weitere Gremien und Bereichs-Sicherheitsbeauftragte.", "Kap. 4.4: Der ISB ist direkt der Leitung zugeordnet und braucht einen qualifizierten Vertreter.", "Kap. 4.8: Der IS-Koordinierungsausschuss ist keine Dauereinrichtung."],
        intro: "<h3>Übung 1: Was braucht Brandtwerk für den Einstieg?</h3><p>Brandtwerk hat 180 Beschäftigte an einem Standort. Welche Elemente der Sicherheitsorganisation werden von Anfang an gebraucht, welche später oder bei Bedarf, welche gar nicht?</p>",
        optionen: [{ k: "jetzt", label: "von Anfang an" }, { k: "spaeter", label: "später oder bei Bedarf" }, { k: "nicht", label: "für Brandtwerk nicht nötig" }],
        items: items(R.organisation)
      });
    } },
    { id: "aufgaben", titel: "Übung 2: Wer macht was?", prog: "aufgaben", render: function (el) {
      ui.einordnen(el, {
        key: "borg.aufgaben", modul: "basisOrganisation", teilziel: "aufgaben",
        hilfsmittel: ["Leitung: Entscheidungen über Vorgehensweise, Geltungsbereich und Ressourcen.", "ISB: steuert den Sicherheitsprozess, koordiniert Modellierung und Check, verfolgt die Realisierung und berichtet.", "Fachverantwortliche: kennen ihre Prozesse, geben Auskunft und tragen Maßnahmen in ihrem Bereich.", "IT-Betrieb: setzt technische Maßnahmen um."],
        intro: "<h3>Übung 2: Wer übernimmt welche Aufgabe in der Basis-Absicherung?</h3>",
        optionen: [{ k: "leitung", label: "Geschäftsführung" }, { k: "isb", label: "ISB" }, { k: "fach", label: "Fachverantwortliche" }, { k: "it", label: "IT-Betrieb" }],
        items: items(R.aufgaben)
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      el.innerHTML = '<section class="card"><h3>Sicherheitsorganisation für den Einstieg</h3>' +
        tabelle(["Rolle", "Besetzung", "Aufgaben in der Basis-Absicherung"], [
          ["Geschäftsführung", "Geschäftsführer", "Vorgehensweise, Geltungsbereich, Freigabe des Realisierungsplans und der Ressourcen"],
          ["ISB", "Mitarbeiter aus dem Qualitätsmanagement, Stabsstelle, ein Fünftel der Arbeitszeit", "Ersterfassung, Modellierung, Check und Realisierung steuern, berichten"],
          ["Vertretung des ISB", "Datenschutzbeauftragte", "Vertretung, Schnittstelle Datenschutz"],
          ["Fachverantwortliche", "Vertriebsleitung (GP1), Personalleitung (GP2)", "Auskunft im Check, Maßnahmen im eigenen Bereich"],
          ["IT-Betrieb", "IT-Leitung und Administration", "Technische Maßnahmen umsetzen"]
        ]) + "</section>" +
        '<div class="callout ok">Das IS-Management-Team und ein Koordinierungsausschuss folgen, wenn die Kern-Absicherung als größeres Projekt startet.</div>';
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("basisOrganisation"), prog: "quiz" }
  ], ["umfang", "aufgaben", "quiz"]);

  /* ---------- Station 3: Dokumentation ---------- */
  station("basisDokumentation", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.basisDokumentation, null, { tab: "dokumente", text: "Weiter zur Übung" });
    } },
    { id: "dokumente", titel: "Übung 1: Welche Dokumente?", prog: "dokumente", render: function (el) {
      ui.einordnen(el, {
        key: "bdok.dokumente", modul: "basisDokumentation", teilziel: "dokumente",
        hilfsmittel: ["Basis-Absicherung (BSI-Standard 200-2, Kap. 6): Geltungsbereich, Modellierung, IT-Grundschutz-Check der Basis-Anforderungen, Realisierung – auf Grundlage der Ersterfassung.", "Strukturanalyse, Schutzbedarfsfeststellung und Risikoanalyse gehören zur Standard-Absicherung, die Risikoanalyse auch zur Kern-Absicherung."],
        intro: "<h3>Übung 1: Welche Dokumente entstehen in der Basis-Absicherung?</h3><p>Der ISB plant die Dokumentation. Was entsteht schon jetzt, was erst in der Kern- oder Standard-Absicherung?</p>",
        optionen: [{ k: "basis", label: "in der Basis-Absicherung" }, { k: "spaeter", label: "erst in Kern- oder Standard-Absicherung" }],
        items: items(R.dokumente)
      });
    } },
    { id: "bericht", titel: "Übung 2: Bericht", prog: "bericht", render: function (el) {
      ui.einordnen(el, {
        key: "bdok.bericht", modul: "basisDokumentation", teilziel: "bericht",
        hilfsmittel: ["Berichte an die Leitung (Kap. 5.2.1): Status und Umsetzungsgrad, Ergebnisse von Prüfungen, Vorfälle, Fortschritt und Entscheidungsbedarf – kurz und verdichtet.", "Arbeitsunterlagen und technische Einzelheiten bleiben in der Fachdokumentation."],
        intro: "<h3>Übung 2: Was gehört in den Bericht an die Geschäftsführung?</h3><p>Nach dem IT-Grundschutz-Check berichtet der ISB der Geschäftsführung.</p>",
        optionen: [{ k: "bericht", label: "Bericht an die Leitung" }, { k: "technik", label: "Fach- und Arbeitsdokumentation" }],
        items: items(R.bericht)
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      el.innerHTML = '<section class="card"><h3>Dokumentation der Basis-Absicherung</h3>' +
        tabelle(["Dokument", "Station", "Einstufung"], [
          ["Leitlinie", "1 Initiierung", "intern"],
          ["Ersterfassung mit Netzübersicht", "1 Initiierung", "vertraulich"],
          ["Geltungsbereich mit Schnittstellen", "4 Geltungsbereich", "intern"],
          ["Modellierung mit R1–R3", "5 Auswahl und Priorisierung", "vertraulich"],
          ["Check-Tabelle", "6 IT-Grundschutz-Check", "vertraulich"],
          ["Realisierungsplan", "7 Realisierung", "vertraulich"],
          ["Bericht an die Geschäftsführung", "nach 6 und 7, dann regelmäßig", "vertraulich"]
        ]) + "</section>" +
        '<div class="callout ok">Check-Tabelle und Realisierungsplan zeigen Schwachstellen und werden deshalb als vertraulich eingestuft. Die Gliederung ist so angelegt, dass die Standard-Anforderungen später ergänzt werden können.</div>';
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("basisDokumentation"), prog: "quiz" }
  ], ["dokumente", "bericht", "quiz"]);

  /* ---------- Station 8: Aufrechterhaltung ---------- */
  station("basisAufrechterhaltung", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.basisAufrechterhaltung, null, { tab: "pruefung", text: "Weiter zur Übung" });
    } },
    { id: "pruefung", titel: "Übung: Kennzahlen und Prüfungen", prog: "pruefung", render: function (el) {
      ui.einordnen(el, {
        key: "bauf.pruefung", modul: "basisAufrechterhaltung", teilziel: "pruefung",
        hilfsmittel: ["Gute Kennzahlen sind messbar, aussagekräftig für die Zielerreichung und möglichst automatisiert erhebbar (BSI-Standard 200-2, Kap. 10.1.1).", "Prüfungen sollen nicht von denen durchgeführt werden, die die Vorgaben entwickelt oder die Maßnahmen umgesetzt haben."],
        intro: "<h3>Übung: Taugt das als Kennzahl oder Prüfung?</h3><p>Der ISB bereitet die erste Bewertung der Basis-Absicherung durch die Geschäftsführung vor.</p>",
        optionen: [{ k: "geeignet", label: "geeignet" }, { k: "ungeeignet", label: "ungeeignet" }],
        items: items(R.pruefung)
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      el.innerHTML = '<section class="card"><h3>Messplan der Basis-Absicherung</h3>' + tabelle(["Was", "Wer", "Wann"], R.messplan) + "</section>" +
        '<div class="callout ok">Die Geschäftsführung bewertet die Ergebnisse und entscheidet über den nächsten Schritt – weiter in Station 9.</div>';
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("basisAufrechterhaltung"), prog: "quiz" }
  ], ["pruefung", "quiz"]);
})();
