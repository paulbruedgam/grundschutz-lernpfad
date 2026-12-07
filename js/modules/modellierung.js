/* Station 6 – Modellierung */
window.GS = window.GS || {};
GS.module = GS.module || {};

GS.module.modellierung = (function () {
  var ui = GS.ui, M = "modellierung";

  function bTitel(id) { var b = ui.byId(GS.bausteine, id); return b ? b.titel : id; }
  function bChip(id, cls) {
    return '<span class="chip ' + (cls || "") + '" title="' + ui.esc(GS.schichten[GS.schichtVon(id)].name) + '"><b>' + id + "</b> " + ui.esc(bTitel(id)) + "</span>";
  }
  function gleich(a, b) { return a.slice().sort().join() === b.slice().sort().join(); }

  function renderGrundlagen(el) {
    var inh = GS.inhalte[M];
    var html = '<section class="card"><h3>Worum geht es?</h3><p>' + ui.esc(inh.ziel) + "</p></section>";
    html += '<section class="card"><h3>Vorgehen</h3>' + ui.flow(inh.vorgehen) + "</section>";

    html += '<section class="card"><h3>Schichten des IT-Grundschutz-Kompendiums</h3><div class="schichten">';
    ["Prozess", "System"].forEach(function (art) {
      html += '<div><h4>' + art + "-Bausteine</h4><ul class=\"schicht-liste\">";
      Object.keys(GS.schichten).forEach(function (k) {
        if (GS.schichten[k].art !== art) return;
        var n = GS.bausteine.filter(function (b) { return GS.schichtVon(b.id) === k; }).length;
        html += "<li><b>" + k + "</b> " + ui.esc(GS.schichten[k].name) + ' <span class="muted small">(' + n + " im Auszug)</span></li>";
      });
      html += "</ul></div>";
    });
    html += '</div><p class="muted small">Die App nutzt einen Auszug mit Bausteinkennungen und -titeln, abgeglichen mit dem IT-Grundschutz-Kompendium Edition 2023. Maßgeblich ist die jeweils aktuelle Edition.</p></section>';

    html += '<section class="card"><h3>Praxistipps</h3>' + ui.liste(inh.praxistipps) + "</section>";
    html += '<div class="actions right"><button class="btn" data-goto="zuordnung">Weiter zur Übung →</button></div>';
    el.innerHTML = html;
  }

  function renderZuordnung(el) {
    var fb = GS.fallbeispiel, idx = ui.objektIndex();
    var antw = GS.store.get("mod.zuordnung", {});
    var geprueft = GS.store.get("mod.zuordnung.geprueft", false);
    var richtig = 0;

    var html = '<section class="card"><h3>Übung: Bausteine den Zielobjekten zuordnen</h3>' +
      "<p>Wähle für jedes Zielobjekt alle passenden Bausteine aus. Unter den Vorschlägen sind auch Bausteine, die im Fallbeispiel nicht zutreffen. " +
      "Hilfreich sind die Angaben aus der Strukturanalyse (Plattform, Einsatz, Dienste).</p>" +
      '<p class="muted small">Die Übung zeigt einen Ausschnitt. Eine vollständige Modellierung umfasst weitere Bausteine, etwa CON.1 Kryptokonzept, CON.6 Löschen und Vernichten, OPS.1.1.2 Ordnungsgemäße IT-Administration, OPS.1.1.5 Protokollierung, NET.3.1 Router und Switches oder INF.12 Verkabelung.</p></section>';

    var gruppen = [
      { titel: "Informationsverbund", ids: ["IV"] },
      { titel: "Anwendungen", ids: ["A1", "A2", "A3", "A4"] },
      { titel: "IT-Systeme", ids: ["S1", "S2", "S3", "S4", "N1", "C1", "C2", "C3"] },
      { titel: "Räume", ids: GS.fallbeispiel.raeume.map(function (r) { return r.id; }) }
    ];

    gruppen.forEach(function (g) {
      html += "<h4>" + g.titel + '</h4><div class="' + (g.ids.length > 1 ? "grid-2" : "") + '">';
      g.ids.forEach(function (id) {
        var x = fb.modellierung.filter(function (m) { return m.id === id; })[0];
        var o = idx[id].obj, gew = antw[id] || [];
        var ok = geprueft && gleich(gew, x.loesung);
        if (ok) richtig++;
        var info = o.plattform ? o.typ + " · " + o.plattform : (o.beschreibung || "");
        html += '<section class="card objekt' + (geprueft ? (ok ? " ok" : " nok") : "") + '"><h3><span class="id">' + id + "</span> " + ui.esc(o.name) + "</h3>" +
          '<p class="small muted">' + ui.esc(info) + '</p><div class="chips-wahl">';
        x.kandidaten.forEach(function (bid) {
          var an = gew.indexOf(bid) >= 0, soll = x.loesung.indexOf(bid) >= 0, c = "";
          if (geprueft) c = an && soll ? "ok" : an && !soll ? "nok" : !an && soll ? "fehlt" : "";
          html += '<label class="chip-check ' + c + '"><input type="checkbox" data-z="' + id + '" value="' + bid + '"' + (an ? " checked" : "") + "><b>" + bid + "</b> " + ui.esc(bTitel(bid)) + "</label>";
        });
        html += "</div>";
        if (geprueft) html += '<div class="feedback ' + (ok ? "ok" : "nok") + '">' + (ok ? "✓ " : "✗ ") + ui.esc(x.begruendung) + "</div>";
        html += "</section>";
      });
      html += "</div>";
    });

    if (geprueft) html += '<p class="legende"><span class="sw ok"></span> richtig gewählt <span class="sw nok"></span> trifft nicht zu <span class="sw fehlt"></span> fehlt</p>';
    html += ui.aktionen(geprueft ? richtig + " von " + fb.modellierung.length + " Zielobjekten richtig" : "Noch nicht geprüft");
    el.innerHTML = html;

    el.querySelectorAll("input[data-z]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var z = cb.getAttribute("data-z"), l = (antw[z] || []).filter(function (b) { return b !== cb.value; });
        if (cb.checked) l.push(cb.value);
        antw[z] = l;
        GS.store.set("mod.zuordnung", antw);
        if (geprueft) { GS.store.set("mod.zuordnung.geprueft", false); var y = window.scrollY; renderZuordnung(el); window.scrollTo(0, y); }
      });
    });
    ui.bind(el, {
      pruefen: function () {
        GS.store.set("mod.zuordnung.geprueft", true);
        if (fb.modellierung.every(function (x) { return gleich(antw[x.id] || [], x.loesung); })) ui.fortschritt(M, "zuordnung");
        renderZuordnung(el);
      },
      loesung: function () {
        var l = {};
        fb.modellierung.forEach(function (x) { l[x.id] = x.loesung.slice(); });
        GS.store.set("mod.zuordnung", l); GS.store.set("mod.zuordnung.geprueft", true); renderZuordnung(el);
      },
      reset: function () { GS.store.set("mod.zuordnung", {}); GS.store.set("mod.zuordnung.geprueft", false); renderZuordnung(el); }
    });
  }

  function renderErgebnis(el) {
    var fb = GS.fallbeispiel, idx = ui.objektIndex();
    var html = '<section class="card"><h3>Modellierungstabelle</h3>' +
      "<p>Diese Zuordnung liefert das Soll für den IT-Grundschutz-Check (Station 7). Zielobjekte, die nur über APP.6 modelliert sind, sind zusätzlich für die Risikoanalyse vorgemerkt.</p></section>";

    html += '<div class="table-wrap"><table class="table"><thead><tr><th>Schicht</th><th>Baustein</th><th>Titel</th><th>Zielobjekte</th></tr></thead><tbody>';
    var zuordnung = {};
    fb.modellierung.forEach(function (x) { x.loesung.forEach(function (b) { (zuordnung[b] = zuordnung[b] || []).push(x.id); }); });
    GS.bausteine.forEach(function (b) {
      if (!zuordnung[b.id]) return;
      html += '<tr><td class="muted">' + GS.schichtVon(b.id) + '</td><td class="id">' + b.id + "</td><td>" + ui.esc(b.titel) + "</td><td>" +
        zuordnung[b.id].map(function (z) { return '<span class="tag">' + ui.esc(z + " " + idx[z].obj.name) + "</span>"; }).join(" ") + "</td></tr>";
    });
    html += "</tbody></table></div>";

    var nicht = GS.bausteine.filter(function (b) {
      return !zuordnung[b.id] && fb.modellierung.some(function (x) { return x.kandidaten.indexOf(b.id) >= 0; });
    });
    html += '<h4>Geprüft, aber nicht modelliert</h4><p class="small">' + nicht.map(function (b) { return bChip(b.id, "aus"); }).join(" ") + "</p>";
    var anzahl = Object.keys(zuordnung).length;
    html += '<div class="callout ok"><strong>' + anzahl + " Bausteine</strong> sind modelliert. Die Begründungen für nicht angewendete Bausteine gehören mit in die Dokumentation.</div>";
    el.innerHTML = html;
  }

  var TABS = [
    { id: "grundlagen", titel: "Grundlagen", render: renderGrundlagen },
    { id: "zuordnung", titel: "Übung: Bausteine zuordnen", render: renderZuordnung, prog: "zuordnung" },
    { id: "ergebnis", titel: "Ergebnis", render: renderErgebnis },
    { id: "quiz", titel: "Quiz", render: ui.quizTab(M), prog: "quiz" }
  ];

  return {
    render: function (root, tab) { ui.station(root, M, TABS, tab); },
    teilziele: ["zuordnung", "quiz"]
  };
})();
