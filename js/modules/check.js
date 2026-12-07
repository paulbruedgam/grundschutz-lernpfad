/* Station 7 – IT-Grundschutz-Check */
window.GS = window.GS || {};
GS.module = GS.module || {};

GS.module.check = (function () {
  var ui = GS.ui, M = "check";
  var STATUS = { ja: "ja", teilweise: "teilweise", nein: "nein", entbehrlich: "entbehrlich" };

  function statusBadge(s) { return '<span class="st st-' + s + '">' + STATUS[s] + "</span>"; }
  function bTitel(id) { var b = ui.byId(GS.bausteine, id); return b ? b.titel : id; }

  function renderGrundlagen(el) {
    var inh = GS.inhalte[M];
    var html = '<section class="card"><h3>Worum geht es?</h3><p>' + ui.esc(inh.ziel) + "</p></section>";
    html += '<section class="card"><h3>Umsetzungsstatus</h3><div class="stufen">';
    inh.status.forEach(function (s) { html += '<div class="stufe">' + statusBadge(s.k) + "<span>" + ui.esc(s.text) + "</span></div>"; });
    html += "</div></section>";
    html += '<section class="card"><h3>Vorgehen</h3>' + ui.flow(inh.vorgehen) + "</section>";
    html += '<section class="card"><h3>Praxistipps</h3>' + ui.liste(inh.praxistipps) + "</section>";
    html += '<div class="actions right"><button class="btn" data-goto="sollist">Weiter zum Soll-Ist-Vergleich →</button></div>';
    el.innerHTML = html;
  }

  function renderSollIst(el) {
    var fb = GS.fallbeispiel, idx = ui.objektIndex();
    var antw = GS.store.get("check.status", {});
    var geprueft = GS.store.get("check.status.geprueft", false);
    var richtig = 0;

    var html = '<section class="card"><h3>Übung: Soll-Ist-Vergleich</h3>' +
      "<p>Du führst die Interviews für einen Ausschnitt der modellierten Bausteine. Lies die Aussagen und Stichprobenergebnisse und lege für jede Anforderung den Umsetzungsstatus fest.</p>" +
      '<p class="muted small">Anforderungen sinngemäß und gekürzt; Nummerierung vereinfacht, nicht die Kennungen des Kompendiums.</p></section>';

    fb.check.forEach(function (x) {
      var a = antw[x.id], ok = geprueft && a === x.status;
      if (ok) richtig++;
      html += '<section class="card objekt check-item' + (geprueft && a ? (ok ? " ok" : " nok") : "") + '">' +
        '<div class="check-kopf"><span class="id">' + x.baustein + "</span> <span class=\"muted small\">" + ui.esc(bTitel(x.baustein)) + " · Zielobjekt " +
        ui.esc(x.ziel + " " + idx[x.ziel].obj.name) + '</span> <span class="pill">' + x.typ + "</span></div>" +
        "<h3>" + ui.esc(x.anforderung) + '</h3><p class="interview">' + ui.esc(x.interview) + '</p><div class="status-wahl" role="radiogroup" aria-label="Umsetzungsstatus">';
      Object.keys(STATUS).forEach(function (s) {
        html += '<label class="st-opt st-' + s + (a === s ? " gewaehlt" : "") + '"><input type="radio" name="st-' + x.id + '" value="' + s + '"' + (a === s ? " checked" : "") + "> " + STATUS[s] + "</label>";
      });
      html += "</div>";
      if (geprueft && a) html += '<div class="feedback ' + (ok ? "ok" : "nok") + '">' + (ok ? "✓ " : "✗ Erwartet: " + STATUS[x.status] + ". ") + ui.esc(x.begruendung) + "</div>";
      html += "</section>";
    });

    html += ui.aktionen(geprueft ? richtig + " von " + fb.check.length + " richtig" : "Noch nicht geprüft");
    el.innerHTML = html;

    el.querySelectorAll('input[type="radio"]').forEach(function (r) {
      r.addEventListener("change", function () {
        antw[r.name.slice(3)] = r.value;
        GS.store.set("check.status", antw);
        GS.store.set("check.status.geprueft", false);
        var y = window.scrollY; renderSollIst(el); window.scrollTo(0, y);
      });
    });
    ui.bind(el, {
      pruefen: function () {
        GS.store.set("check.status.geprueft", true);
        if (fb.check.every(function (x) { return antw[x.id] === x.status; })) ui.fortschritt(M, "sollist");
        renderSollIst(el);
      },
      loesung: function () {
        var l = {};
        fb.check.forEach(function (x) { l[x.id] = x.status; });
        GS.store.set("check.status", l); GS.store.set("check.status.geprueft", true); renderSollIst(el);
      },
      reset: function () { GS.store.set("check.status", {}); GS.store.set("check.status.geprueft", false); renderSollIst(el); }
    });
  }

  function renderErgebnis(el) {
    var fb = GS.fallbeispiel, idx = ui.objektIndex();
    var zaehler = { ja: 0, teilweise: 0, nein: 0, entbehrlich: 0 };
    fb.check.forEach(function (x) { zaehler[x.status]++; });
    var relevant = fb.check.length - zaehler.entbehrlich;

    var html = '<section class="card"><h3>Ergebnis des IT-Grundschutz-Checks (Musterlösung)</h3><div class="kpis">';
    Object.keys(zaehler).forEach(function (k) {
      html += '<div class="kpi">' + statusBadge(k) + "<b>" + zaehler[k] + "</b></div>";
    });
    html += '<div class="kpi"><span class="muted small">Umsetzungsgrad</span><b>' + Math.round(zaehler.ja / relevant * 100) + " %</b></div></div>" +
      '<div class="balken">';
    ["ja", "teilweise", "nein"].forEach(function (k) {
      html += '<span class="b-' + k + '" style="width:' + (zaehler[k] / relevant * 100) + '%" title="' + STATUS[k] + '"></span>';
    });
    html += '</div><p class="muted small">Umsetzungsgrad = Anteil „ja“ an den relevanten (nicht entbehrlichen) Anforderungen.</p></section>';

    var defizite = fb.check.filter(function (x) { return x.status === "teilweise" || x.status === "nein"; })
      .sort(function (a, b) { return (a.typ === "Basis" ? 0 : 1) - (b.typ === "Basis" ? 0 : 1); });
    html += '<h4>Defizitliste</h4><p class="small">Basis-Anforderungen zuerst – sie sind vorrangig umzusetzen. Mehrere Defizite betreffen Zielobjekte mit hohem Schutzbedarf und fließen in die Risikoanalyse (Station 8) ein.</p>' +
      '<div class="table-wrap"><table class="table"><thead><tr><th>Nr.</th><th>Baustein</th><th>Anforderung</th><th>Typ</th><th>Zielobjekt</th><th>Status</th><th>Handlungsbedarf</th></tr></thead><tbody>';
    defizite.forEach(function (x) {
      html += '<tr><td class="id">' + x.id + '</td><td class="id">' + x.baustein + "</td><td>" + ui.esc(x.anforderung) + "</td><td>" + x.typ + "</td><td>" +
        ui.esc(x.ziel + " " + idx[x.ziel].obj.name) + "</td><td>" + statusBadge(x.status) + '</td><td class="small">' + ui.esc(x.begruendung) + "</td></tr>";
    });
    html += "</tbody></table></div>";

    var entb = fb.check.filter(function (x) { return x.status === "entbehrlich"; });
    html += "<h4>Als entbehrlich dokumentiert</h4><ul>" + entb.map(function (x) {
      return "<li><b>" + x.id + "</b> " + ui.esc(x.anforderung) + " – " + ui.esc(x.begruendung) + "</li>";
    }).join("") + "</ul>";
    el.innerHTML = html;
  }

  var TABS = [
    { id: "grundlagen", titel: "Grundlagen", render: renderGrundlagen },
    { id: "sollist", titel: "Übung: Soll-Ist-Vergleich", render: renderSollIst, prog: "sollist" },
    { id: "ergebnis", titel: "Ergebnis & Defizitliste", render: renderErgebnis },
    { id: "quiz", titel: "Quiz", render: ui.quizTab(M), prog: "quiz" }
  ];

  return {
    render: function (root, tab) { ui.station(root, M, TABS, tab); },
    teilziele: ["sollist", "quiz"]
  };
})();
