/*
 * Typografie: verhindert unschöne Zeilenumbrüche, vor allem auf schmalen Bildschirmen.
 * Zusammengehörige Angaben werden in <span class="nw"> (white-space: nowrap) gefasst, ohne den Text zu ändern:
 *   „BSI-Standard 200-4“, „Kap. 7.2“, „Station 9“, „G 0.30“, „24 Std.“, „60 %“, „3 von 7“, „7.2–7.9“, „z. B.“
 * Läuft nach jedem Seitenaufbau und für nachträglich eingefügte Inhalte (MutationObserver), z. B. bei Übungen.
 */
window.GS = window.GS || {};

(function () {
  var EINHEIT = "%|Std\\.|Stunden?|h|Tagen?|Tage|Tag|Wochen?|Monaten?|Monate|Jahren?|Jahre|Minuten|min|Mio\\.|€|Euro|Clients?|Geräte|Fragen?|Mitarbeitende|Server|Arbeitsplätzen?|Arbeitsplätze|Prozent|Punkte|Personen";
  var MUSTER = new RegExp([
    /* Bezeichner mit Nummer, ggf. mit Bereich: BSI-Standard 200-4, Kap. 7.2–7.9, Station 9, G 0.30, ISO/IEC 27001 */
    "(?:BSI-Standards?|Standards?|Kap\\.|Kapitel|Stationen|Station|Schritt|Welle|Anhang|Tabelle|Version|Nr\\.|Abs\\.|ISO\\/IEC|ISO|IEC|DIN EN|DIN|G|PS)\\s\\d[\\d.,]*(?:\\s?[-–]\\s?\\d+(?:\\.\\d+)*)?(?:\\s(?:und|bis)\\s\\d+(?:\\.\\d+)*)?",
    /* Zahl mit Einheit: 24 Std., 60 %, 53 Clients */
    "\\d[\\d.,]*\\s(?:" + EINHEIT + ")(?![\\p{L}\\p{N}])",
    /* „3 von 7“ */
    "\\d+\\svon\\s\\d+",
    /* Bereiche und Normnummern: 200-4, 7.2–7.9, 32–34 */
    "\\d+(?:\\.\\d+)*[-–]\\d+(?:\\.\\d+)*",
    /* Abkürzungen mit Leerzeichen */
    "(?:z|u|d|o|s|v)\\.\\s(?:B|a|h|Ä|g|u)\\."
  ].join("|"), "gu");
  var AUSSCHLUSS = "svg, script, style, textarea, input, select, option, title, code, pre, .nw";

  function bearbeiten(root) {
    if (!root || root.nodeType !== 1 && root.nodeType !== 9) return;
    if (root.nodeType === 1 && root.closest && root.closest(AUSSCHLUSS)) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || n.nodeValue.length < 3 || p.closest(AUSSCHLUSS)) return NodeFilter.FILTER_REJECT;
        MUSTER.lastIndex = 0;
        return MUSTER.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var knoten = [];
    while (walker.nextNode()) knoten.push(walker.currentNode);
    knoten.forEach(function (n) {
      var text = n.nodeValue, frag = document.createDocumentFragment(), pos = 0, m;
      MUSTER.lastIndex = 0;
      while ((m = MUSTER.exec(text))) {
        /* Nur umfassen, wenn die Angabe überhaupt umbrechen kann (Leerzeichen oder Bindestrich) */
        if (!/[\s\-–]/.test(m[0])) continue;
        if (m.index > pos) frag.appendChild(document.createTextNode(text.slice(pos, m.index)));
        var s = document.createElement("span");
        s.className = "nw";
        s.textContent = m[0];
        frag.appendChild(s);
        pos = m.index + m[0].length;
      }
      if (!pos) return;
      if (pos < text.length) frag.appendChild(document.createTextNode(text.slice(pos)));
      n.parentNode.replaceChild(frag, n);
    });
  }

  var beobachter = null, offen = [];
  function abarbeiten() {
    var liste = offen; offen = [];
    beobachter.disconnect();
    liste.forEach(function (el) { if (el.isConnected) bearbeiten(el); });
    beobachter.observe(document.body, { childList: true, subtree: true });
  }

  GS.ui = GS.ui || {};
  GS.ui.typografie = bearbeiten;

  if (typeof document !== "undefined" && typeof MutationObserver !== "undefined") {
    beobachter = new MutationObserver(function (eintraege) {
      var leer = !offen.length;
      eintraege.forEach(function (e) {
        e.addedNodes.forEach(function (n) {
          if (n.nodeType === 1) offen.push(n);
          else if (n.nodeType === 3 && n.parentElement) offen.push(n.parentElement);
        });
      });
      if (leer && offen.length) Promise.resolve().then(abarbeiten);
    });
    var start = function () { bearbeiten(document.body); beobachter.observe(document.body, { childList: true, subtree: true }); };
    if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  }
})();
