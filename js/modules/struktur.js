/* Station 4 – Strukturanalyse */
window.GS = window.GS || {};
GS.module = GS.module || {};

GS.module.struktur = (function () {
  var ui = GS.ui;

  function fortschritt() { return GS.store.get("progress.struktur", {}); }
  function setFortschritt(key) {
    var p = fortschritt(); p[key] = true;
    GS.store.set("progress.struktur", p);
    GS.app.refreshNav();
  }

  /* ---------- Tab: Grundlagen ---------- */
  function renderGrundlagen(el) {
    var inh = GS.inhalte.struktur;
    var html = '<section class="card"><h3>Worum geht es?</h3><p>' + ui.esc(inh.ziel) + "</p></section>";

    html += '<section class="card"><h3>Teilschritte</h3><ol class="flow">';
    inh.teilschritte.forEach(function (t) {
      html += "<li><strong>" + ui.esc(t.titel) + "</strong><span>" + ui.esc(t.text) + "</span></li>";
    });
    html += "</ol></section>";

    html += '<div class="grid-2"><section class="card"><h3>Kriterien für die Gruppenbildung</h3>' +
      "<p>Objekte dürfen zu einer Gruppe zusammengefasst werden, wenn sie</p><ul>";
    inh.gruppenkriterien.forEach(function (k) { html += "<li>" + ui.esc(k) + "</li>"; });
    html += "</ul><p class=\"muted\">haben. Gruppen reduzieren den Aufwand, ohne die Aussagekraft zu verlieren.</p></section>";

    html += '<section class="card"><h3>Praxistipps</h3><ul>';
    inh.praxistipps.forEach(function (k) { html += "<li>" + ui.esc(k) + "</li>"; });
    html += "</ul></section></div>";

    html += '<div class="actions right"><button class="btn" data-goto="gruppen">Weiter zu Übung 1: Gruppenbildung →</button></div>';
    el.innerHTML = html;
  }

  /* ---------- Tab: Übung 1 Gruppenbildung ---------- */
  function renderGruppen(el) {
    var fb = GS.fallbeispiel;
    var antworten = GS.store.get("struktur.gruppen", {});
    var geprueft = GS.store.get("struktur.gruppen.geprueft", false);

    var optionen = '<option value="">– Zielobjekt wählen –</option>';
    fb.systeme.forEach(function (s) {
      optionen += '<option value="' + s.id + '">' + ui.esc(s.id + " " + s.name) + "</option>";
    });

    var html = '<section class="card"><h3>Übung 1: Gruppenbildung</h3>' +
      "<p>Die IT-Abteilung der " + ui.esc(fb.unternehmen.name) +
      " hat eine Inventarliste geliefert. Ordne jeden Eintrag dem passenden Zielobjekt zu. " +
      "Mehrere Einträge dürfen dasselbe Zielobjekt erhalten, wenn die Kriterien für die Gruppenbildung erfüllt sind.</p>" +
      ui.hilfsmittel(["Objekte dürfen zu einer Gruppe zusammengefasst werden, wenn sie (BSI-Standard 200-2, Kap. 8.1):"].concat(GS.inhalte.struktur.gruppenkriterien.map(function (k) { return "– " + k; })),
        "Hilfsmittel: Kriterien für die Gruppenbildung") + "</section>";

    html += '<table class="table uebung"><thead><tr><th>Inventareintrag</th><th style="width:260px">Zielobjekt</th></tr></thead><tbody>';
    var richtig = 0;
    fb.rohinventar.forEach(function (it) {
      var a = antworten[it.id] || "";
      var status = "";
      if (geprueft && a) status = a === it.loesung ? "ok" : "nok";
      if (status === "ok") richtig++;
      html += '<tr class="' + status + '"><td>' + ui.esc(it.text);
      if (geprueft && a) {
        html += '<div class="feedback ' + status + '">' +
          (status === "ok" ? "✓ " : "✗ Erwartet: " + ui.esc(ui.label(it.loesung)) + " – ") +
          ui.esc(it.begruendung) + "</div>";
      }
      html += '</td><td><select data-item="' + it.id + '" aria-label="Zielobjekt für ' + it.id + '">' +
        optionen.replace('value="' + a + '"', 'value="' + a + '" selected') + "</select></td></tr>";
    });
    html += "</tbody></table>";

    html += '<div class="actions"><span class="muted">' +
      (geprueft ? richtig + " von " + fb.rohinventar.length + " richtig" : "Noch nicht geprüft") + "</span>" +
      '<button class="btn secondary" data-act="loesung">Lösung anzeigen</button>' +
      '<button class="btn secondary" data-act="reset">Zurücksetzen</button>' +
      '<button class="btn" data-act="pruefen">Prüfen</button></div>';

    if (geprueft && richtig === fb.rohinventar.length) {
      html += '<div class="callout ok"><strong>Gut gemacht.</strong> Aus 9 Inventareinträgen mit über 70 Geräten sind 8 Zielobjekte geworden. ' +
        'Die 38 Verwaltungs-PCs werden ab jetzt als eine Gruppe C1 betrachtet.</div>';
    }
    el.innerHTML = html;

    el.querySelectorAll("select[data-item]").forEach(function (s) {
      s.addEventListener("change", function () {
        antworten[s.getAttribute("data-item")] = s.value;
        GS.store.set("struktur.gruppen", antworten);
        GS.store.set("struktur.gruppen.geprueft", false);
        renderGruppen(el);
      });
    });
    el.querySelector('[data-act="pruefen"]').addEventListener("click", function () {
      GS.store.set("struktur.gruppen.geprueft", true);
      var alle = fb.rohinventar.every(function (it) { return antworten[it.id] === it.loesung; });
      if (alle) setFortschritt("gruppen");
      renderGruppen(el);
    });
    el.querySelector('[data-act="loesung"]').addEventListener("click", function () {
      fb.rohinventar.forEach(function (it) { antworten[it.id] = it.loesung; });
      GS.store.set("struktur.gruppen", antworten);
      GS.store.set("struktur.gruppen.geprueft", true);
      renderGruppen(el);
    });
    el.querySelector('[data-act="reset"]').addEventListener("click", function () {
      GS.store.set("struktur.gruppen", {});
      GS.store.set("struktur.gruppen.geprueft", false);
      antworten = {};
      renderGruppen(el);
    });
  }

  /* ---------- Tab: Übung 2 Abhängigkeiten ---------- */
  function renderAbhaengigkeiten(el) {
    var fb = GS.fallbeispiel;
    var auswahl = GS.store.get("struktur.matrix", {});
    var geprueft = GS.store.get("struktur.matrix.geprueft", false);
    var graphFrei = GS.store.get("struktur.matrix.graph", false);

    var html = '<section class="card"><h3>Übung 2: Welche Anwendung läuft auf welchen IT-Systemen?</h3>' +
      "<p>Markiere für jede Anwendung die IT-Systeme, auf denen sie betrieben oder genutzt wird. " +
      "Der Virtualisierungshost S1 fehlt in der Matrix bewusst: Er ist über die Beziehung „VM läuft auf Host“ angebunden.</p></section>";

    html += '<div class="table-wrap"><table class="table matrix gleich"><colgroup><col class="c-erste">' + fb.matrixSpalten.map(function () { return "<col>"; }).join("") +
      '</colgroup><thead><tr><th scope="col">Anwendung</th>';
    fb.matrixSpalten.forEach(function (sid) {
      var s = ui.byId(fb.systeme, sid);
      html += '<th title="' + ui.esc(s.name) + '"><span class="id">' + sid + "</span><small>" + ui.esc(s.name) + "</small></th>";
    });
    html += "</tr></thead><tbody>";

    var fehler = 0;
    fb.anwendungen.forEach(function (a) {
      var gew = auswahl[a.id] || [];
      var soll = fb.anwendungSysteme[a.id];
      html += "<tr><th scope=\"row\"><span class=\"id\">" + a.id + "</span> " + ui.esc(a.name) + "</th>";
      fb.matrixSpalten.forEach(function (sid) {
        var an = gew.indexOf(sid) >= 0, istSoll = soll.indexOf(sid) >= 0, cls = "";
        if (geprueft) {
          if (an && istSoll) cls = "ok";
          else if (an && !istSoll) { cls = "nok"; fehler++; }
          else if (!an && istSoll) { cls = "fehlt"; fehler++; }
        }
        html += '<td class="' + cls + '"><input type="checkbox" data-a="' + a.id + '" data-s="' + sid + '"' +
          (an ? " checked" : "") + ' aria-label="' + ui.esc(a.name + " auf " + sid) + '"></td>';
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";

    if (geprueft) {
      html += '<p class="legende"><span class="sw ok"></span> richtig <span class="sw nok"></span> zu viel <span class="sw fehlt"></span> fehlt</p>';
    }

    html += '<div class="actions"><span class="muted">' +
      (geprueft ? (fehler === 0 ? "Alles richtig" : fehler + " Abweichung(en)") : "Noch nicht geprüft") + "</span>" +
      '<button class="btn secondary" data-act="loesung">Lösung anzeigen</button>' +
      '<button class="btn secondary" data-act="reset">Zurücksetzen</button>' +
      '<button class="btn" data-act="pruefen">Prüfen</button></div>';

    html += '<section class="card"><h3>Abhängigkeitsgraph</h3>';
    if (graphFrei) {
      html += '<p class="muted">Klicke auf ein Objekt, um alle Objekte hervorzuheben, mit denen es direkt oder indirekt verbunden ist.</p>' +
        '<div id="graph" class="graph"></div><div id="graph-info" class="graph-info"></div>';
    } else {
      html += '<p class="muted">Der Graph wird angezeigt, sobald die Matrix korrekt ausgefüllt ist oder die Lösung angezeigt wurde.</p>';
    }
    html += "</section>";
    el.innerHTML = html;

    if (graphFrei) zeichneGraph(el.querySelector("#graph"), el.querySelector("#graph-info"));

    el.querySelectorAll("input[type=checkbox]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var a = cb.getAttribute("data-a"), s = cb.getAttribute("data-s");
        var list = auswahl[a] || [];
        if (cb.checked) { if (list.indexOf(s) < 0) list.push(s); }
        else list = list.filter(function (x) { return x !== s; });
        auswahl[a] = list;
        GS.store.set("struktur.matrix", auswahl);
        if (geprueft) { GS.store.set("struktur.matrix.geprueft", false); renderAbhaengigkeiten(el); }
      });
    });
    el.querySelector('[data-act="pruefen"]').addEventListener("click", function () {
      GS.store.set("struktur.matrix.geprueft", true);
      var ok = fb.anwendungen.every(function (a) {
        var g = (auswahl[a.id] || []).slice().sort().join(",");
        return g === fb.anwendungSysteme[a.id].slice().sort().join(",");
      });
      if (ok) { GS.store.set("struktur.matrix.graph", true); setFortschritt("matrix"); }
      renderAbhaengigkeiten(el);
    });
    el.querySelector('[data-act="loesung"]').addEventListener("click", function () {
      var l = {};
      Object.keys(fb.anwendungSysteme).forEach(function (k) { l[k] = fb.anwendungSysteme[k].slice(); });
      GS.store.set("struktur.matrix", l);
      GS.store.set("struktur.matrix.geprueft", true);
      GS.store.set("struktur.matrix.graph", true);
      renderAbhaengigkeiten(el);
    });
    el.querySelector('[data-act="reset"]').addEventListener("click", function () {
      GS.store.set("struktur.matrix", {});
      GS.store.set("struktur.matrix.geprueft", false);
      GS.store.set("struktur.matrix.graph", false);
      renderAbhaengigkeiten(el);
    });
  }

  /* Kanten "hängt ab von": GP -> A -> System -> Host -> Raum */
  function kanten() {
    var fb = GS.fallbeispiel, k = [];
    fb.prozesse.forEach(function (p) { p.anwendungen.forEach(function (a) { k.push([p.id, a, "nutzt"]); }); });
    Object.keys(fb.anwendungSysteme).forEach(function (a) {
      fb.anwendungSysteme[a].forEach(function (s) { k.push([a, s, "läuft auf / genutzt an"]); });
    });
    fb.systeme.forEach(function (s) {
      if (s.laeuftAuf) k.push([s.id, s.laeuftAuf, "läuft auf"]);
      if (s.raum) k.push([s.id, s.raum, "steht in"]);
    });
    fb.raeume.forEach(function (r) { (r.genutzt || []).forEach(function (s) { k.push([s, r.id, "wird genutzt an"]); }); });
    return k;
  }

  function zeichneGraph(host, info) {
    var fb = GS.fallbeispiel;
    var spalten = [
      { titel: "Geschäftsprozesse", items: fb.prozesse },
      { titel: "Anwendungen", items: fb.anwendungen },
      { titel: "IT-Systeme", items: fb.systeme },
      { titel: "Räume", items: fb.raeume }
    ];
    var W = 1000, nodeW = 220, nodeH = 36, gapY = 14, top = 44;
    var colX = [10, 265, 520, 775];
    var maxRows = 8;
    var H = top + maxRows * (nodeH + gapY) + 10;
    var pos = {};

    spalten.forEach(function (sp, ci) {
      var total = sp.items.length * (nodeH + gapY) - gapY;
      var offset = top + ((maxRows * (nodeH + gapY) - gapY) - total) / 2;
      sp.items.forEach(function (o, ri) {
        pos[o.id] = { x: colX[ci], y: offset + ri * (nodeH + gapY), col: ci, obj: o };
      });
    });

    var ks = kanten();
    var svg = '<svg viewBox="0 0 ' + W + " " + H + '" role="group" aria-label="Abhängigkeitsgraph des Informationsverbunds">';
    spalten.forEach(function (sp, ci) {
      svg += '<text class="col-title" x="' + (colX[ci] + nodeW / 2) + '" y="22" text-anchor="middle">' + ui.esc(sp.titel) + "</text>";
    });

    ks.forEach(function (e, i) {
      var a = pos[e[0]], b = pos[e[1]], d;
      if (!a || !b) return;
      if (a.col === b.col) {
        var x = a.x + nodeW, y1 = a.y + nodeH / 2, y2 = b.y + nodeH / 2;
        d = "M" + x + "," + y1 + " C" + (x + 40) + "," + y1 + " " + (x + 40) + "," + y2 + " " + x + "," + y2;
      } else {
        var x1 = a.x + nodeW, yA = a.y + nodeH / 2, x2 = b.x, yB = b.y + nodeH / 2, mx = (x1 + x2) / 2;
        d = "M" + x1 + "," + yA + " C" + mx + "," + yA + " " + mx + "," + yB + " " + x2 + "," + yB;
      }
      svg += '<path class="edge" data-from="' + e[0] + '" data-to="' + e[1] + '" d="' + d + '"/>';
    });

    Object.keys(pos).forEach(function (id) {
      var p = pos[id];
      var name = p.obj.name + (p.obj.anzahl > 1 ? " (" + p.obj.anzahl + ")" : "");
      svg += '<g class="node col' + p.col + '" data-id="' + id + '" tabindex="0" role="button" aria-label="' + ui.esc(id + " " + name) + '">' +
        '<rect x="' + p.x + '" y="' + p.y + '" width="' + nodeW + '" height="' + nodeH + '" rx="6"/>' +
        '<text x="' + (p.x + 10) + '" y="' + (p.y + 23) + '"><tspan class="nid">' + id + "</tspan> " + ui.esc(name) + "</text></g>";
    });
    svg += "</svg>";
    host.innerHTML = svg;

    function verbunden(start) {
      var set = {}; set[start] = true;
      function walk(dirFrom, dirTo) {
        var stack = [start], seen = {}; seen[start] = true;
        while (stack.length) {
          var cur = stack.pop();
          ks.forEach(function (e) {
            if (e[dirFrom] === cur && !seen[e[dirTo]]) { seen[e[dirTo]] = true; set[e[dirTo]] = true; stack.push(e[dirTo]); }
          });
        }
      }
      walk(0, 1); walk(1, 0);
      return set;
    }

    var idx = ui.objektIndex();
    function waehle(id) {
      var set = verbunden(id);
      host.querySelector("svg").classList.add("focus");
      host.querySelectorAll(".node").forEach(function (n) {
        var nid = n.getAttribute("data-id");
        n.classList.toggle("hl", !!set[nid]);
        n.classList.toggle("sel", nid === id);
      });
      host.querySelectorAll(".edge").forEach(function (p) {
        p.classList.toggle("hl", !!set[p.getAttribute("data-from")] && !!set[p.getAttribute("data-to")]);
      });
      var e = idx[id], o = e.obj;
      var abh = ks.filter(function (k) { return k[0] === id; }).map(function (k) { return k[2] + " " + ui.label(k[1]); });
      var von = ks.filter(function (k) { return k[1] === id; }).map(function (k) { return ui.label(k[0]); });
      info.innerHTML = "<strong>" + ui.esc(id + " " + o.name) + "</strong> <span class=\"badge\">" + ui.esc(e.kat) + "</span>" +
        (o.beschreibung ? "<p>" + ui.esc(o.beschreibung) + "</p>" : "") +
        (abh.length ? "<p><em>hängt ab von:</em> " + ui.esc(abh.join(" · ")) + "</p>" : "") +
        (von.length ? "<p><em>wird benötigt von:</em> " + ui.esc(von.join(" · ")) + "</p>" : "") +
        '<button class="btn link" data-act="clear">Hervorhebung aufheben</button>';
      info.querySelector('[data-act="clear"]').addEventListener("click", function () {
        host.querySelector("svg").classList.remove("focus");
        host.querySelectorAll(".hl,.sel").forEach(function (n) { n.classList.remove("hl", "sel"); });
        info.innerHTML = "";
      });
    }
    host.querySelectorAll(".node").forEach(function (n) {
      n.addEventListener("click", function () { waehle(n.getAttribute("data-id")); });
      n.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); waehle(n.getAttribute("data-id")); }
      });
    });
  }

  /* ---------- Tab: Ergebnis ---------- */
  function renderErgebnis(el) {
    var fb = GS.fallbeispiel;
    var html = '<section class="card"><h3>Ergebnis der Strukturanalyse</h3>' +
      "<p>Diese Objektlisten sind die Eingabe für die Schutzbedarfsfeststellung (Station 5).</p></section>" + ui.animation("gruppenbildung");

    html += "<h4>Geschäftsprozesse</h4><div class=\"table-wrap\"><table class=\"table\"><thead><tr><th>ID</th><th>Prozess</th><th>Informationen</th><th>Anwendungen</th></tr></thead><tbody>";
    fb.prozesse.forEach(function (p) {
      html += "<tr><td class=\"id\">" + p.id + "</td><td>" + ui.esc(p.name) + "</td><td>" + ui.esc(p.informationen) + "</td><td>" + p.anwendungen.join(", ") + "</td></tr>";
    });
    html += "</tbody></table></div>";

    html += "<h4>Anwendungen</h4><div class=\"table-wrap\"><table class=\"table\"><thead><tr><th>ID</th><th>Anwendung</th><th>Beschreibung</th><th>IT-Systeme</th></tr></thead><tbody>";
    fb.anwendungen.forEach(function (a) {
      html += "<tr><td class=\"id\">" + a.id + "</td><td>" + ui.esc(a.name) + "</td><td>" + ui.esc(a.beschreibung) + "</td><td>" + fb.anwendungSysteme[a.id].join(", ") + "</td></tr>";
    });
    html += "</tbody></table></div>";

    html += "<h4>IT-Systeme</h4><div class=\"table-wrap\"><table class=\"table\"><thead><tr><th>ID</th><th>System</th><th>Typ</th><th>Plattform</th><th>Anzahl</th><th>Standort</th></tr></thead><tbody>";
    fb.systeme.forEach(function (s) {
      var ort = s.raum ? ui.label(s.raum) : "läuft auf " + s.laeuftAuf;
      html += "<tr><td class=\"id\">" + s.id + "</td><td>" + ui.esc(s.name) + "</td><td>" + ui.esc(s.typ) + "</td><td>" + ui.esc(s.plattform) + "</td><td class=\"num\">" + s.anzahl + "</td><td>" + ui.esc(ort) + "</td></tr>";
    });
    html += "</tbody></table></div>";

    html += '<div class="grid-2"><div><h4>Räume</h4><div class="table-wrap"><table class="table"><thead><tr><th>ID</th><th>Raum</th><th>Beschreibung</th></tr></thead><tbody>';
    fb.raeume.forEach(function (r) {
      html += "<tr><td class=\"id\">" + r.id + "</td><td>" + ui.esc(r.name) + "</td><td>" + ui.esc(r.beschreibung) + "</td></tr>";
    });
    html += '</tbody></table></div></div><div><h4>Kommunikationsverbindungen</h4><div class="table-wrap"><table class="table"><thead><tr><th>ID</th><th>Verbindung</th><th>Von → Nach</th></tr></thead><tbody>';
    fb.verbindungen.forEach(function (k) {
      html += "<tr><td class=\"id\">" + k.id + "</td><td>" + ui.esc(k.name) + "<br><small class=\"muted\">" + ui.esc(k.beschreibung) + "</small></td><td>" + ui.esc(k.von + " → " + k.nach) + "</td></tr>";
    });
    html += "</tbody></table></div></div></div>";
    el.innerHTML = html;
  }

  /* ---------- Tab: Quiz ---------- */
  function renderQuiz(el) {
    el.innerHTML = '<section class="card"><h3>Lernkontrolle</h3><p class="muted">Jede Frage hat genau eine richtige Antwort.</p></section><div id="quiz"></div>';
    ui.quiz(el.querySelector("#quiz"), GS.inhalte.struktur.quiz, "struktur.quiz", function () { setFortschritt("quiz"); });
  }

  var TABS = [
    { id: "grundlagen", titel: "Grundlagen", render: renderGrundlagen },
    { id: "gruppen", titel: "Übung 1: Gruppenbildung", render: renderGruppen, prog: "gruppen" },
    { id: "abhaengigkeiten", titel: "Übung 2: Abhängigkeiten", render: renderAbhaengigkeiten, prog: "matrix" },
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
      function (id) { location.hash = GS.ui.stationHref("struktur", id); });
    var tab = TABS.filter(function (t) { return t.id === aktiv; })[0] || TABS[0];
    var panel = root.querySelector(".tabpanel");
    tab.render(panel);
    var aktivTab = root.querySelector(".tab.active");
    if (aktivTab && aktivTab.scrollIntoView) aktivTab.scrollIntoView({ block: "nearest", inline: "center" });
    panel.querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () { location.hash = GS.ui.stationHref("struktur", b.getAttribute("data-goto")); });
    });
  }

  return {
    render: render,
    teilziele: ["gruppen", "matrix", "quiz"]
  };
})();
