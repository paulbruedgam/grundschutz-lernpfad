/* Grundschutz++ (BSI-Standard 300-1) – Module der Prozessschritte; umgesetzt: PS1 */
window.GS = window.GS || {};
GS.module = GS.module || {};

(function () {
  var ui = GS.ui, P = GS.gspp.ps1, M = "gsppPs1";

  function items(arr) {
    return arr.map(function (x) { return { id: x.id, kennung: x.id, titel: x.titel, meta: x.meta, text: x.text, loesung: x.loesung, begruendung: x.begruendung }; });
  }
  function grundlagenExtra() {
    return '<section class="card hinweis"><h3>Ausgangslage im Fallbeispiel</h3><p>' + ui.esc(P.ausgangslage) + "</p></section>" +
      '<section class="card"><h3>Was ist anders als bei BSI-Standard 200-2?</h3>' + ui.liste([
        "Zwei Schutzbedarfskategorien (normal, hoch) statt drei – und „hoch“ ist für existenzbedrohende Schäden, Gefahr für Leib und Leben oder nachhaltige Reputationsschäden reserviert.",
        "Der Schutzbedarf wird für Geschäftsprozesse festgestellt; Assets folgen in PS2.",
        "Für normalen Schutzbedarf hat das BSI die Risikobetrachtung bereits vorgenommen; eine eigene ist nur in festgelegten Fällen nötig.",
        "Die Methodik ist auf die ISO/IEC 27001 ausgerichtet: PS1 deckt deren Kapitel 4 und 5 ab."
      ]) + "</section>";
  }

  GS.module[M] = {
    teilziele: ["kontext", "parteien", "prozesse", "schutzbedarf", "risiko", "quiz"],
    render: function (root, tab) {
      ui.station(root, M, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          ui.grundlagen(el, GS.inhalte[M], grundlagenExtra(), { tab: "kontext", text: "Weiter zur Übung" });
        } },
        { id: "kontext", titel: "Übung 1: Kontext", prog: "kontext", render: function (el) {
          ui.einordnen(el, {
            key: "ps1.kontext", modul: M, teilziel: "kontext",
            intro: "<h3>Übung 1: Externe oder interne Faktoren?</h3><p>Der ISB hält den Kontext von Brandtwerk fest. Ordne die Faktoren zu.</p>",
            optionen: [{ k: "extern", label: "wirkt von außen" }, { k: "intern", label: "wirkt von innen" }],
            items: items(P.kontext)
          });
        } },
        { id: "parteien", titel: "Übung 2: Pflichten", prog: "parteien", render: function (el) {
          ui.einordnen(el, {
            key: "ps1.parteien", modul: M, teilziel: "parteien",
            intro: "<h3>Übung 2: Verpflichtung oder Erwartung?</h3><p>Aus Compliance-Analyse und Analyse der interessierten Parteien liegen Anforderungen vor. Welche sind verbindliche Verpflichtungen, die als Anforderungen ins ISMS eingehen, und welche sind Erwartungen, die bewertet und priorisiert werden?</p>",
            optionen: [{ k: "pflicht", label: "verbindliche Verpflichtung" }, { k: "erwartung", label: "Erwartung" }],
            items: items(P.parteien)
          });
        } },
        { id: "prozesse", titel: "Übung 3: Geschäftsprozesse", prog: "prozesse", render: function (el) {
          ui.einordnen(el, {
            key: "ps1.prozesse", modul: M, teilziel: "prozesse",
            intro: "<h3>Übung 3: Ist das ein Geschäftsprozess?</h3><p>Brandtwerk hat keine Prozesslandkarte und nutzt die vereinfachte Geschäftsprozessanalyse (Anhang 2). Ein Geschäftsprozess ist wiederkehrend, wesentlich für den Auftrag, hat ein nachvollziehbares Ergebnis und besteht aus mehreren zusammenhängenden Tätigkeiten.</p>",
            optionen: [{ k: "ja", label: "Geschäftsprozess" }, { k: "nein", label: "kein Geschäftsprozess" }],
            items: items(P.prozesskandidaten)
          });
        } },
        { id: "schutzbedarf", titel: "Übung 4: Schutzbedarf", prog: "schutzbedarf", render: function (el) {
          ui.einordnen(el, {
            key: "ps1.schutzbedarf", modul: M, teilziel: "schutzbedarf",
            intro: "<h3>Übung 4: Normal oder hoch?</h3><p>Hoher Schutzbedarf liegt nach Grundschutz++ insbesondere vor bei:</p>" + ui.liste([
              "Verstoß gegen Gesetze, Vorschriften oder Verträge mit existenzbedrohender Konsequenz",
              "Beeinträchtigung des informationellen Selbstbestimmungsrechts mit erheblichem Reputationsschaden",
              "Beeinträchtigung der persönlichen Unversehrtheit",
              "nachhaltig geschädigter Reputation",
              "existenzbedrohenden finanziellen Auswirkungen"
            ]),
            optionen: [{ k: "normal", label: "normal" }, { k: "hoch", label: "hoch" }],
            items: items(P.schutzbedarf)
          });
        } },
        { id: "risiko", titel: "Übung 5: Risikobetrachtung", prog: "risiko", render: function (el) {
          ui.einordnen(el, {
            key: "ps1.risiko", modul: M, teilziel: "risiko",
            intro: "<h3>Übung 5: Ist eine explizite Risikobetrachtung erforderlich?</h3><p>Bei der Initiierung der Risikobetrachtung klärt der ISB, wann Brandtwerk über die allgemeine Risikobetrachtung des BSI hinausgehen muss.</p>",
            optionen: [{ k: "ja", label: "erforderlich" }, { k: "nein", label: "nicht erforderlich" }],
            items: items(P.risikoAusloeser)
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          var sb = P.schutzbedarf.map(function (x) { return [x.titel, x.loesung]; });
          el.innerHTML = '<section class="card"><h3>Anwendungsbereich</h3><p>' + ui.esc(P.anwendungsbereich) + "</p></section>" +
            '<section class="card"><h3>Geschäftsprozesse und Schutzbedarf</h3><div class="table-wrap"><table class="table"><thead><tr><th>Geschäftsprozess</th><th>Schutzbedarf</th><th>Risikobetrachtung</th></tr></thead><tbody>' +
            sb.map(function (z) { return "<tr><td>" + ui.esc(z[0]) + '</td><td><span class="pill' + (z[1] === "hoch" ? " warn" : "") + '">' + z[1] + "</span></td><td>" + (z[1] === "hoch" ? "explizit erforderlich" : "implizit durch das BSI") + "</td></tr>"; }).join("") +
            "</tbody></table></div><p>Begonnen wird mit GP3 als wichtigstem Prozess der höchsten Kategorie.</p></section>" +
            '<section class="card"><h3>Messbare Ziele in der Leitlinie (Auszug)</h3>' + ui.liste(P.ziele) + "</section>" +
            '<section class="card"><h3>Organisation und Risikorahmen</h3>' + ui.liste([
              "ISB als Stabsstelle der Geschäftsführung; Interessenkonflikte zwischen IT-Leitung und ISB sowie Datenschutz und ISB werden durch getrennte Rollen vermieden.",
              "Der ISB wird bei sicherheitsrelevanten Projekten zu festgelegten Zeitpunkten beteiligt.",
              "Verfahren zur Kommunikation und zur Lenkung der ISMS-Dokumente sind festgelegt.",
              "Risikoeigentümer ist grundsätzlich der Eigentümer des Geschäftsprozesses; für GP3 die Konstruktionsleitung.",
              "Risikoappetit und Akzeptanzkriterien legt die Geschäftsführung fest und autorisiert sie zusammen mit Verfahren und Rollen."
            ]) + "</section>" +
            '<section class="card"><h3>Freigaben durch die Geschäftsführung</h3>' + ui.liste(P.freigaben) + "</section>";
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M), prog: "quiz" }
      ], tab);
    }
  };
})();
