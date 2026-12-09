/*
 * Dokumentenmappe je Vorgehensweise (#/<methode>/mappe): alle Ergebnis-Reiter der Stationen
 * als ein zusammenhängendes, druckbares Dokument mit Deckblatt und Inhaltsverzeichnis.
 * Die Ergebnisse sind die Musterlösungen des Fallbeispiels; Bedienelemente und Animationen werden entfernt.
 */
window.GS = window.GS || {};

(function () {
  var ui = GS.ui;

  /* Ergebnis-Reiter einer Station in einem unsichtbaren Bereich aufbauen und als bereinigtes HTML zurückgeben */
  function ergebnisHtml(st) {
    var mod = GS.module[st.modul];
    if (!mod || st.status !== "verfuegbar") return null;
    var box = document.createElement("div");
    box.hidden = true;
    document.body.appendChild(box);
    var html = null;
    try {
      mod.render(box, "ergebnis");
      var aktiv = box.querySelector('[role=tab][aria-selected="true"]');
      var panel = box.querySelector(".tabpanel");
      if (aktiv && aktiv.getAttribute("data-tab") === "ergebnis" && panel) {
        panel.querySelectorAll(".anim, .actions, button, script, [data-goto], .hilfsmittel").forEach(function (el) { el.remove(); });
        panel.querySelectorAll("[id]").forEach(function (el) { el.removeAttribute("id"); });
        panel.querySelectorAll("[aria-labelledby], [aria-controls], [aria-describedby]").forEach(function (el) {
          el.removeAttribute("aria-labelledby"); el.removeAttribute("aria-controls"); el.removeAttribute("aria-describedby");
        });
        panel.querySelectorAll("[tabindex]").forEach(function (el) { if (!el.classList.contains("table-wrap")) el.removeAttribute("tabindex"); });
        /* Überschriften eine Ebene tiefer, damit die Gliederung unter der Stationsüberschrift stimmt */
        panel.querySelectorAll("h3, h4").forEach(function (h) {
          var n = document.createElement(h.tagName === "H3" ? "h4" : "h5");
          n.innerHTML = h.innerHTML; n.className = h.className;
          h.replaceWith(n);
        });
        html = panel.innerHTML;
      }
    } catch (e) {
      html = null;
    }
    box.remove();
    return html;
  }

  /* Ergebnisse aller Stationen einer Vorgehensweise; der Lernstand-Kontext wird dafür kurz auf diese Vorgehensweise gesetzt */
  GS.ui.mappeTeile = function (m) {
    var vorher = GS.store.methode();
    if (vorher !== m.id) GS.store.setMethode(m.id);
    try {
      return m.stationen.map(function (st) { return { st: st, html: ergebnisHtml(st) }; });
    } finally {
      if (vorher !== m.id) GS.store.setMethode(vorher);
    }
  };

  GS.ui.mappe = function (main, m) {
    var fb = GS.fallbeispiel, heute = new Date().toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric" });
    var teile = GS.ui.mappeTeile(m);
    var html = '<header class="page-head keine-mappe"><p class="kicker">' + ui.esc(m.titel) + " · Dokumentation</p><h2>Dokumentenmappe</h2>" +
      '<p class="lead">Alle Ergebnisse der Stationen als ein Dokument – zum Durchsehen oder zum Drucken bzw. Speichern als PDF.</p>' +
      '<div class="actions"><button type="button" class="btn" onclick="window.print()">Mappe drucken oder als PDF speichern</button>' +
      '<a class="btn secondary" href="#/' + m.id + '">Zum Lernpfad</a></div></header>';
    html += '<article class="mappe" aria-label="Dokumentenmappe ' + ui.esc(m.titel) + '">' +
      '<section class="card mappe-deckblatt"><p class="kicker">Sicherheitskonzeption · Lernbeispiel</p>' +
      "<h3>" + ui.esc(m.titel) + "</h3><p><strong>" + ui.esc(fb.unternehmen.name) + "</strong> (" + ui.esc(fb.unternehmen.hinweis) + ")<br>" + ui.esc(fb.unternehmen.branche) + "</p>" +
      "<p>Grundlage: " + ui.esc(m.standard) + "<br>Stand: " + ui.esc(heute) + " · Grundschutz-Lernpfad v" + ui.esc(GS.version || "") + "</p>" +
      '<p class="muted small">Die Mappe fasst die Musterlösungen der Ergebnis-Reiter zusammen. Sie ist ein Lernbeispiel und keine Vorlage für ein reales Sicherheitskonzept.</p>' +
      "<h4>Inhalt</h4><ol>" + teile.map(function (t) {
        return "<li>" + ui.esc(t.st.titel) + ' <span class="muted small">(' + ui.esc(t.st.quelle) + ")" + (t.html ? "" : " – ohne Ergebnisseite") + "</span></li>";
      }).join("") + "</ol></section>";
    teile.forEach(function (t) {
      html += '<section class="mappe-station"><h3>' + t.st.nr + ". " + ui.esc(t.st.titel) + '</h3><p class="quelle">' + ui.esc(t.st.quelle) + " · Ergebnis: " + ui.esc(t.st.ergebnis) + "</p>" +
        (t.html || '<p class="muted">Diese Station hat keine eigene Ergebnisseite; ihr Ergebnis fließt in die folgenden Stationen ein.</p>') + "</section>";
    });
    html += "</article>";
    main.innerHTML = html;
  };

  GS.ui.mappeKarte = function (m) {
    return '<section class="card"><h3>Dokumentenmappe</h3><p>Alle Ergebnisse der ' + m.stationen.length + " Stationen als ein Dokument mit Deckblatt und Inhaltsverzeichnis – zum Drucken oder Speichern als PDF.</p>" +
      '<div class="actions"><a class="btn secondary" href="#/' + m.id + '/mappe">Dokumentenmappe öffnen</a></div></section>';
  };
})();
