/* Station 5 – Schutzbedarfsfeststellung */
window.GS = window.GS || {};
GS.module = GS.module || {};

GS.module.schutzbedarf = (function () {
  var ui = GS.ui;
  var STUFEN = { n: "normal", h: "hoch", sh: "sehr hoch" };
  var RANG = { n: 1, h: 2, sh: 3 };
  var GW = [
    { k: "v", name: "Vertraulichkeit" },
    { k: "i", name: "Integrität" },
    { k: "a", name: "Verfügbarkeit" }
  ];
  var EFFEKTE = { keiner: "kein Effekt", kumulation: "Kumulationseffekt", verteilung: "Verteilungseffekt" };

  function fb() { return GS.fallbeispiel; }
  function sb() { return GS.fallbeispiel.schutzbedarf; }

  function fortschritt() { return GS.store.get("progress.schutzbedarf", {}); }
  function setFortschritt(key) {
    var p = fortschritt(); p[key] = true;
    GS.store.set("progress.schutzbedarf", p);
    GS.app.refreshNav();
  }

  /* ---------- Helfer ---------- */
  function badge(stufe) {
    if (!stufe) return '<span class="sb sb-leer">–</span>';
    return '<span class="sb sb-' + stufe + '">' + STUFEN[stufe] + "</span>";
  }
  function badges3(w) {
    return GW.map(function (g) { return '<span class="sb-k">' + g.k.toUpperCase() + "</span>" + badge(w && w[g.k]); }).join(" ");
  }
  function maxStufe(liste) {
    var m = null;
    liste.forEach(function (s) { if (s && (!m || RANG[s] > RANG[m])) m = s; });
    return m;
  }
  function maxVon(werte) {
    var r = {};
    GW.forEach(function (g) { r[g.k] = maxStufe(werte.map(function (w) { return w && w[g.k]; })); });
    return r;
  }
  function select(attrs, wert) {
    var html = "<select " + attrs + '><option value="">–</option>';
    Object.keys(STUFEN).forEach(function (k) {
      html += '<option value="' + k + '"' + (wert === k ? " selected" : "") + ">" + STUFEN[k] + "</option>";
    });
    return html + "</select>";
  }
  function loesungPA(id) {
    return sb().prozesseAnwendungen.filter(function (x) { return x.id === id; })[0].loesung;
  }
  function loesungSys(id) {
    return sb().systeme.filter(function (x) { return x.id === id; })[0].loesung;
  }
  function anwendungenAuf(sid) {
    return Object.keys(fb().anwendungSysteme).filter(function (a) { return fb().anwendungSysteme[a].indexOf(sid) >= 0; });
  }
  function vmsAuf(sid) {
    return fb().systeme.filter(function (s) { return s.laeuftAuf === sid; }).map(function (s) { return s.id; });
  }
  function aktionen(geprueftText) {
    return '<div class="actions"><span class="muted">' + geprueftText + "</span>" +
      '<button class="btn secondary" data-act="loesung">Lösung anzeigen</button>' +
      '<button class="btn secondary" data-act="reset">Zurücksetzen</button>' +
      '<button class="btn" data-act="pruefen">Prüfen</button></div>';
  }
  function kategorienTabelle(offen) {
    var html = '<details class="card kategorien"' + (offen ? " open" : "") + "><summary><strong>Schutzbedarfskategorien der " +
      ui.esc(fb().unternehmen.name) + "</strong> <span class=\"muted\">(von der Geschäftsführung festgelegt)</span></summary>" +
      '<div class="table-wrap"><table class="table"><thead><tr><th>Stufe</th><th>Finanzielle Auswirkungen</th><th>Aufgabenerfüllung</th><th>Personenbezogene Daten</th><th>Außenwirkung</th></tr></thead><tbody>';
    sb().kategorien.forEach(function (k) {
      html += "<tr><td>" + badge(k.stufe) + "</td><td>" + ui.esc(k.finanziell) + "</td><td>" + ui.esc(k.aufgaben) +
        "</td><td>" + ui.esc(k.personendaten) + "</td><td>" + ui.esc(k.aussenwirkung) + "</td></tr>";
    });
    return html + "</tbody></table></div></details>";
  }

  /* ---------- Tab: Grundlagen ---------- */
  function renderGrundlagen(el) {
    var inh = GS.inhalte.schutzbedarf;
    var html = '<section class="card"><h3>Worum geht es?</h3><p>' + ui.esc(inh.ziel) + "</p>" +
      '<div class="stufen">';
    inh.stufen.forEach(function (s) { html += '<div class="stufe">' + badge(s.stufe) + "<span>" + ui.esc(s.text) + "</span></div>"; });
    html += "</div></section>";

    html += '<section class="card"><h3>Vorgehen</h3><ol class="flow">';
    inh.vorgehen.forEach(function (t) { html += "<li><strong>" + ui.esc(t.titel) + "</strong><span>" + ui.esc(t.text) + "</span></li>"; });
    html += "</ol></section>";

    html += '<section class="card"><h3>Vererbung des Schutzbedarfs</h3><div class="effekte">';
    inh.effekte.forEach(function (e) { html += '<div class="effekt"><strong>' + ui.esc(e.titel) + "</strong><p>" + ui.esc(e.text) + "</p></div>"; });
    html += "</div></section>";
    html += ui.animation("vererbung");

    html += '<div class="grid-2"><section class="card"><h3>Schadensszenarien</h3><p>Für jeden Grundwert wird geprüft, welche Schäden in diesen Szenarien entstehen können:</p><ul>';
    inh.szenarien.forEach(function (s) { html += "<li>" + ui.esc(s) + "</li>"; });
    html += '</ul></section><section class="card"><h3>Praxistipps</h3><ul>';
    inh.praxistipps.forEach(function (s) { html += "<li>" + ui.esc(s) + "</li>"; });
    html += "</ul></section></div>";

    html += '<div class="actions right"><button class="btn" data-goto="prozesse">Weiter zu Übung 1: Prozesse und Anwendungen →</button></div>';
    el.innerHTML = html;
  }

  /* ---------- Tab: Übung 1 Prozesse und Anwendungen ---------- */
  function renderPA(el) {
    var idx = ui.objektIndex();
    var antw = GS.store.get("sb.pa", {});
    var geprueft = GS.store.get("sb.pa.geprueft", false);
    var gesamt = 0, richtig = 0;

    var html = '<section class="card"><h3>Übung 1: Schutzbedarf der Geschäftsprozesse und Anwendungen</h3>' +
      "<p>Lies die Fakten aus den Gesprächen mit den Fachverantwortlichen und stufe jeden Grundwert anhand der Schutzbedarfskategorien ein.</p></section>" +
      kategorienTabelle(true);

    sb().prozesseAnwendungen.forEach(function (x) {
      var e = idx[x.id], a = antw[x.id] || {};
      html += '<section class="card objekt"><h3><span class="id">' + x.id + "</span> " + ui.esc(e.obj.name) +
        ' <span class="badge neutral">' + ui.esc(e.kat) + '</span></h3><div class="table-wrap"><table class="table gw"><tbody>';
      GW.forEach(function (g) {
        var cls = "", fbk = "";
        gesamt++;
        if (geprueft && a[g.k]) {
          if (a[g.k] === x.loesung[g.k]) { cls = "ok"; richtig++; }
          else { cls = "nok"; fbk = '<div class="feedback nok">✗ Erwartet: ' + STUFEN[x.loesung[g.k]] + "</div>"; }
        }
        html += '<tr class="' + cls + '"><th scope="row">' + g.name + "</th><td>" + ui.esc(x.fakten[g.k]) + fbk + "</td><td class=\"sel\">" +
          select('data-o="' + x.id + '" data-g="' + g.k + '" aria-label="' + g.name + " " + x.id + '"', a[g.k]) + "</td></tr>";
      });
      html += "</tbody></table></div></section>";
    });

    html += aktionen(geprueft ? richtig + " von " + gesamt + " richtig" : "Noch nicht geprüft");
    if (geprueft && richtig === gesamt) {
      html += '<div class="callout ok"><strong>Alles richtig.</strong> Beachte: Die Anwendungen übernehmen hier den Schutzbedarf der Prozesse, die sie unterstützen. ' +
        "Der Verzeichnisdienst A4 ist die Ausnahme – er wird von beiden Prozessen benötigt und hat wegen der zentralen Anmeldung eine hohe Verfügbarkeit.</div>";
    }
    el.innerHTML = html;

    el.querySelectorAll("select[data-o]").forEach(function (s) {
      s.addEventListener("change", function () {
        var o = s.getAttribute("data-o");
        antw[o] = antw[o] || {};
        antw[o][s.getAttribute("data-g")] = s.value;
        GS.store.set("sb.pa", antw);
        if (geprueft) { GS.store.set("sb.pa.geprueft", false); renderPA(el); }
      });
    });
    bindAktionen(el, {
      pruefen: function () {
        GS.store.set("sb.pa.geprueft", true);
        var ok = sb().prozesseAnwendungen.every(function (x) {
          return GW.every(function (g) { return (antw[x.id] || {})[g.k] === x.loesung[g.k]; });
        });
        if (ok) setFortschritt("pa");
        renderPA(el);
      },
      loesung: function () {
        var l = {};
        sb().prozesseAnwendungen.forEach(function (x) { l[x.id] = Object.assign({}, x.loesung); });
        GS.store.set("sb.pa", l); GS.store.set("sb.pa.geprueft", true); renderPA(el);
      },
      reset: function () { GS.store.set("sb.pa", {}); GS.store.set("sb.pa.geprueft", false); renderPA(el); }
    });
  }

  /* ---------- Tab: Übung 2 IT-Systeme ---------- */
  function renderSys(el) {
    var antw = GS.store.get("sb.sys", {});
    var geprueft = GS.store.get("sb.sys.geprueft", false);
    var richtig = 0;

    var html = '<section class="card"><h3>Übung 2: Schutzbedarf der IT-Systeme</h3>' +
      "<p>Der Vorschlag nach dem <strong>Maximumprinzip</strong> wird aus der Musterlösung von Übung 1 berechnet. " +
      "Prüfe für jedes System, ob ein <strong>Kumulations-</strong> oder <strong>Verteilungseffekt</strong> vorliegt, und lege den endgültigen Schutzbedarf fest. " +
      "Für den Host S1 wird der Vorschlag aus deinen Eingaben für die virtuellen Server berechnet.</p>" +
      ui.hilfsmittel(GS.inhalte.schutzbedarf.effekte.map(function (e) { return e.titel + ": " + e.text; }), "Hilfsmittel: Maximumprinzip, Kumulations- und Verteilungseffekt") + "</section>" +
      kategorienTabelle(false);

    html += '<div class="grid-2 sys-grid">';
    sb().systeme.forEach(function (x) {
      var s = ui.byId(fb().systeme, x.id), a = antw[x.id] || {};
      var apps = anwendungenAuf(x.id), vms = vmsAuf(x.id);
      var quellen, vorschlag;
      if (vms.length) {
        quellen = vms.map(function (v) { return ui.label(v); }).join(", ") + " (virtuelle Server)";
        vorschlag = maxVon(vms.map(function (v) { return antw[v]; }));
      } else {
        quellen = apps.map(function (id) { return ui.label(id); }).join(", ");
        vorschlag = maxVon(apps.map(loesungPA));
      }
      var ok = geprueft && GW.every(function (g) { return a[g.k] === x.loesung[g.k]; }) && a.effekt === x.effekt;
      if (ok) richtig++;
      var cls = geprueft ? (ok ? " ok" : " nok") : "";

      html += '<section class="card objekt' + cls + '"><h3><span class="id">' + x.id + "</span> " + ui.esc(s.name) +
        (s.anzahl > 1 ? ' <span class="muted">(' + s.anzahl + " Geräte)</span>" : "") + "</h3>" +
        '<p class="fakt">' + ui.esc(x.fakten) + "</p>" +
        '<p class="small"><span class="muted">Abhängig von:</span> ' + ui.esc(quellen) + "</p>" +
        '<p class="small"><span class="muted">Maximumprinzip:</span> ' + badges3(vorschlag) + "</p>" +
        '<div class="eingabe">';
      GW.forEach(function (g) {
        html += "<label>" + g.name + select('data-o="' + x.id + '" data-g="' + g.k + '"', a[g.k]) + "</label>";
      });
      html += '<label>Effekt<select data-o="' + x.id + '" data-g="effekt"><option value="">–</option>';
      Object.keys(EFFEKTE).forEach(function (k) {
        html += '<option value="' + k + '"' + (a.effekt === k ? " selected" : "") + ">" + EFFEKTE[k] + "</option>";
      });
      html += "</select></label></div>";
      if (geprueft) {
        html += '<div class="feedback ' + (ok ? "ok" : "nok") + '">' + (ok ? "✓ " : "✗ Erwartet: " + badges3(x.loesung) + ", " + EFFEKTE[x.effekt] + ". ") +
          ui.esc(x.begruendung) + "</div>";
      }
      html += "</section>";
    });
    html += "</div>";

    html += aktionen(geprueft ? richtig + " von " + sb().systeme.length + " Systemen richtig" : "Noch nicht geprüft");
    el.innerHTML = html;

    el.querySelectorAll("select[data-o]").forEach(function (sel) {
      sel.addEventListener("change", function () {
        var o = sel.getAttribute("data-o");
        antw[o] = antw[o] || {};
        antw[o][sel.getAttribute("data-g")] = sel.value;
        GS.store.set("sb.sys", antw);
        GS.store.set("sb.sys.geprueft", false);
        var y = window.scrollY;
        renderSys(el);
        window.scrollTo(0, y);
      });
    });
    bindAktionen(el, {
      pruefen: function () {
        GS.store.set("sb.sys.geprueft", true);
        var ok = sb().systeme.every(function (x) {
          var a = antw[x.id] || {};
          return a.effekt === x.effekt && GW.every(function (g) { return a[g.k] === x.loesung[g.k]; });
        });
        if (ok) setFortschritt("sys");
        renderSys(el);
      },
      loesung: function () {
        var l = {};
        sb().systeme.forEach(function (x) { l[x.id] = Object.assign({ effekt: x.effekt }, x.loesung); });
        GS.store.set("sb.sys", l); GS.store.set("sb.sys.geprueft", true); renderSys(el);
      },
      reset: function () { GS.store.set("sb.sys", {}); GS.store.set("sb.sys.geprueft", false); renderSys(el); }
    });
  }

  /* ---------- Tab: Übung 3 Räume und Verbindungen ---------- */
  function renderRK(el) {
    var antw = GS.store.get("sb.rk", {});
    var geprueft = GS.store.get("sb.rk.geprueft", false);
    var richtig = 0, gesamt = sb().raeume.length + sb().verbindungen.length;

    var html = '<section class="card"><h3>Übung 3: Räume und Kommunikationsverbindungen</h3>' +
      "<p>Grundlage ist die Musterlösung aus Übung 2. Räume erben den Schutzbedarf der Systeme, die sich darin befinden oder dort genutzt werden. " +
      "Bei den Verbindungen markierst du alle Kriterien, die sie zu einer <strong>kritischen Verbindung</strong> machen.</p></section>";

    html += "<h4>Räume</h4><div class=\"grid-3\">";
    sb().raeume.forEach(function (x) {
      var r = ui.byId(fb().raeume, x.id), a = antw[x.id] || {};
      var inRaum = ui.systemeImRaum(x.id);
      var ok = geprueft && GW.every(function (g) { return a[g.k] === x.loesung[g.k]; });
      if (ok) richtig++;
      html += '<section class="card objekt' + (geprueft ? (ok ? " ok" : " nok") : "") + '"><h3><span class="id">' + x.id + "</span> " + ui.esc(r.name) + "</h3>" +
        '<table class="mini">';
      inRaum.forEach(function (s) {
        html += '<tr><td><span class="id">' + s.id + "</span> " + ui.esc(s.name) + "</td><td>" + badges3(loesungSys(s.id)) + "</td></tr>";
      });
      html += '</table><div class="eingabe">';
      GW.forEach(function (g) { html += "<label>" + g.name + select('data-o="' + x.id + '" data-g="' + g.k + '"', a[g.k]) + "</label>"; });
      html += "</div>";
      if (geprueft) html += '<div class="feedback ' + (ok ? "ok" : "nok") + '">' + (ok ? "✓ " : "✗ Erwartet: " + badges3(x.loesung) + ". ") + ui.esc(x.begruendung) + "</div>";
      html += "</section>";
    });
    html += "</div>";

    html += "<h4>Kommunikationsverbindungen</h4><div class=\"grid-2\">";
    sb().verbindungen.forEach(function (x) {
      var k = ui.byId(fb().verbindungen, x.id), gew = antw[x.id] || [];
      var ok = geprueft && gew.slice().sort().join() === x.loesung.slice().sort().join();
      if (ok) richtig++;
      html += '<section class="card objekt' + (geprueft ? (ok ? " ok" : " nok") : "") + '"><h3><span class="id">' + x.id + "</span> " + ui.esc(k.name) + "</h3>" +
        '<p class="small muted">' + ui.esc(k.von + " → " + k.nach + " · " + k.beschreibung) + "</p>";
      sb().kriterien.forEach(function (kr) {
        var an = gew.indexOf(kr.id) >= 0, soll = x.loesung.indexOf(kr.id) >= 0, c = "";
        if (geprueft) c = an && soll ? "ok" : an && !soll ? "nok" : !an && soll ? "fehlt" : "";
        html += '<label class="check ' + c + '"><input type="checkbox" data-k="' + x.id + '" value="' + kr.id + '"' + (an ? " checked" : "") + "> " + ui.esc(kr.text) + "</label>";
      });
      if (geprueft) html += '<div class="feedback ' + (ok ? "ok" : "nok") + '">' + (ok ? "✓ " : "✗ ") + ui.esc(x.begruendung) + "</div>";
      html += "</section>";
    });
    html += "</div>";

    html += aktionen(geprueft ? richtig + " von " + gesamt + " richtig" : "Noch nicht geprüft");
    el.innerHTML = html;

    el.querySelectorAll("select[data-o]").forEach(function (sel) {
      sel.addEventListener("change", function () {
        var o = sel.getAttribute("data-o");
        antw[o] = antw[o] || {};
        antw[o][sel.getAttribute("data-g")] = sel.value;
        GS.store.set("sb.rk", antw);
        if (geprueft) { GS.store.set("sb.rk.geprueft", false); renderRK(el); }
      });
    });
    el.querySelectorAll("input[data-k]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var k = cb.getAttribute("data-k"), list = antw[k] || [];
        list = list.filter(function (x) { return x !== cb.value; });
        if (cb.checked) list.push(cb.value);
        antw[k] = list;
        GS.store.set("sb.rk", antw);
        if (geprueft) { GS.store.set("sb.rk.geprueft", false); renderRK(el); }
      });
    });
    bindAktionen(el, {
      pruefen: function () {
        GS.store.set("sb.rk.geprueft", true);
        var ok = sb().raeume.every(function (x) { return GW.every(function (g) { return (antw[x.id] || {})[g.k] === x.loesung[g.k]; }); }) &&
          sb().verbindungen.every(function (x) { return (antw[x.id] || []).slice().sort().join() === x.loesung.slice().sort().join(); });
        if (ok) setFortschritt("rk");
        renderRK(el);
      },
      loesung: function () {
        var l = {};
        sb().raeume.forEach(function (x) { l[x.id] = Object.assign({}, x.loesung); });
        sb().verbindungen.forEach(function (x) { l[x.id] = x.loesung.slice(); });
        GS.store.set("sb.rk", l); GS.store.set("sb.rk.geprueft", true); renderRK(el);
      },
      reset: function () { GS.store.set("sb.rk", {}); GS.store.set("sb.rk.geprueft", false); renderRK(el); }
    });
  }

  /* ---------- Tab: Ergebnis ---------- */
  function renderErgebnis(el) {
    var idx = ui.objektIndex();
    var zeilen = [];
    sb().prozesseAnwendungen.forEach(function (x) { zeilen.push({ id: x.id, w: x.loesung, hinweis: "Schadensszenarien" }); });
    sb().systeme.forEach(function (x) { zeilen.push({ id: x.id, w: x.loesung, hinweis: x.effekt !== "keiner" ? EFFEKTE[x.effekt] + " (Verfügbarkeit)" : "Maximumprinzip" }); });
    sb().raeume.forEach(function (x) { zeilen.push({ id: x.id, w: x.loesung, hinweis: "Maximumprinzip" }); });

    var html = '<section class="card"><h3>Ergebnis der Schutzbedarfsfeststellung</h3>' +
      "<p>Diese Tabelle ist die Eingabe für die Modellierung (Station 6). Zielobjekte mit hohem oder sehr hohem Schutzbedarf sind für die Risikoanalyse (Station 8) vorgemerkt.</p></section>";
    html += '<div class="table-wrap"><table class="table"><thead><tr><th>Art</th><th>ID</th><th>Objekt</th><th>Vertraulichkeit</th><th>Integrität</th><th>Verfügbarkeit</th><th>Herleitung</th><th>Risikoanalyse</th></tr></thead><tbody>';
    zeilen.forEach(function (z) {
      var e = idx[z.id];
      var ra = ["v", "i", "a"].some(function (k) { return RANG[z.w[k]] >= 2; });
      html += "<tr><td class=\"muted\">" + ui.esc(e.kat) + '</td><td class="id">' + z.id + "</td><td>" + ui.esc(e.obj.name) + "</td><td>" + badge(z.w.v) +
        "</td><td>" + badge(z.w.i) + "</td><td>" + badge(z.w.a) + "</td><td class=\"small\">" + ui.esc(z.hinweis) + "</td><td>" +
        (ra ? '<span class="pill warn">vorgemerkt</span>' : '<span class="muted">–</span>') + "</td></tr>";
    });
    html += "</tbody></table></div>";

    html += "<h4>Kritische Kommunikationsverbindungen</h4><div class=\"table-wrap\"><table class=\"table\"><thead><tr><th>ID</th><th>Verbindung</th><th>Kriterien</th></tr></thead><tbody>";
    sb().verbindungen.forEach(function (x) {
      var k = ui.byId(fb().verbindungen, x.id);
      var krit = x.loesung.map(function (id) { return ui.byId(sb().kriterien, id).text; });
      html += '<tr><td class="id">' + x.id + "</td><td>" + ui.esc(k.name) + "</td><td>" + ui.esc(krit.join("; ")) + "</td></tr>";
    });
    html += "</tbody></table></div>";
    el.innerHTML = html;
  }

  /* ---------- Tab: Quiz ---------- */
  function renderQuiz(el) {
    el.innerHTML = '<section class="card"><h3>Lernkontrolle</h3><p class="muted">Jede Frage hat genau eine richtige Antwort.</p></section><div id="quiz"></div>';
    ui.quiz(el.querySelector("#quiz"), GS.inhalte.schutzbedarf.quiz, "schutzbedarf.quiz", function () { setFortschritt("quiz"); });
  }

  function bindAktionen(el, fns) {
    Object.keys(fns).forEach(function (k) {
      var b = el.querySelector('[data-act="' + k + '"]');
      if (b) b.addEventListener("click", fns[k]);
    });
  }

  var TABS = [
    { id: "grundlagen", titel: "Grundlagen", render: renderGrundlagen },
    { id: "prozesse", titel: "Übung 1: Prozesse & Anwendungen", render: renderPA, prog: "pa" },
    { id: "systeme", titel: "Übung 2: IT-Systeme", render: renderSys, prog: "sys" },
    { id: "raeume", titel: "Übung 3: Räume & Verbindungen", render: renderRK, prog: "rk" },
    { id: "ergebnis", titel: "Ergebnis", render: renderErgebnis },
    { id: "quiz", titel: "Quiz", render: renderQuiz, prog: "quiz" }
  ];

  function render(root, tabId) {
    var aktiv = tabId || "grundlagen";
    var p = fortschritt();
    root.innerHTML = '<div class="tabbar"></div><div class="tabpanel"></div>';
    ui.tabs(root.querySelector(".tabbar"),
      TABS.map(function (t) { return { id: t.id, titel: t.titel, done: t.prog && p[t.prog] }; }),
      aktiv,
      function (id) { location.hash = GS.ui.stationHref("schutzbedarf", id); });
    var tab = TABS.filter(function (t) { return t.id === aktiv; })[0] || TABS[0];
    var panel = root.querySelector(".tabpanel");
    tab.render(panel);
    var aktivTab = root.querySelector(".tab.active");
    if (aktivTab && aktivTab.scrollIntoView) aktivTab.scrollIntoView({ block: "nearest", inline: "center" });
    panel.querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () { location.hash = GS.ui.stationHref("schutzbedarf", b.getAttribute("data-goto")); });
    });
  }

  return {
    render: render,
    teilziele: ["pa", "sys", "rk", "quiz"],
    /* für Tests */
    _maxVon: maxVon
  };
})();
