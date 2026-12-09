/*
 * Auditübung „Fehler finden“ je Vorgehensweise (#/<methode>/audit).
 * Daten: data/audit.js (GS.audit). Fortschritt im Lernstand der Vorgehensweise unter progress.audit.
 */
window.GS = window.GS || {};

(function () {
  var ui = GS.ui;

  function satz(m) { var A = GS.audit; var k = A && A.methoden[m.id]; return k ? { key: k, s: A.saetze[k] } : null; }

  GS.ui.auditVorhanden = function (m) { return !!satz(m); };

  GS.ui.audit = function (main, m) {
    var x = satz(m);
    var html = '<header class="page-head"><p class="kicker">' + ui.esc(m.titel) + " · Auditperspektive</p><h2>Fehler finden</h2>" +
      '<p class="lead">' + ui.esc(x.s.einleitung) + "</p></header><div id=\"audit\"></div>";
    main.innerHTML = html;
    var el = main.querySelector("#audit");
    ui.einordnen(el, {
      key: "audit." + x.key, modul: "audit", teilziel: x.key,
      hilfsmittelTitel: "Woran du Fehler erkennst",
      hilfsmittel: ["Wer entscheidet? Leitlinie, Risikoübernahmen und Freigaben gehören zur Leitung.", "Passt der Status zur Begründung oder Bemerkung?", "Sind Pflichtangaben vollständig – Verantwortliche, Termine, Risikoeigentümer, Begründungen?", "Löst der Eintrag eine Folgepflicht aus, die fehlt – etwa eine Risikoanalyse oder Risikobetrachtung?"],
      intro: "<h3>" + ui.esc(x.s.titel) + "</h3><p>Beurteile jeden Auszug: in Ordnung oder fehlerhaft? Die Auflösung nennt den Fehler und die Fundstelle im Standard.</p>",
      optionen: [{ k: "ok", label: "in Ordnung" }, { k: "fehler", label: "fehlerhaft" }],
      items: x.s.eintraege.map(function (e) { return { id: e.id, kennung: e.id, titel: e.dokument + ": " + e.eintrag, loesung: e.loesung, begruendung: e.begruendung }; })
    });
  };

  GS.ui.auditKarte = function (m) {
    var x = satz(m);
    if (!x) return "";
    var p = GS.store.get("progress.audit", {});
    return '<section class="card"><h3>Fehler finden</h3><p>Auditperspektive: ' + x.s.eintraege.length + " Auszüge aus einem Sicherheitskonzept des Fallbeispiels – einige in Ordnung, einige methodisch fehlerhaft." +
      (p[x.key] ? " Bereits bearbeitet." : "") + '</p><div class="actions"><a class="btn secondary" href="#/' + m.id + '/audit">Übung öffnen</a></div></section>';
  };
})();
