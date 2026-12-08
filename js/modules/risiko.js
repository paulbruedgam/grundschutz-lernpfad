/* Station 8 – Risikoanalyse nach BSI-Standard 200-3 */
window.GS = window.GS || {};
GS.module = GS.module || {};

GS.module.risiko = (function () {
  var ui = GS.ui, M = "risiko";
  var RELEVANZ = { direkt: "direkt relevant", indirekt: "indirekt relevant", nicht: "nicht relevant" };
  var GWN = { v: "V", i: "I", a: "A" };

  function R() { return GS.fallbeispiel.risiko; }
  function MX() { return GS.risikoMatrix; }
  function gef(id) { return ui.byId(GS.gefaehrdungen, id); }
  function katBadge(k) {
    if (!k) return '<span class="rk rk-leer">–</span>';
    return '<span class="rk rk-' + k + '">' + MX().kategorien[k] + "</span>";
  }

  /* Kategorien von Eintrittshäufigkeit und Schadenshöhe; mitMatrix: zusätzlich die Risikomatrix */
  function kategorien() {
    var inh = GS.inhalte[M], mx = MX();
    var html = '<div class="grid-2 kategorien"><div><h4>Eintrittshäufigkeit</h4><div class="table-wrap"><table class="table"><tbody>';
    inh.haeufigkeit.forEach(function (x) { html += '<tr><th scope="row">' + mx.namen[x.k] + "</th><td>" + ui.esc(x.text) + "</td></tr>"; });
    html += '</tbody></table></div></div><div><h4>Schadenshöhe</h4><div class="table-wrap"><table class="table"><tbody>';
    inh.schaden.forEach(function (x) { html += '<tr><th scope="row">' + mx.namen[x.k] + "</th><td>" + ui.esc(x.text) + (x.fall ? '<br><span class="muted small">Brandtwerk: ' + ui.esc(x.fall) + "</span>" : "") + "</td></tr>"; });
    return html + "</tbody></table></div></div></div>";
  }
  function hilfsmittel(mitMatrix) {
    return '<section class="card"><h3>Kategorien</h3>' + kategorien() + "</section>" +
      (mitMatrix ? '<section class="card matrix-karte"><h3>Risikomatrix</h3>' + matrix([]) +
        '<p class="muted small">Beispielmatrix nach BSI-Standard 200-3, Abbildung 3. Jede Institution passt Kategorien und Matrix an ihre Bedürfnisse an.</p></section>' : "");
  }

  /* Risikomatrix als Tabelle; punkte: [{label, h, s, cls}] */
  function matrix(punkte, titel) {
    var mx = MX();
    var html = '<div class="matrix-wrap">' + (titel ? '<div class="matrix-titel">' + ui.esc(titel) + "</div>" : "") +
      '<table class="rmatrix"><colgroup><col class="c-achse"><col class="c-zeile">' + mx.haeufigkeit.map(function () { return '<col class="c-wert">'; }).join("") +
      "</colgroup><tbody>";
    mx.schaden.slice().reverse().forEach(function (s, ri) {
      html += "<tr>" + (ri === 0 ? '<th class="achse-y" rowspan="4"><span>Schadenshöhe</span></th>' : "") +
        '<th class="zeile">' + mx.namen[s] + "</th>";
      mx.haeufigkeit.forEach(function (h, ci) {
        var k = mx.werte[s][ci];
        html += '<td class="rk-' + k + '"><span class="kat">' + mx.kategorien[k] + "</span>";
        (punkte || []).forEach(function (p) {
          if (p.h === h && p.s === s) html += '<span class="punkt ' + (p.cls || "") + '">' + ui.esc(p.label) + "</span>";
        });
        html += "</td>";
      });
      html += "</tr>";
    });
    html += '<tr><td class="leer"></td><td class="leer"></td>' + mx.haeufigkeit.map(function (h) { return '<th class="spalte" scope="col">' + mx.namen[h] + "</th>"; }).join("") +
      '</tr><tr><td class="leer"></td><td class="leer"></td><th colspan="4" class="achse-x">Eintrittshäufigkeit</th></tr></tbody></table></div>';
    return html;
  }

  /* ---------- Grundlagen ---------- */
  function renderGrundlagen(el) {
    var inh = GS.inhalte[M];
    var html = '<section class="card"><h3>Worum geht es?</h3><p>' + ui.esc(inh.ziel) + "</p><p><strong>Auslöser für eine Risikoanalyse:</strong></p>" + ui.liste(inh.ausloeser) + "</section>";
    html += '<section class="card"><h3>Vier Schritte nach BSI-Standard 200-3</h3>' + ui.flow(inh.schritte) + "</section>";

    html += hilfsmittel(true);

    html += '<section class="card"><h3>Optionen der Risikobehandlung</h3><div class="effekte vier">';
    inh.optionen.forEach(function (o) { html += '<div class="effekt"><strong>' + o.k + " · " + ui.esc(o.titel) + "</strong><p>" + ui.esc(o.text) + "</p></div>"; });
    html += "</div></section>";

    html += '<details class="card"><summary><strong>Elementare Gefährdungen G 0.1 – G 0.47</strong> <span class="muted">(mit hauptsächlich betroffenen Grundwerten)</span></summary>' +
      '<input type="search" class="filter" placeholder="Filtern, z. B. „Ausfall“ oder „0.3“" aria-label="Gefährdungen filtern">' +
      '<div class="table-wrap"><table class="table gkat"><thead><tr><th>Nr.</th><th>Gefährdung</th><th>Grundwerte</th></tr></thead><tbody>';
    GS.gefaehrdungen.forEach(function (g) {
      html += '<tr data-such="' + ui.esc((g.id + " " + g.titel).toLowerCase()) + '"><td class="id">' + g.id + "</td><td>" + ui.esc(g.titel) + "</td><td>" +
        g.gw.map(function (k) { return '<span class="gw-badge ' + k + '">' + GWN[k] + "</span>"; }).join(" ") + "</td></tr>";
    });
    html += '</tbody></table></div><p class="muted small">V = Vertraulichkeit, I = Integrität, A = Verfügbarkeit (nach Tabelle 1 in BSI-Standard 200-3).</p></details>';

    html += '<div class="actions right"><button class="btn" data-goto="uebersicht">Weiter zu Übung 1: Gefährdungsübersicht →</button></div>';
    el.innerHTML = html;

    var f = el.querySelector(".filter");
    f.addEventListener("input", function () {
      var q = f.value.trim().toLowerCase();
      el.querySelectorAll(".gkat tbody tr").forEach(function (tr) {
        tr.style.display = !q || tr.getAttribute("data-such").indexOf(q) >= 0 ? "" : "none";
      });
    });
  }

  /* ---------- Übung 1: Gefährdungsübersicht ---------- */
  function renderUebersicht(el) {
    var u = R().uebersicht, idx = ui.objektIndex(), o = idx[u.ziel].obj;
    var sbx = GS.fallbeispiel.schutzbedarf.systeme.filter(function (x) { return x.id === u.ziel; })[0];
    var antw = GS.store.get("risiko.uebersicht", {});
    var geprueft = GS.store.get("risiko.uebersicht.geprueft", false);
    var richtig = 0;

    var html = '<section class="card"><h3>Übung 1: Gefährdungsübersicht für ' + ui.esc(u.ziel + " " + o.name) + "</h3>" +
      "<p>" + ui.esc(u.hinweis) + " Bewerte für eine Auswahl elementarer Gefährdungen, ob sie direkt, indirekt oder gar nicht auf das Zielobjekt einwirken.</p>" +
      '<p class="small"><span class="muted">Schutzbedarf:</span> V ' + sbBadge(sbx.loesung.v) + " I " + sbBadge(sbx.loesung.i) + " A " + sbBadge(sbx.loesung.a) + "</p>" +
      '<ul class="small muted"><li><b>direkt relevant</b>: wirkt ein und muss in der Risikoanalyse behandelt werden</li>' +
      "<li><b>indirekt relevant</b>: wirkt ein, geht aber nicht über andere (allgemeinere) Gefährdungen hinaus</li>" +
      "<li><b>nicht relevant</b>: kann nicht auf das Zielobjekt einwirken</li></ul></section>";

    html += '<div class="table-wrap"><table class="table uebung"><thead><tr><th>Gefährdung</th><th>Grundwerte</th><th style="width:330px">Relevanz</th></tr></thead><tbody>';
    u.eintraege.forEach(function (e) {
      var g = gef(e.g), a = antw[e.g], ok = geprueft && a === e.relevanz;
      if (ok) richtig++;
      html += '<tr class="' + (geprueft && a ? (ok ? "ok" : "nok") : "") + '"><td><span class="id">' + e.g + "</span> " + ui.esc(g.titel);
      if (geprueft && a) html += '<div class="feedback ' + (ok ? "ok" : "nok") + '">' + (ok ? "✓ " : "✗ Erwartet: " + RELEVANZ[e.relevanz] + ". ") + ui.esc(e.begruendung) + "</div>";
      html += "</td><td>" + g.gw.map(function (k) { return '<span class="gw-badge ' + k + '">' + GWN[k] + "</span>"; }).join(" ") + '</td><td><div class="seg">';
      Object.keys(RELEVANZ).forEach(function (k) {
        html += '<label class="' + (a === k ? "an" : "") + '"><input type="radio" name="rel-' + e.g + '" value="' + k + '"' + (a === k ? " checked" : "") + "> " + k + "</label>";
      });
      html += "</div></td></tr>";
    });
    html += "</tbody></table></div>";
    html += ui.aktionen(geprueft ? richtig + " von " + u.eintraege.length + " richtig" : "Noch nicht geprüft");

    if (geprueft) {
      html += '<section class="card"><h3>Zusätzliche Gefährdung aus dem Brainstorming</h3><p><span class="id">' + u.zusaetzlich.id + "</span> <strong>" +
        ui.esc(u.zusaetzlich.titel) + "</strong></p><p>" + ui.esc(u.zusaetzlich.text) + "</p>" +
        '<p class="muted small">Zusätzliche Gefährdungen ergeben sich aus dem konkreten Einsatzszenario und ergänzen die elementaren Gefährdungen.</p></section>';
    }
    el.innerHTML = html;

    el.querySelectorAll('input[type="radio"]').forEach(function (r) {
      r.addEventListener("change", function () {
        antw[r.name.slice(4)] = r.value;
        GS.store.set("risiko.uebersicht", antw);
        GS.store.set("risiko.uebersicht.geprueft", false);
        var y = window.scrollY; renderUebersicht(el); window.scrollTo(0, y);
      });
    });
    ui.bind(el, {
      pruefen: function () {
        GS.store.set("risiko.uebersicht.geprueft", true);
        if (u.eintraege.every(function (e) { return antw[e.g] === e.relevanz; })) ui.fortschritt(M, "uebersicht");
        renderUebersicht(el);
      },
      loesung: function () {
        var l = {}; u.eintraege.forEach(function (e) { l[e.g] = e.relevanz; });
        GS.store.set("risiko.uebersicht", l); GS.store.set("risiko.uebersicht.geprueft", true); renderUebersicht(el);
      },
      reset: function () { GS.store.set("risiko.uebersicht", {}); GS.store.set("risiko.uebersicht.geprueft", false); renderUebersicht(el); }
    });
  }

  function sbBadge(s) {
    var n = { n: "normal", h: "hoch", sh: "sehr hoch" };
    return '<span class="sb sb-' + s + '">' + n[s] + "</span>";
  }

  /* ---------- Übung 2: Risikoeinstufung ---------- */
  function renderEinstufung(el) {
    var idx = ui.objektIndex(), mx = MX();
    var antw = GS.store.get("risiko.einstufung", {});
    var geprueft = GS.store.get("risiko.einstufung.geprueft", false);
    var richtig = 0, punkte = [];

    var html = '<section class="card"><h3>Übung 2: Risikoeinstufung</h3>' +
      "<p>Schätze für vier Risiken Eintrittshäufigkeit und Schadenshöhe ein. Die Risikokategorie ergibt sich aus der Matrix. " +
      "Für die Schadenshöhe gelten die Schutzbedarfskategorien der Geschäftsführung: unter 50.000 € begrenzt, bis 500.000 € beträchtlich, darüber existenzbedrohend.</p>" +
      '<details class="hilfsmittel" open><summary><strong>Hilfsmittel: Kategorien für Eintrittshäufigkeit und Schadenshöhe</strong></summary>' + kategorien() + "</details></section>";

    html += '<div class="risiko-layout"><div class="risiko-karten">';
    R().risiken.forEach(function (x) {
      var a = antw[x.id] || {};
      var kat = GS.risikoKategorie(a.h, a.s);
      var ok = geprueft && a.h === x.h && a.s === x.s;
      if (ok) richtig++;
      if (a.h && a.s) punkte.push({ label: x.id, h: a.h, s: a.s, cls: geprueft ? (ok ? "ok" : "nok") : "" });
      html += '<section class="card objekt' + (geprueft ? (ok ? " ok" : " nok") : "") + '"><h3><span class="id">' + x.id + "</span> " + ui.esc(x.szenario) + "</h3>" +
        '<p class="small muted">Zielobjekt ' + ui.esc(x.ziel + " " + idx[x.ziel].obj.name) + " · " + x.g + " " + ui.esc(gef(x.g).titel) + "</p>" + ui.liste(x.fakten) +
        '<div class="eingabe drei"><label>Eintrittshäufigkeit<select data-r="' + x.id + '" data-f="h"><option value="">–</option>' +
        mx.haeufigkeit.map(function (h) { return '<option value="' + h + '"' + (a.h === h ? " selected" : "") + ">" + mx.namen[h] + "</option>"; }).join("") +
        '</select></label><label>Schadenshöhe<select data-r="' + x.id + '" data-f="s"><option value="">–</option>' +
        mx.schaden.map(function (s) { return '<option value="' + s + '"' + (a.s === s ? " selected" : "") + ">" + mx.namen[s] + "</option>"; }).join("") +
        "</select></label><label>Risiko" + '<span class="rk-anzeige">' + katBadge(kat) + "</span></label></div>";
      if (geprueft && (a.h || a.s)) {
        html += '<div class="feedback ' + (ok ? "ok" : "nok") + '">' + (ok ? "✓ " : "✗ Erwartet: " + mx.namen[x.h] + " × " + mx.namen[x.s] + " = " + mx.kategorien[GS.risikoKategorie(x.h, x.s)] + ". ") + ui.esc(x.begruendung) + "</div>";
      }
      html += "</section>";
    });
    html += '</div><aside class="risiko-matrix card"><h3>Deine Einstufung</h3>' + matrix(punkte) + "</aside></div>";
    html += ui.aktionen(geprueft ? richtig + " von " + R().risiken.length + " richtig" : "Noch nicht geprüft");
    el.innerHTML = html;

    el.querySelectorAll("select[data-r]").forEach(function (s) {
      s.addEventListener("change", function () {
        var r = s.getAttribute("data-r");
        antw[r] = antw[r] || {};
        antw[r][s.getAttribute("data-f")] = s.value;
        GS.store.set("risiko.einstufung", antw);
        GS.store.set("risiko.einstufung.geprueft", false);
        var y = window.scrollY; renderEinstufung(el); window.scrollTo(0, y);
      });
    });
    ui.bind(el, {
      pruefen: function () {
        GS.store.set("risiko.einstufung.geprueft", true);
        if (R().risiken.every(function (x) { var a = antw[x.id] || {}; return a.h === x.h && a.s === x.s; })) ui.fortschritt(M, "einstufung");
        renderEinstufung(el);
      },
      loesung: function () {
        var l = {}; R().risiken.forEach(function (x) { l[x.id] = { h: x.h, s: x.s }; });
        GS.store.set("risiko.einstufung", l); GS.store.set("risiko.einstufung.geprueft", true); renderEinstufung(el);
      },
      reset: function () { GS.store.set("risiko.einstufung", {}); GS.store.set("risiko.einstufung.geprueft", false); renderEinstufung(el); }
    });
  }

  /* ---------- Übung 3: Risikobehandlung ---------- */
  function renderBehandlung(el) {
    var opt = GS.inhalte[M].optionen;
    var antw = GS.store.get("risiko.behandlung", {});
    var geprueft = GS.store.get("risiko.behandlung.geprueft", false);
    var richtig = 0;

    var html = '<section class="card"><h3>Übung 3: Risikobehandlung</h3>' +
      "<p>Die Geschäftsführung hat zu den Risiken folgende Entscheidungen getroffen. Ordne jede Entscheidung der passenden Behandlungsoption zu.</p>" +
      ui.hilfsmittel(opt.map(function (o) { return o.k + " " + o.titel + ": " + o.text; }), "Hilfsmittel: Optionen der Risikobehandlung") + "</section>";

    R().entscheidungen.forEach(function (e) {
      var a = antw[e.id], ok = geprueft && a === e.option;
      if (ok) richtig++;
      html += '<section class="card objekt' + (geprueft && a ? (ok ? " ok" : " nok") : "") + '"><p><span class="id">' + e.id + "</span> " + ui.esc(e.text) + '</p><div class="seg">';
      opt.forEach(function (o) {
        html += '<label class="' + (a === o.k ? "an" : "") + '"><input type="radio" name="opt-' + e.id + '" value="' + o.k + '"' + (a === o.k ? " checked" : "") + "> " + o.k + " " + ui.esc(o.titel) + "</label>";
      });
      html += "</div>";
      if (geprueft && a) {
        var soll = ui.byId(opt.map(function (o) { return { id: o.k, o: o }; }), e.option).o;
        html += '<div class="feedback ' + (ok ? "ok" : "nok") + '">' + (ok ? "✓ " : "✗ Erwartet: " + e.option + " " + ui.esc(soll.titel) + ". ") + ui.esc(soll.text) + "</div>";
      }
      html += "</section>";
    });
    html += ui.aktionen(geprueft ? richtig + " von " + R().entscheidungen.length + " richtig" : "Noch nicht geprüft");
    el.innerHTML = html;

    el.querySelectorAll('input[type="radio"]').forEach(function (r) {
      r.addEventListener("change", function () {
        antw[r.name.slice(4)] = r.value;
        GS.store.set("risiko.behandlung", antw);
        GS.store.set("risiko.behandlung.geprueft", false);
        var y = window.scrollY; renderBehandlung(el); window.scrollTo(0, y);
      });
    });
    ui.bind(el, {
      pruefen: function () {
        GS.store.set("risiko.behandlung.geprueft", true);
        if (R().entscheidungen.every(function (e) { return antw[e.id] === e.option; })) ui.fortschritt(M, "behandlung");
        renderBehandlung(el);
      },
      loesung: function () {
        var l = {}; R().entscheidungen.forEach(function (e) { l[e.id] = e.option; });
        GS.store.set("risiko.behandlung", l); GS.store.set("risiko.behandlung.geprueft", true); renderBehandlung(el);
      },
      reset: function () { GS.store.set("risiko.behandlung", {}); GS.store.set("risiko.behandlung.geprueft", false); renderBehandlung(el); }
    });
  }

  /* ---------- Ergebnis: Risikoregister ---------- */
  function renderErgebnis(el) {
    var idx = ui.objektIndex(), mx = MX(), opt = GS.inhalte[M].optionen;
    var vor = [], nach = [];
    var html = '<section class="card"><h3>Risikoregister (Musterlösung)</h3>' +
      "<p>Vorher-Nachher-Vergleich: Die Einstufung wird nach der Behandlung wiederholt. Verbleibende Restrisiken legt der ISB der Geschäftsführung zur Akzeptanz vor; " +
      "die zusätzlichen Maßnahmen werden bei der Konsolidierung in das Sicherheitskonzept übernommen.</p></section>";

    html += '<div class="table-wrap"><table class="table"><thead><tr><th>Nr.</th><th>Risiko</th><th>Vorher</th><th>Behandlung</th><th>Maßnahmen</th><th>Nachher</th><th>Restrisiko</th></tr></thead><tbody>';
    R().register.forEach(function (rg) {
      var x = ui.byId(R().risiken, rg.id);
      var kv = GS.risikoKategorie(x.h, x.s), kn = GS.risikoKategorie(rg.nachher.h, rg.nachher.s);
      vor.push({ label: x.id, h: x.h, s: x.s });
      nach.push({ label: x.id, h: rg.nachher.h, s: rg.nachher.s });
      html += '<tr><td class="id">' + x.id + "</td><td>" + ui.esc(x.szenario) + '<br><small class="muted">' + ui.esc(x.ziel + " " + idx[x.ziel].obj.name + " · " + x.g) + "</small></td><td>" + katBadge(kv) +
        '<br><small class="muted">' + mx.namen[x.h] + " × " + mx.namen[x.s] + "</small></td><td>" +
        rg.optionen.map(function (k) { return '<span class="tag">' + k + " " + ui.esc(ui.byId(opt.map(function (o) { return { id: o.k, t: o.titel }; }), k).t) + "</span>"; }).join(" ") +
        '</td><td class="small">' + ui.esc(rg.massnahme) + "</td><td>" + katBadge(kn) + '<br><small class="muted">' + mx.namen[rg.nachher.h] + " × " + mx.namen[rg.nachher.s] +
        '</small></td><td class="small">' + ui.esc(rg.restrisiko) + "</td></tr>";
    });
    html += "</tbody></table></div>";

    html += '<div class="grid-2 matrizen"><section class="card">' + matrix(vor, "Vor der Behandlung") + '</section><section class="card">' + matrix(nach, "Nach der Behandlung") + "</section></div>";
    html += ui.animation("risikobehandlung");

    html += '<section class="card"><h3>Wie geht es weiter?</h3>' + ui.liste([
      "Konsolidierung: Maßnahmen auf Eignung, Zusammenwirken, Benutzerfreundlichkeit und Angemessenheit prüfen.",
      "IT-Grundschutz-Check für neue oder geänderte Anforderungen wiederholen.",
      "Umsetzung planen: Realisierungsplan mit Prioritäten, Verantwortlichen, Terminen und Kosten.",
      "Risiken beobachten: Das Risikoregister regelmäßig und anlassbezogen aktualisieren."
    ]) + "</section>";
    el.innerHTML = html;
  }

  var TABS = [
    { id: "grundlagen", titel: "Grundlagen", render: renderGrundlagen },
    { id: "uebersicht", titel: "Übung 1: Gefährdungsübersicht", render: renderUebersicht, prog: "uebersicht" },
    { id: "einstufung", titel: "Übung 2: Risikoeinstufung", render: renderEinstufung, prog: "einstufung" },
    { id: "behandlung", titel: "Übung 3: Behandlung", render: renderBehandlung, prog: "behandlung" },
    { id: "ergebnis", titel: "Risikoregister", render: renderErgebnis },
    { id: "quiz", titel: "Quiz", render: ui.quizTab(M), prog: "quiz" }
  ];

  return {
    render: function (root, tab) { ui.station(root, M, TABS, tab); },
    teilziele: ["uebersicht", "einstufung", "behandlung", "quiz"]
  };
})();
