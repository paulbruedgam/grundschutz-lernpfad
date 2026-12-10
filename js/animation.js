/*
 * Schrittweise Animationen (SVG + CSS-Übergänge, ohne Bibliothek).
 *
 * Eine Animation ist eine Funktion in GS.animationen, die eine Definition liefert:
 *   { id, titel, einleitung, quelle, breite, hoehe, svg, schritte: [ { titel, text, an, aus, hervor, werte, klassen, pos } ] }
 * - svg: Inhalt des <svg>-Elements; animierbare Elemente tragen data-a="<schlüssel>" (mehrere Elemente je Schlüssel möglich).
 *   Elemente mit class="a-aus" sind zu Beginn ausgeblendet.
 * - Schritte wirken kumulativ: an/aus (ein-/ausblenden), werte (Textinhalt), klassen (eine Zustandsklasse je Schlüssel),
 *   pos (Verschiebung [x, y]); hervor gilt nur im jeweiligen Schritt.
 * Bedienung: Zurück/Weiter/Von vorn/Abspielen; der Schritttext wird über aria-live angesagt. Bei „Bewegung reduzieren“
 * entfallen die Übergänge (CSS), die Schritte bleiben gleich. Alle Schritte stehen zusätzlich als Text zur Verfügung.
 */
window.GS = window.GS || {};
GS.animationen = GS.animationen || {};
GS.ui = GS.ui || {};

