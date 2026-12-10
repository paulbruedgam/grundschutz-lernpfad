/*
 * Vortragsmodus für Schulungen und Webinare.
 * - Große Schrift, volle Breite ohne Seitenleiste, Animationen groß
 * - Eigener, flüchtiger Lernstand: Übungen und Lösungen im Vortrag verändern den gespeicherten Lernstand nicht
 * - Tastatur (auch Präsentations-Clicker, die Bild ab/auf senden):
 *     → / Bild ab / Leertaste: nächster Animationsschritt, sonst nächster Reiter, sonst nächste Station
 *     ← / Bild auf:            zurück (Animation, Reiter, Station)
 *     L: Lösung der Übung ein- oder ausblenden    V oder Esc: Vortragsmodus beenden
 * Aufruf: Knopf „Vortrag“ in der Kopfzeile oder Adresse mit ?vortrag; beenden mit dem Knopf, V oder Esc
 */
window.GS = window.GS || {};

(function () {
  var KEY = "gs-vortrag";
  var knopf = null, leiste = null;

  function aktiv() { return document.body.classList.contains("vortrag"); }

  function setzen(an) {
    document.body.classList.toggle("vortrag", an);
    document.documentElement.classList.toggle("vortrag", an);
    GS.store.fluechtig(an);
    try { if (an) sessionStorage.setItem(KEY, "1"); else sessionStorage.removeItem(KEY); } catch (e) { /* ohne Speicher */ }
    if (knopf) { knopf.setAttribute("aria-pressed", String(an)); knopf.textContent = an ? "Vortrag beenden" : "Vortrag"; }
    if (leiste) leiste.hidden = !an;
    melden(an ? "Vortragsmodus an. Pfeiltasten blättern, L zeigt die Lösung, V beendet." : "Vortragsmodus aus. Der gespeicherte Lernstand ist wieder aktiv.");
    if (GS.app && GS.app.route) GS.app.route();
  }

  function melden(text) {
    var el = document.getElementById("vortrag-meldung");
    if (el) { el.textContent = ""; setTimeout(function () { el.textContent = text; }, 30); }
  }

  /* Reihenfolge aller Ziele einer Vorgehensweise: Startseite, dann Station für Station */
  function lage() {
    var t = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    var m = GS.methoden && GS.methoden.filter(function (x) { return x.id === t[0]; })[0];
    return { m: m, station: t[1] === "station" ? t[2] : null, tab: t[3] || null };
  }
  function stationen(m) { return m.stationen.filter(function (s) { return s.status === "verfuegbar"; }); }

  function tabs() { return [].slice.call(document.querySelectorAll('#main [role=tab][data-tab]')).map(function (b) { return b.getAttribute("data-tab"); }); }

  function sichtbareAnimation() {
    var boxen = [].slice.call(document.querySelectorAll("#main [data-anim]"));
    var h = window.innerHeight;
    return boxen.filter(function (b) { var r = b.getBoundingClientRect(); return r.bottom > 80 && r.top < h - 80; })[0] || null;
  }

  function schritt(richtung) {
    /* 1. Animation im sichtbaren Bereich weiterschalten */
    var box = sichtbareAnimation();
    if (box) {
      var n = +box.getAttribute("data-schritt"), max = box.querySelectorAll(".anim-alle li").length - 1;
      if ((richtung > 0 && n < max) || (richtung < 0 && n > 0)) {
        box.querySelector('[data-anim-act="' + (richtung > 0 ? "weiter" : "zurueck") + '"]').click();
        return;
      }
    }
    /* 2. Reiter, 3. Station */
    var l = lage();
    if (!l.m) return;
    var st = stationen(l.m);
    if (!l.station) {
      if (richtung > 0 && st.length) location.hash = "#/" + l.m.id + "/station/" + st[0].id;
      return;
    }
    var t = tabs(), i = t.indexOf(l.tab || t[0]);
    if (richtung > 0 && i < t.length - 1) { location.hash = "#/" + l.m.id + "/station/" + l.station + "/" + t[i + 1]; return; }
    if (richtung < 0 && i > 0) { location.hash = "#/" + l.m.id + "/station/" + l.station + "/" + t[i - 1]; return; }
    var j = st.map(function (s) { return s.id; }).indexOf(l.station);
    if (richtung > 0 && j < st.length - 1) location.hash = "#/" + l.m.id + "/station/" + st[j + 1].id;
    else if (richtung < 0 && j > 0) location.hash = "#/" + l.m.id + "/station/" + st[j - 1].id + "/" + "ergebnis";
    else if (richtung < 0 && j === 0) location.hash = "#/" + l.m.id;
  }

  function loesung() {
    var zeigen = document.querySelector('#main [data-act="loesung"]');
    if (!zeigen) { melden("Auf dieser Seite gibt es keine Lösung zum Einblenden."); return; }
    var panel = zeigen.closest(".tabpanel") || document.getElementById("main");
    if (panel.getAttribute("data-loesung") === "an") {
      var zurueck = panel.querySelector('[data-act="reset"]');
      if (zurueck) zurueck.click();
      panel.removeAttribute("data-loesung");
      melden("Lösung ausgeblendet.");
    } else {
      zeigen.click();
      var p2 = (document.querySelector('#main [data-act="loesung"]') || zeigen).closest(".tabpanel") || document.getElementById("main");
      p2.setAttribute("data-loesung", "an");
      melden("Lösung eingeblendet.");
    }
  }

  function start() {
    var bar = document.querySelector(".kopf-marke");
    if (bar) {
      knopf = document.createElement("button");
      knopf.type = "button";
      knopf.className = "vortrag-knopf";
      knopf.setAttribute("aria-pressed", "false");
      knopf.title = "Vortragsmodus für Schulungen: große Darstellung, Blättern mit Pfeiltasten, eigener Stand";
      knopf.textContent = "Vortrag";
      knopf.addEventListener("click", function () { setzen(!aktiv()); });
      bar.appendChild(knopf);
    }
    leiste = document.createElement("aside");
    leiste.setAttribute("aria-label", "Tastenkürzel im Vortragsmodus");
    leiste.className = "vortrag-leiste";
    leiste.hidden = true;
    leiste.title = "Im Vortragsmodus gilt ein eigener Stand – der gespeicherte Lernstand bleibt unverändert.";
    leiste.innerHTML = '<span><kbd>←</kbd> <kbd>→</kbd> blättern</span><span><kbd>L</kbd> Lösung</span><span><kbd>V</kbd> beenden</span><span class="muted">eigener Stand</span>';
    document.body.appendChild(leiste);
    var live = document.createElement("div");
    live.id = "vortrag-meldung"; live.className = "sr-only"; live.setAttribute("aria-live", "polite");
    document.body.appendChild(live);

    var gewuenscht = /[?&]vortrag\b/.test(location.search);
    try { gewuenscht = gewuenscht || sessionStorage.getItem(KEY) === "1"; } catch (e) { /* ohne Speicher */ }
    if (gewuenscht) setzen(true);

    document.addEventListener("keydown", function (e) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      var z = e.target;
      if (z && (z.closest("input, select, textarea, [contenteditable=true], [role=tab], [role=tablist]") )) return;
      if (!aktiv()) return;
      if (e.key === "v" || e.key === "V") { e.preventDefault(); setzen(false); return; }
      if (e.key === "Escape" && !document.querySelector(".gl[aria-expanded=true]") && !document.body.classList.contains("nav-open")) { setzen(false); return; }
      if (z && z.closest("button, a") && (e.key === " " || e.key === "Enter")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); schritt(1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); schritt(-1); }
      else if (e.key === "l" || e.key === "L") { e.preventDefault(); loesung(); }
    });
  }

  GS.vortrag = { an: function () { setzen(true); }, aus: function () { setzen(false); }, aktiv: aktiv };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
