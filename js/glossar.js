/*
 * Glossar: Seite #/glossar und Verlinkung von Fachbegriffen im Text.
 * Verlinkt wird je Seite nur das erste Vorkommen eines Begriffs, und nur in Fließtext (Absätze, Listen, Tabellenzellen) –
 * nicht in Überschriften, Bedienelementen, Übungsoptionen oder Grafiken. Ein Klick öffnet eine kurze Erklärung direkt am Begriff.
 */
window.GS = window.GS || {};

(function () {
  var ui = GS.ui;
  var AUSSCHLUSS = "details.lernziele, a, button, label, select, option, summary, h1, h2, h3, h4, h5, h6, th, svg, code, .anim, .status-wahl, .tabbar, .id, .tag, .chip, .chips-wahl, .quelle, .kicker, .gl-w, .glossar-seite, .feedback, .pill, .badge, .sb, .st, .io, .prozess";
  var regex = null, index = {};

  function bauen() {
    if (regex) return;
    var muster = [];
    GS.glossar.forEach(function (g) {
      [g.begriff].concat(g.varianten || []).forEach(function (v) { index[v] = g; muster.push(v); });
    });
    muster.sort(function (a, b) { return b.length - a.length; });
    var esc = muster.map(function (m) { return m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); });
    regex = new RegExp("(^|[^\\p{L}\\p{N}-])(" + esc.join("|") + ")(?![\\p{L}\\p{N}])", "u");
  }

  var zaehler = 0;
  function knopf(text, g) {
    var id = "gl-pop-" + (++zaehler);
    var w = document.createElement("span");
    w.className = "gl-w";
    w.innerHTML = '<button type="button" class="gl" aria-expanded="false" aria-controls="' + id + '">' + ui.esc(text) + "</button>" +
      '<span class="gl-pop" id="' + id + '" role="note" hidden><strong>' + ui.esc(g.begriff) + "</strong> " + ui.esc(g.text) +
      '<span class="gl-fuss"><span class="quelle">' + ui.esc(g.quelle) + '</span> <a href="#/glossar/' + g.id + '">Im Glossar</a></span></span>';
    return w;
  }

  GS.ui.glossarVerlinken = function (root) {
    if (!GS.glossar || !root) return;
    bauen();
    var erledigt = {};
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (p.closest(AUSSCHLUSS)) return NodeFilter.FILTER_REJECT;
        if (!p.closest("p, li, td, dd")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var knoten = [];
    while (walker.nextNode()) knoten.push(walker.currentNode);
    knoten.forEach(function (n) {
      var rest = n;
      for (var sicher = 0; sicher < 20 && rest; sicher++) {
        var m = regex.exec(rest.nodeValue);
        while (m && erledigt[index[m[2]].id]) {
          /* Begriff schon verlinkt: hinter dem Treffer weitersuchen */
          var ab = m.index + m[0].length, t = rest.nodeValue.slice(ab), m2 = regex.exec(t);
          if (m2) { m2.index += ab; m = m2; } else m = null;
        }
        if (!m) break;
        var g = index[m[2]], start = m.index + m[1].length;
        erledigt[g.id] = true;
        var nach = rest.splitText(start);
        rest = nach.splitText(m[2].length);
        nach.parentNode.replaceChild(knopf(m[2], g), nach);
      }
    });
  };

  function schliessen(ausser) {
    document.querySelectorAll(".gl[aria-expanded=true]").forEach(function (b) {
      if (b === ausser) return;
      b.setAttribute("aria-expanded", "false");
      var p = document.getElementById(b.getAttribute("aria-controls"));
      if (p) p.hidden = true;
    });
  }
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest("button.gl");
    if (b) {
      var auf = b.getAttribute("aria-expanded") !== "true";
      schliessen(b);
      b.setAttribute("aria-expanded", String(auf));
      var pop = document.getElementById(b.getAttribute("aria-controls"));
      pop.hidden = !auf;
      pop.style.left = "";
      if (auf) {
        /* Nicht über den rechten Bildschirmrand hinausragen */
        var r = pop.getBoundingClientRect(), max = document.documentElement.clientWidth - 8;
        if (r.right > max) pop.style.left = Math.min(0, max - r.right) + "px";
      }
      return;
    }
    if (!(ev.target.closest && ev.target.closest(".gl-pop"))) schliessen();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Escape") return;
    var offen = document.querySelector(".gl[aria-expanded=true]");
    if (offen) { schliessen(); offen.focus(); }
  });

  /* Glossarseite */
  GS.ui.glossarSeite = function (main, ziel) {
    var liste = GS.glossar.slice().sort(function (a, b) { return a.begriff.localeCompare(b.begriff, "de", { sensitivity: "base" }); });
    var html = '<header class="page-head"><p class="kicker">Nachschlagen</p><h2>Glossar</h2>' +
      '<p class="lead">' + liste.length + " Fachbegriffe aus IT-Grundschutz, Grundschutz++ und BCM, kurz erklärt. Im Text der Grundlagen und Ergebnisse sind die Begriffe beim ersten Vorkommen anklickbar.</p></header>" +
      '<section class="card glossar-seite"><label for="gl-suche"><strong>Begriff suchen</strong></label> ' +
      '<input id="gl-suche" type="search" autocomplete="off" placeholder="z. B. RTO oder Schutzbedarf">' +
      '<p class="muted small" id="gl-anzahl" aria-live="polite"></p><div class="glossar">';
    var gruppen = {};
    liste.forEach(function (g) { var b = g.begriff.charAt(0).toUpperCase(); (gruppen[b] = gruppen[b] || []).push(g); });
    Object.keys(gruppen).sort(function (a, b) { return a.localeCompare(b, "de"); }).forEach(function (b) {
      html += '<section class="gl-gruppe"><h3>' + b + "</h3><dl>";
      gruppen[b].forEach(function (g) {
        html += '<div class="gl-eintrag" id="gl-' + g.id + '" data-such="' + ui.esc([g.begriff].concat(g.varianten || []).join(" ").toLowerCase() + " " + g.text.toLowerCase()) + '">' +
          "<dt>" + ui.esc(g.begriff) + ((g.varianten || []).length ? ' <span class="muted small">(' + ui.esc(g.varianten.join(", ")) + ")</span>" : "") + "</dt>" +
          "<dd>" + ui.esc(g.text) + ' <span class="quelle">' + ui.esc(g.quelle) + "</span></dd></div>";
      });
      html += "</dl></section>";
    });
    html += '</div><p class="muted small">Eigene Kurzfassungen; maßgeblich sind die BSI-Standards und das IT-Grundschutz-Kompendium bzw. der Anwenderkatalog in der jeweils aktuellen Fassung.</p></section>';
    main.innerHTML = html;
    var feld = main.querySelector("#gl-suche"), anzahl = main.querySelector("#gl-anzahl");
    function filtern() {
      var q = feld.value.trim().toLowerCase(), n = 0;
      main.querySelectorAll(".gl-eintrag").forEach(function (e) { var ok = !q || e.getAttribute("data-such").indexOf(q) >= 0; e.hidden = !ok; if (ok) n++; });
      main.querySelectorAll(".gl-gruppe").forEach(function (gr) { gr.hidden = !gr.querySelector(".gl-eintrag:not([hidden])"); });
      anzahl.textContent = q ? n + " von " + liste.length + " Begriffen" : "";
    }
    feld.addEventListener("input", filtern);
    if (ziel) {
      var el = main.querySelector("#gl-" + ziel);
      if (el) { el.classList.add("markiert"); setTimeout(function () { el.scrollIntoView({ block: "center" }); }, 0); }
    }
  };
})();
