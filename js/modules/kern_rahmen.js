/* Kern-Absicherung: Rahmenschritte Initiierung, Organisation, Dokumentation (Kap. 3–5) und Aufrechterhaltung (Kap. 7.9, 10) */
window.GS = window.GS || {};
GS.module = GS.module || {};

(function () {
  var ui = GS.ui, R = GS.kernRahmen;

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
  station("kernInitiierung", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.kernInitiierung,
        '<section class="card hinweis"><h3>Ausgangslage im Fallbeispiel</h3><p>' + ui.esc(GS.kern.ausgangslage) + "</p></section>",
        { tab: "bestand", text: "Weiter zur Übung" });
    } },
    { id: "bestand", titel: "Übung 1: Was ist schon da?", prog: "bestand", render: function (el) {
      ui.einordnen(el, {
        key: "kinit.bestand", modul: "kernInitiierung", teilziel: "bestand",
        hilfsmittel: ["Die Vorgehensweisen bauen aufeinander auf: Ergebnisse der Basis-Absicherung bleiben gültig und werden ergänzt.", "Die Wahl der Vorgehensweise mit Geltungsbereich und Ressourcen ist eine Managemententscheidung (BSI-Standard 200-2, Kap. 3.3.5).", "Die Ersterfassung nennt die wesentlichen Objekte und markiert, wo ein höheres Sicherheitsniveau nötig ist (Kap. 3.2.4)."],
        intro: "<h3>Übung 1: Was bringt Brandtwerk aus der Basis-Absicherung mit?</h3><p>Der ISB bereitet den Start der Kern-Absicherung vor. Was wird unverändert übernommen, was angepasst, was neu erstellt?</p>",
        optionen: [{ k: "uebernehmen", label: "übernehmen" }, { k: "anpassen", label: "anpassen" }, { k: "neu", label: "neu erstellen" }],
        items: items(R.vorhanden)
      });
    } },
    { id: "aussagen", titel: "Übung 2: Passt die Kern-Absicherung?", prog: "aussagen", render: function (el) {
      ui.einordnen(el, {
        key: "kinit.aussagen", modul: "kernInitiierung", teilziel: "aussagen",
        hilfsmittel: ["Kriterien der Kern-Absicherung (Kap. 3.3.2): überschaubarer Anteil an Geschäftsprozessen mit deutlich erhöhtem Schutzbedarf, zügig identifizierbar und abgrenzbar; eindeutig benennbare Kronjuwelen; kleinere Vorfälle tragbar.", "Kap. 7.1: Die Kern-Absicherung ist Teil des Sicherheitsprozesses und die Basis für ein umfangreicheres Sicherheitskonzept nach der Standard-Absicherung.", "Kap. 7.2: Viele kleine Schritte ohne hohe Anfangsinvestitionen sind oft erfolgversprechender."],
        intro: "<h3>Übung 2: Aussagen zur Entscheidung für die Kern-Absicherung</h3><p>In der Geschäftsführung wird über die Kern-Absicherung diskutiert. Welche Aussagen treffen zu?</p>",
        optionen: [{ k: "richtig", label: "trifft zu" }, { k: "falsch", label: "trifft nicht zu" }],
        items: items(R.aussagen)
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      el.innerHTML = '<section class="card"><h3>Managemententscheidung für die Kern-Absicherung</h3>' + tabelle(["Punkt", "Festlegung"], R.entscheidung) + "</section>" +
        '<div class="callout ok">Leitlinie und Ergebnisse der Basis-Absicherung gelten weiter. Die Ersterfassung wird um die Speicherorte und Wege der Konstruktions- und Kalkulationsdaten ergänzt.</div>';
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("kernInitiierung"), prog: "quiz" }
  ], ["bestand", "aussagen", "quiz"]);

  /* ---------- Station 2: Organisation ---------- */
  station("kernOrganisation", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.kernOrganisation, null, { tab: "projekt", text: "Weiter zur Übung" });
    } },
    { id: "projekt", titel: "Übung 1: Projektorganisation", prog: "projekt", render: function (el) {
      ui.einordnen(el, {
        key: "korg.projekt", modul: "kernOrganisation", teilziel: "projekt",
        hilfsmittel: ["Kap. 4.5: Das IS-Management-Team unterstützt den ISB und koordiniert übergreifende Maßnahmen.", "Kap. 4.8: Der IS-Koordinierungsausschuss wird bei Bedarf einberufen, etwa für größere Projekte.", "Kap. 7.8: Für die Risikoanalyse ist fachkundiges externes Personal häufig sinnvoll.", "Umsetzende und Prüfende sollen getrennt sein."],
        intro: "<h3>Übung 1: Wie organisiert Brandtwerk das Kern-Projekt?</h3><p>Die Organisation der Basis-Absicherung war schlank. Welche Vorschläge für das Kern-Projekt sind sinnvoll?</p>",
        optionen: [{ k: "sinnvoll", label: "sinnvoll" }, { k: "nicht", label: "nicht sinnvoll" }],
        items: items(R.organisation)
      });
    } },
    { id: "aufgaben", titel: "Übung 2: Wer macht was?", prog: "aufgaben", render: function (el) {
      ui.einordnen(el, {
        key: "korg.aufgaben", modul: "kernOrganisation", teilziel: "aufgaben",
        hilfsmittel: ["Geschäftsführung: Kronjuwelen, Ressourcen, Restrisiken.", "ISB: steuert und berichtet.", "Konstruktionsleitung: fachliche Verantwortung für die Kronjuwelen.", "IT-Betrieb: technische Maßnahmen.", "Externe Fachleute: methodische Unterstützung, etwa bei der Risikoanalyse."],
        intro: "<h3>Übung 2: Wer übernimmt welche Aufgabe im Kern-Projekt?</h3>",
        optionen: [{ k: "leitung", label: "Geschäftsführung" }, { k: "isb", label: "ISB" }, { k: "fach", label: "Konstruktionsleitung" }, { k: "it", label: "IT-Betrieb" }, { k: "extern", label: "externe Fachleute" }],
        items: items(R.aufgaben)
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      el.innerHTML = '<section class="card"><h3>Organisation des Kern-Projekts</h3>' +
        tabelle(["Rolle oder Gremium", "Besetzung", "Aufgabe im Kern-Projekt"], [
          ["Geschäftsführung", "Geschäftsführer", "Kronjuwelen festlegen, Ressourcen, Restrisiken übernehmen"],
          ["ISB", "Stabsstelle, für die Projektdauer mit höherem Zeitanteil", "Projekt steuern, berichten"],
          ["IS-Management-Team", "ISB, IT-Leitung, Datenschutzbeauftragte, Personalleitung", "Maßnahmen koordinieren, Kontrollaufgaben"],
          ["IS-Koordinierungsausschuss", "Geschäftsführung, IS-Management-Team, Konstruktionsleitung", "Für die Projektdauer: Abstimmung zwischen Leitung, Fachbereich und Team"],
          ["Konstruktionsleitung", "Leiterin Konstruktion", "Fachverantwortung für die Kronjuwelen, Maßnahme M7"],
          ["Externe Fachleute", "Beratung, befristet", "Risikoanalyse methodisch begleiten"]
        ]) + "</section>";
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("kernOrganisation"), prog: "quiz" }
  ], ["projekt", "aufgaben", "quiz"]);

  /* ---------- Station 3: Dokumentation ---------- */
  station("kernDokumentation", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.kernDokumentation, null, { tab: "dokumente", text: "Weiter zur Übung" });
    } },
    { id: "dokumente", titel: "Übung 1: Welche Dokumente?", prog: "dokumente", render: function (el) {
      ui.einordnen(el, {
        key: "kdok.dokumente", modul: "kernDokumentation", teilziel: "dokumente",
        hilfsmittel: ["Kern-Absicherung (BSI-Standard 200-2, Kap. 7): Geltungsbereich, Kronjuwelen, Strukturanalyse, Schutzbedarfsfeststellung, Modellierung, Check und Risikoanalyse – für den eingeschränkten Verbund.", "Die Ergebnisse der Basis-Absicherung bleiben gültig.", "Der gesamte Informationsverbund wird erst in der Standard-Absicherung analysiert."],
        intro: "<h3>Übung 1: Welche Dokumente kommen mit der Kern-Absicherung hinzu?</h3>",
        optionen: [{ k: "neu", label: "neu in der Kern-Absicherung" }, { k: "uebernommen", label: "aus der Basis übernommen" }, { k: "standard", label: "erst in der Standard-Absicherung" }],
        items: items(R.dokumente)
      });
    } },
    { id: "bericht", titel: "Übung 2: Bericht", prog: "bericht", render: function (el) {
      ui.einordnen(el, {
        key: "kdok.bericht", modul: "kernDokumentation", teilziel: "bericht",
        hilfsmittel: ["Berichte an die Leitung (Kap. 5.2.1): Status und Umsetzungsgrad, wesentliche Risiken mit Entscheidungsbedarf, Fortschritt – kurz und verdichtet.", "Arbeitsunterlagen und technische Einzelheiten bleiben in der Fachdokumentation."],
        intro: "<h3>Übung 2: Was gehört in den Bericht nach der Risikoanalyse?</h3><p>Der ISB legt der Geschäftsführung die Ergebnisse der Risikoanalyse vor.</p>",
        optionen: [{ k: "bericht", label: "Bericht an die Leitung" }, { k: "technik", label: "Fach- und Arbeitsdokumentation" }],
        items: items(R.bericht)
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      el.innerHTML = '<section class="card"><h3>Dokumentation der Kern-Absicherung</h3>' +
        tabelle(["Dokument", "Station", "Zugriff"], [
          ["Managemententscheidung und Ziele", "1 Initiierung", "Geschäftsführung, IS-Management-Team"],
          ["Geltungsbereich des Kern-Verbunds", "4 Geltungsbereich", "IS-Management-Team"],
          ["Liste der Kronjuwelen", "5 Kronjuwelen", "Kern-Team"],
          ["Strukturanalyse, Schutzbedarf, Modellierung", "6–8", "Kern-Team"],
          ["Ergebnisse des Kern-Checks", "9 IT-Grundschutz-Check", "Kern-Team"],
          ["Risikoanalyse und Risikobehandlung", "10 Risikoanalyse", "Kern-Team, Geschäftsführung"],
          ["Umsetzungsplan in Wellen", "11 Umsetzung", "IS-Management-Team"]
        ]) + "</section>" +
        '<div class="callout ok">Die Dokumente beschreiben Schutzmaßnahmen und Schwachstellen der Kronjuwelen. Brandtwerk stuft sie deshalb mindestens als vertraulich ein und beschränkt den Zugriff auf das Kern-Team.</div>';
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("kernDokumentation"), prog: "quiz" }
  ], ["dokumente", "bericht", "quiz"]);

  /* ---------- Station 12: Aufrechterhaltung ---------- */
  station("kernAufrechterhaltung", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.kernAufrechterhaltung, null, { tab: "pruefung", text: "Weiter zur Übung" });
    } },
    { id: "pruefung", titel: "Übung 1: Kennzahlen", prog: "pruefung", render: function (el) {
      ui.einordnen(el, {
        key: "kauf.pruefung", modul: "kernAufrechterhaltung", teilziel: "pruefung",
        hilfsmittel: ["Gute Kennzahlen sind messbar, aussagekräftig für die Zielerreichung und möglichst automatisiert erhebbar (BSI-Standard 200-2, Kap. 10.1.1).", "Prüfungen sollen nicht von denen durchgeführt werden, die die Maßnahmen umgesetzt haben."],
        intro: "<h3>Übung 1: Taugt das als Kennzahl oder Prüfung für die Kronjuwelen?</h3>",
        optionen: [{ k: "geeignet", label: "geeignet" }, { k: "ungeeignet", label: "ungeeignet" }],
        items: items(R.pruefung)
      });
    } },
    { id: "anlaesse", titel: "Übung 2: Anlässe", prog: "anlaesse", render: function (el) {
      ui.einordnen(el, {
        key: "kauf.anlaesse", modul: "kernAufrechterhaltung", teilziel: "anlaesse",
        hilfsmittel: ["Kap. 7.9: Regelmäßig prüfen, ob die Sicherheitsvorkehrungen noch der aktuellen Gefährdungslage entsprechen.", "Kap. 10: Bei Häufung von Vorfällen oder gravierenden Änderungen nicht auf den Routinetermin warten."],
        intro: "<h3>Übung 2: Ist das ein Anlass für eine Überprüfung außerhalb des Routinetermins?</h3>",
        optionen: [{ k: "ja", label: "Anlass zur Überprüfung" }, { k: "nein", label: "kein Anlass" }],
        items: items(R.anlaesse)
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      el.innerHTML = '<section class="card"><h3>Messplan für die Kronjuwelen</h3>' + tabelle(["Was", "Wer", "Wann"], R.messplan) + "</section>" +
        '<section class="card"><h3>Wie es weitergeht</h3><p>Die Geschäftsführung bewertet die Ergebnisse jährlich. Die Kern-Absicherung bleibt Teil des Sicherheitsprozesses, bis sie in die Standard-Absicherung integriert ist; weitere Bereiche folgen mit der Standard-Absicherung.</p>' +
        '<div class="actions"><a class="btn secondary" href="#/standard">Zur Standard-Absicherung</a></div></section>';
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("kernAufrechterhaltung"), prog: "quiz" }
  ], ["pruefung", "anlaesse", "quiz"]);
})();
