/*
 * Gesamtpfad Basis → Kern → Standard (#/pfad) und gemeinsame Mappe (#/pfad/mappe).
 * Daten: data/pfad.js (GS.pfad)
 */
window.GS = window.GS || {};

(function () {
  var ui = GS.ui;
  var ZEICHEN = { neu: "entsteht", nutzt: "übernommen", erweitert: "erweitert", "": "–" };

  function methode(id) { return ui.byId(GS.methoden, id); }

  function fortschritt(m) {
    var done = 0, total = 0;
    m.stationen.forEach(function (st) {
      var mod = GS.module[st.modul];
      if (!mod || st.status !== "verfuegbar") return;
      var p = GS.store.getIn(m.id, "progress." + st.modul, {});
      total += mod.teilziele.length;
      done += mod.teilziele.filter(function (k) { return p[k]; }).length;
    });
    return { done: done, total: total };
  }

  GS.ui.pfadLink = function () {
    return '<p class="vergleich-link"><a href="#/pfad">Gesamtpfad Basis → Kern → Standard mit allen Übergaben →</a></p>';
  };

  GS.ui.pfadSeite = function (main) {
    var P = GS.pfad;
    var html = '<header class="page-head"><p class="kicker">' + ui.esc(P.quelle) + "</p><h2>" + ui.esc(P.titel) + "</h2>" +
      '<p class="lead">' + ui.esc(P.einleitung) + "</p></header>";

    html += '<ol class="pfad-phasen">';
    P.phasen.forEach(function (ph, i) {
      var m = methode(ph.methode), f = fortschritt(m), min = ui.methodenDauer ? ui.methodenDauer(m) : 0;
      html += '<li class="card pfad-phase"><p class="kicker">Phase ' + (i + 1) + " · " + ui.esc(ph.rolle) + "</p>" +
        "<h3>" + ui.esc(ph.titel) + "</h3><p>" + ui.esc(ph.ziel) + "</p>" +
        '<p class="muted small">' + m.stationen.length + " Stationen" + (min ? " · " + ui.esc(ui.dauer(min)) : "") + " · " + f.done + " von " + f.total + " Teilzielen erledigt</p>" +
        '<p class="pfad-uebergabe"><strong>Übergabe:</strong> ' + ui.esc(ph.uebergabe) + "</p>" +
        '<div class="actions"><a class="btn' + (i ? " secondary" : "") + '" href="#/' + m.id + '">Zur ' + ui.esc(ph.titel) + "</a></div></li>";
    });
    html += "</ol>";

    html += '<section class="card hinweis"><h3>Wie die Standard-Absicherung hier zu lesen ist</h3><p>' + ui.esc(P.hinweis) + "</p></section>";

    html += '<section class="card"><h3>Was wird übergeben?</h3><p class="muted">Welche Arbeitsergebnisse in welcher Phase entstehen, übernommen oder erweitert werden.</p>' +
      '<div class="table-wrap"><table class="table pfad-tabelle"><thead><tr><th scope="col">Ergebnis</th>' +
      P.phasen.map(function (ph) { return '<th scope="col">' + ui.esc(ph.titel) + "</th>"; }).join("") + '<th scope="col">Erläuterung</th></tr></thead><tbody>';
    P.uebergaben.forEach(function (u) {
      html += '<tr><th scope="row">' + ui.esc(u.was) + "</th>" +
        P.phasen.map(function (ph) { var v = u[ph.methode] || ""; return '<td class="pf-' + (v || "leer") + '">' + ZEICHEN[v] + "</td>"; }).join("") +
        "<td>" + ui.esc(u.text) + "</td></tr>";
    });
    html += "</tbody></table></div></section>";

    html += '<section class="card"><h3>Gemeinsame Mappe</h3><p>Die Ergebnisse aller drei Vorgehensweisen in der Reihenfolge des Gesamtpfads – als ein Dokument zum Durchsehen, Drucken oder Speichern als PDF.</p>' +
      '<div class="actions"><a class="btn secondary" href="#/pfad/mappe">Gemeinsame Mappe öffnen</a></div></section>';
    main.innerHTML = html;
  };

  GS.ui.pfadMappe = function (main) {
    var P = GS.pfad, fb = GS.fallbeispiel, heute = new Date().toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric" });
    var teile = P.phasen.map(function (ph) { var m = methode(ph.methode); return { ph: ph, m: m, st: ui.mappeTeile(m) }; });
    var html = '<header class="page-head keine-mappe"><p class="kicker">Gesamtpfad · Dokumentation</p><h2>Gemeinsame Mappe</h2>' +
      '<p class="lead">Die Ergebnisse von Basis-, Kern- und Standard-Absicherung in der Reihenfolge des Gesamtpfads.</p>' +
      '<div class="actions"><button type="button" class="btn" onclick="window.print()">Mappe drucken oder als PDF speichern</button>' +
      '<a class="btn secondary" href="#/pfad">Zum Gesamtpfad</a></div></header>';
    html += '<article class="mappe" aria-label="Gemeinsame Mappe des Gesamtpfads">' +
      '<section class="card mappe-deckblatt"><p class="kicker">Sicherheitskonzeption · Lernbeispiel</p><h3>' + ui.esc(P.titel) + "</h3>" +
      "<p><strong>" + ui.esc(fb.unternehmen.name) + "</strong> (" + ui.esc(fb.unternehmen.hinweis) + ")<br>" + ui.esc(fb.unternehmen.branche) + "</p>" +
      "<p>Grundlage: " + ui.esc(P.quelle) + "<br>Stand: " + ui.esc(heute) + " · Grundschutz-Lernpfad v" + ui.esc(GS.version || "") + "</p>" +
      '<p class="muted small">Die Mappe fasst die Musterlösungen der Ergebnis-Reiter zusammen. Sie ist ein Lernbeispiel und keine Vorlage für ein reales Sicherheitskonzept.</p>' +
      "<h4>Inhalt</h4><ol>" + teile.map(function (t) {
        return "<li>" + ui.esc(t.ph.titel) + ' <span class="muted small">(' + ui.esc(t.ph.rolle) + ", " + t.m.stationen.length + " Stationen)</span></li>";
      }).join("") + "</ol></section>";
    teile.forEach(function (t, i) {
      html += '<section class="mappe-teil"><h3>Teil ' + (i + 1) + ": " + ui.esc(t.ph.titel) + '</h3><p class="quelle">' + ui.esc(t.m.quelle) + " · " + ui.esc(t.ph.rolle) + "</p>";
      t.st.forEach(function (x) {
        html += '<section class="mappe-station"><h4>' + (i + 1) + "." + x.st.nr + " " + ui.esc(x.st.titel) + '</h4><p class="quelle">' + ui.esc(x.st.quelle) + " · Ergebnis: " + ui.esc(x.st.ergebnis) + "</p>" +
          (x.html ? x.html.replace(/<h4/g, "<h5").replace(/<\/h4>/g, "</h5>") : '<p class="muted">Diese Station hat keine eigene Ergebnisseite; ihr Ergebnis fließt in die folgenden Stationen ein.</p>') + "</section>";
      });
      html += "</section>";
    });
    html += "</article>";
    main.innerHTML = html;
  };
})();