(function () {
  var cache = {};
  var TAKT = 4500;

  function def(id) {
    if (!cache[id]) cache[id] = GS.animationen[id]();
    return cache[id];
  }

  /* Bausteine für SVG-Definitionen */
  GS.anim = {
    esc: function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); },
    /* Knoten mit Kennung, Name und optional drei Feldern für Vertraulichkeit, Integrität, Verfügbarkeit */
    knoten: function (k, x, y, name, o) {
      o = o || {};
      var b = o.breite || 150, h = o.gw === false ? 46 : 70, e = GS.anim.esc;
      var s = '<g data-a="' + k + '" class="a-knoten' + (o.aus ? " a-aus" : "") + (o.klasse ? " " + o.klasse : "") + '">' +
        '<rect x="' + x + '" y="' + y + '" width="' + b + '" height="' + h + '" rx="6"/>' +
        '<text x="' + (x + 8) + '" y="' + (y + 18) + '" class="a-id">' + e(o.kennung || k) + "</text>" +
        '<text x="' + (x + 8) + '" y="' + (y + 35) + '" class="a-name">' + e(name) + "</text>";
      if (o.gw !== false) {
        ["v", "i", "a"].forEach(function (g, n) {
          var bx = x + 6 + n * ((b - 12) / 3), bw = (b - 12) / 3 - 4;
          s += '<g data-a="' + k + "-" + g + '" class="a-gw k-leer"><rect x="' + bx + '" y="' + (y + 44) + '" width="' + bw + '" height="20" rx="3"/>' +
            '<text x="' + (bx + bw / 2) + '" y="' + (y + 58) + '" text-anchor="middle"><tspan class="a-gwk">' + g.toUpperCase() + '</tspan> <tspan data-a="' + k + "-" + g + 't">?</tspan></text></g>';
        });
      }
      return s + "</g>";
    },
    /* Verbindungslinie (zu Beginn ausgeblendet) */
    kante: function (k, x1, y1, x2, y2, o) {
      o = o || {};
      return '<line data-a="' + k + '" class="a-kante' + (o.sichtbar ? "" : " a-aus") + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" marker-end="url(#a-pfeil)"/>';
    },
    pfeilMarker: function () {
      return '<defs><marker id="a-pfeil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="a-pfeilspitze"/></marker></defs>';
    },
    stufe: { n: "normal", h: "hoch", sh: "s. hoch" },
    /* werte/klassen für die drei Grundwerte eines Knotens */
    gw: function (ziel, k, w) {
      ["v", "i", "a"].forEach(function (g) {
        if (!w[g]) return;
        ziel.werte[k + "-" + g + "t"] = GS.anim.stufe[w[g]];
        ziel.klassen[k + "-" + g] = "k-" + w[g];
      });
      return ziel;
    }
  };

  /* Kumulierten Zustand bis Schritt n berechnen */
  function zustand(d, n) {
    var z = { sichtbar: {}, werte: {}, klassen: {}, pos: {} };
    for (var i = 0; i <= n; i++) {
      var s = d.schritte[i];
      (s.an || []).forEach(function (k) { z.sichtbar[k] = true; });
      (s.aus || []).forEach(function (k) { z.sichtbar[k] = false; });
      Object.keys(s.werte || {}).forEach(function (k) { z.werte[k] = s.werte[k]; });
      Object.keys(s.klassen || {}).forEach(function (k) { z.klassen[k] = s.klassen[k]; });
      Object.keys(s.pos || {}).forEach(function (k) { z.pos[k] = s.pos[k]; });
    }
    z.hervor = d.schritte[n].hervor || [];
    return z;
  }

  function zeige(box, n) {
    var d = def(box.getAttribute("data-anim"));
    n = Math.max(0, Math.min(d.schritte.length - 1, n));
    box.setAttribute("data-schritt", n);
    var z = zustand(d, n);
    box.querySelectorAll("svg [data-a]").forEach(function (el) {
      var k = el.getAttribute("data-a");
      if (el.getAttribute("data-a-start") === null) {
        el.setAttribute("data-a-start", el.classList.contains("a-aus") ? "aus" : "an");
        el.setAttribute("data-a-text", el.textContent);
      }
      var sicht = k in z.sichtbar ? z.sichtbar[k] : el.getAttribute("data-a-start") === "an";
      el.classList.toggle("a-aus", !sicht);
      var alt = el.getAttribute("data-a-k");
      if (alt) el.classList.remove(alt);
      if (z.klassen[k]) { el.classList.add(z.klassen[k]); el.classList.remove("k-leer"); el.setAttribute("data-a-k", z.klassen[k]); }
      else el.removeAttribute("data-a-k");
      if (el.tagName.toLowerCase() === "tspan" || (el.tagName.toLowerCase() === "text" && !el.children.length)) {
        el.textContent = k in z.werte ? z.werte[k] : el.getAttribute("data-a-text");
      }
      el.style.transform = z.pos[k] ? "translate(" + z.pos[k][0] + "px," + z.pos[k][1] + "px)" : "";
      el.classList.toggle("a-hervor", z.hervor.indexOf(k) >= 0);
    });
    var s = d.schritte[n];
    box.querySelector(".anim-schritt-titel").textContent = s.titel;
    box.querySelector(".anim-schritt-text").textContent = s.text;
    box.querySelector(".anim-zaehler").textContent = "Schritt " + (n + 1) + " von " + d.schritte.length;
    var zur = box.querySelector('[data-anim-act="zurueck"]'), vor = box.querySelector('[data-anim-act="weiter"]');
    var fokus = typeof document !== "undefined" ? document.activeElement : null;
    zur.disabled = n === 0;
    vor.disabled = n === d.schritte.length - 1;
    /* Deaktivierte Knöpfe verlieren den Fokus – dann auf den sinnvollen Nachbarn setzen */
    if (fokus === vor && vor.disabled) box.querySelector('[data-anim-act="start"]').focus();
    if (fokus === zur && zur.disabled) vor.focus();
    box.querySelectorAll(".anim-alle li").forEach(function (li, i) { li.classList.toggle("aktiv", i === n); });
  }

  function stoppe(box) {
    var t = box._takt;
    if (t) { clearInterval(t); box._takt = null; }
    var b = box.querySelector('[data-anim-act="abspielen"]');
    if (b) { b.setAttribute("aria-pressed", "false"); b.textContent = "▶ Abspielen"; }
  }

  function abspielen(box) {
    var d = def(box.getAttribute("data-anim"));
    var b = box.querySelector('[data-anim-act="abspielen"]');
    if (+box.getAttribute("data-schritt") >= d.schritte.length - 1) zeige(box, 0);
    b.setAttribute("aria-pressed", "true"); b.textContent = "❚❚ Anhalten";
    box._takt = setInterval(function () {
      var n = +box.getAttribute("data-schritt");
      if (!box.isConnected || n >= d.schritte.length - 1) { stoppe(box); return; }
      zeige(box, n + 1);
    }, TAKT);
  }

  /* HTML einer Animation */
  GS.ui.animation = function (id) {
    var d = def(id), e = GS.ui.esc;
    var html = '<section class="card anim" data-anim="' + id + '" data-schritt="0">' +
      "<h3>" + e(d.titel) + "</h3>" + (d.einleitung ? "<p>" + e(d.einleitung) + "</p>" : "") +
      '<div class="anim-buehne" tabindex="0" role="group" aria-label="Grafik, bei schmaler Ansicht seitlich verschiebbar"><svg viewBox="0 0 ' + d.breite + " " + d.hoehe + '" role="img" aria-labelledby="anim-' + id + '-t anim-' + id + '-d" style="min-width:' + (d.minBreite || 560) + 'px">' +
      '<title id="anim-' + id + '-t">' + e(d.titel) + '</title><desc id="anim-' + id + '-d">Schrittweise Grafik. Der Text zum aktuellen Schritt steht unter der Grafik; alle Schritte stehen zusätzlich als Liste zur Verfügung.</desc>' +
      d.svg + "</svg></div>" +
      '<div class="anim-text" aria-live="polite"><strong class="anim-schritt-titel"></strong><p class="anim-schritt-text"></p></div>' +
      '<div class="anim-steuerung">' +
      '<button type="button" class="btn secondary" data-anim-act="start">⏮ Von vorn</button>' +
      '<button type="button" class="btn secondary" data-anim-act="zurueck">← Zurück</button>' +
      '<span class="anim-zaehler muted"></span>' +
      '<button type="button" class="btn secondary" data-anim-act="weiter">Weiter →</button>' +
      '<button type="button" class="btn secondary" data-anim-act="abspielen" aria-pressed="false">▶ Abspielen</button></div>' +
      '<details class="anim-alle"><summary>Alle Schritte als Text</summary><ol>' +
      d.schritte.map(function (s) { return "<li><strong>" + e(s.titel) + ":</strong> " + e(s.text) + "</li>"; }).join("") +
      "</ol></details>" + (d.quelle ? '<p class="quelle">' + e(d.quelle) + "</p>" : "") + "</section>";
    return html;
  };

  /* Alle Animationen in einem Bereich auf Schritt 1 setzen (nach jedem Seitenaufbau) */
  GS.ui.animationenStarten = function (root) {
    (root || document).querySelectorAll("[data-anim]").forEach(function (box) { if (!box._gestartet) { box._gestartet = true; zeige(box, 0); } });
  };

  if (typeof document !== "undefined") document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest("[data-anim-act]");
    if (!b) return;
    var box = b.closest("[data-anim]"), n = +box.getAttribute("data-schritt"), act = b.getAttribute("data-anim-act");
    if (act === "abspielen") { if (box._takt) stoppe(box); else abspielen(box); return; }
    stoppe(box);
    if (act === "start") zeige(box, 0);
    else if (act === "zurueck") zeige(box, n - 1);
    else if (act === "weiter") zeige(box, n + 1);
  });

  /* Für die Datenprüfung (Node): Schlüssel einer Definition gegen das SVG prüfen */
  GS.animationPruefen = function (id) {
    var d = GS.animationen[id](), fehler = [];
    var keys = {};
    (d.svg.match(/data-a="[^"]+"/g) || []).forEach(function (m) { keys[m.slice(8, -1)] = true; });
    if (!d.schritte.length) fehler.push(id + ": keine Schritte");
    d.schritte.forEach(function (s, i) {
      if (!s.titel || !s.text) fehler.push(id + " Schritt " + (i + 1) + ": Titel oder Text fehlt");
      var alle = [].concat(s.an || [], s.aus || [], s.hervor || [], Object.keys(s.werte || {}), Object.keys(s.klassen || {}), Object.keys(s.pos || {}));
      alle.forEach(function (k) { if (!keys[k]) fehler.push(id + " Schritt " + (i + 1) + ": unbekanntes Element " + k); });
    });
    return fehler;
  };
})();
