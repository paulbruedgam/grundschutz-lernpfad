/* App-Shell: Navigation, Routing, Startseite */
window.GS = window.GS || {};

GS.app = (function () {
  var ui = GS.ui;

  function stationsFortschritt(st) {
    var mod = st.modul && GS.module[st.modul];
    if (!mod) return null;
    var p = GS.store.get("progress." + st.modul, {});
    var done = mod.teilziele.filter(function (k) { return p[k]; }).length;
    return { done: done, total: mod.teilziele.length };
  }

  function refreshNav() {
    var nav = document.getElementById("nav");
    var aktuell = (location.hash.split("/")[2]) || "";
    var html = '<a class="nav-item' + (aktuell === "" ? " active" : "") + '" href="#/">Start &amp; Fallbeispiel</a>';
    html += '<div class="nav-group">Standard-Absicherung</div>';
    GS.stationen.forEach(function (st) {
      var f = stationsFortschritt(st);
      var meta = st.status === "geplant"
        ? '<span class="pill">' + st.meilenstein + "</span>"
        : (f ? '<span class="pill' + (f.done === f.total ? " ok" : "") + '">' + f.done + "/" + f.total + "</span>" : "");
      html += '<a class="nav-item' + (aktuell === st.id ? " active" : "") + (st.status === "geplant" ? " geplant" : "") +
        '" href="#/station/' + st.id + '"><span class="nr">' + st.nr + "</span><span class=\"t\">" + ui.esc(st.titel) + "</span>" + meta + "</a>";
    });
    nav.innerHTML = html;
  }

  function prozessleiste(aktivId) {
    var html = '<nav class="prozess" aria-label="Einordnung im Sicherheitsprozess">';
    GS.prozess.vorher.forEach(function (p) { html += '<span class="ps aussen">' + ui.esc(p) + "</span>"; });
    GS.stationen.forEach(function (st) {
      html += '<a class="ps' + (st.id === aktivId ? " aktiv" : "") + '" href="#/station/' + st.id + '">' +
        st.nr + " " + ui.esc(st.titel) + "</a>";
    });
    GS.prozess.nachher.forEach(function (p) { html += '<span class="ps aussen">' + ui.esc(p) + "</span>"; });
    return html + "</nav>";
  }

  function renderStart(main) {
    var u = GS.fallbeispiel.unternehmen, fb = GS.fallbeispiel;
    var html = prozessleiste(null);
    html += '<header class="page-head"><h2>Sicherheitskonzept nach BSI-Standard 200-2</h2>' +
      '<p class="lead">Interaktiver Lernpfad durch die fünf Kernschritte der Standard-Absicherung – ' +
      "von der Strukturanalyse bis zur Risikoanalyse. Ein durchgehendes Fallbeispiel verbindet die Stationen: " +
      "Das Ergebnis eines Schritts ist die Eingabe des nächsten.</p></header>";

    html += '<div class="grid-2"><section class="card"><h3>Fallbeispiel: ' + ui.esc(u.name) +
      ' <span class="badge">' + ui.esc(u.hinweis) + "</span></h3><dl class=\"steckbrief\">" +
      "<dt>Branche</dt><dd>" + ui.esc(u.branche) + "</dd>" +
      "<dt>Mitarbeitende</dt><dd>" + u.mitarbeitende + "</dd>" +
      "<dt>Standort</dt><dd>" + ui.esc(u.standort) + "</dd>" +
      "<dt>Vorgehensweise</dt><dd>" + ui.esc(u.vorgehensweise) + "</dd>" +
      "<dt>Geltungsbereich</dt><dd>" + ui.esc(u.geltungsbereich) + "</dd></dl></section>";

    html += '<section class="card"><h3>Informationsverbund auf einen Blick</h3><ul class="kennzahlen">' +
      "<li><b>" + fb.prozesse.length + "</b> Geschäftsprozesse</li>" +
      "<li><b>" + fb.anwendungen.length + "</b> Anwendungen</li>" +
      "<li><b>" + fb.systeme.length + "</b> IT-Systeme (Zielobjekte)</li>" +
      "<li><b>" + fb.raeume.length + "</b> Räume</li>" +
      "<li><b>" + fb.verbindungen.length + "</b> Kommunikationsverbindungen</li></ul>" +
      '<p class="muted">Die Zahlen ergeben sich erst im Laufe der Strukturanalyse – sie dienen hier nur zur Orientierung.</p></section></div>';

    html += '<section class="card"><h3>Lernpfad</h3><ol class="stationen">';
    GS.stationen.forEach(function (st) {
      var f = stationsFortschritt(st);
      html += '<li class="' + st.status + '"><a href="#/station/' + st.id + '"><span class="nr">' + st.nr + "</span>" +
        "<span><strong>" + ui.esc(st.titel) + "</strong><small>" + ui.esc(st.kurz) + "</small></span>" +
        (st.status === "geplant" ? '<span class="pill">folgt in ' + st.meilenstein + "</span>"
          : '<span class="pill' + (f.done === f.total ? " ok" : "") + '">' + f.done + "/" + f.total + " erledigt</span>") +
        "</a></li>";
    });
    html += "</ol></section>";

    html += '<section class="card hinweis"><h3>Hinweise</h3><ul>' +
      "<li>Der Lernstand wird nur lokal in diesem Browser gespeichert.</li>" +
      "<li>Die Texte sind eigene Zusammenfassungen. Maßgeblich sind die BSI-Standards 200-1, 200-2 und 200-3 sowie das IT-Grundschutz-Kompendium.</li>" +
      "<li>Das Unternehmen und alle Daten des Fallbeispiels sind frei erfunden.</li></ul>" +
      '<div class="actions"><button class="btn secondary" data-act="export">Lernstand exportieren (JSON)</button>' +
      '<button class="btn secondary danger" data-act="reset">Lernstand zurücksetzen</button></div></section>';
    main.innerHTML = html;

    main.querySelector('[data-act="reset"]').addEventListener("click", function () {
      if (window.confirm("Gesamten Lernstand in diesem Browser löschen?")) { GS.store.reset(); route(); }
    });
    main.querySelector('[data-act="export"]').addEventListener("click", function () {
      var blob = new Blob([GS.store.exportJSON()], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "gs-lernstand.json";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
  }

  function renderStation(main, st, tab) {
    var html = prozessleiste(st.id);
    html += '<header class="page-head"><p class="kicker">Station ' + st.nr + " · " + ui.esc(st.quelle) + "</p>" +
      "<h2>" + ui.esc(st.titel) + '</h2><p class="lead">' + ui.esc(st.kurz) + "</p>" +
      '<div class="io"><div><span>Eingabe</span>' + ui.esc(st.eingabe) + '</div><div><span>Ergebnis</span>' + ui.esc(st.ergebnis) + "</div></div></header>" +
      '<div id="station"></div>';
    main.innerHTML = html;
    var root = main.querySelector("#station");

    if (st.status === "geplant" || !GS.module[st.modul]) {
      root.innerHTML = '<section class="card geplant-box"><h3>In Vorbereitung</h3><p>Diese Station wird in Meilenstein ' +
        st.meilenstein + " umgesetzt. Sie baut auf den Ergebnissen der vorherigen Station auf.</p>" +
        '<a class="btn secondary" href="#/station/struktur">Zur Strukturanalyse</a></section>';
      return;
    }
    GS.module[st.modul].render(root, tab);
  }

  function route() {
    var teile = location.hash.replace(/^#\/?/, "").split("/");
    var main = document.getElementById("main");
    if (teile[0] === "station") {
      var st = ui.byId(GS.stationen, teile[1]);
      if (st) renderStation(main, st, teile[2]);
      else renderStart(main);
    } else {
      renderStart(main);
    }
    refreshNav();
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  document.addEventListener("DOMContentLoaded", function () {
    var ver = document.getElementById("app-version");
    if (ver && GS.version) {
      ver.textContent = "v" + GS.version;
      ver.setAttribute("aria-label", "Version " + GS.version + ", Änderungsprotokoll öffnen");
    }
    document.getElementById("menu-toggle").addEventListener("click", function () {
      document.body.classList.toggle("nav-open");
    });
    document.getElementById("nav").addEventListener("click", function (e) {
      if (e.target.closest("a")) document.body.classList.remove("nav-open");
    });
    route();
  });

  return { refreshNav: refreshNav, route: route };
})();
