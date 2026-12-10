/*
 * Orientierung im Lernpfad:
 * - Lernziele und Zeitbedarf je Station (Stationskopf, Lernpfad der Vorgehensweise, Auswertung des Abschlusstests)
 * - Wegempfehlung für den Einstieg (Startseite) aus drei Fragen
 * Daten: data/lernziele.js (GS.lernziele, GS.einstieg)
 */
window.GS = window.GS || {};

(function () {
  var ui = GS.ui, WAHL_KEY = "gs-einstieg";

  function eintrag(m, st) { return ((GS.lernziele || {})[m.id] || {})[st.id] || null; }

  /* Richtwert in Minuten: angegeben oder aus der Zahl der Übungen berechnet
     (Grundlagen und Ergebnis 10 Min., je Übung 12 Min., Quiz 5 Min.), auf 5 gerundet */
  GS.ui.minuten = function (m, st) {
    var e = eintrag(m, st);
    if (e && e.minuten) return e.minuten;
    var mod = GS.module[st.modul];
    if (!mod || st.status !== "verfuegbar") return 0;
    var tz = mod.teilziele || [], quiz = tz.indexOf("quiz") >= 0 ? 1 : 0;
    var min = 10 + 12 * (tz.length - quiz) + 5 * quiz;
    return Math.round(min / 5) * 5;
  };

  GS.ui.dauer = function (min) {
    if (min < 60) return "ca. " + min + " Min.";
    var h = Math.round(min / 30) / 2;
    return "ca. " + String(h).replace(".", ",") + " Std.";
  };

  GS.ui.methodenDauer = function (m) {
    return m.stationen.reduce(function (s, st) { return s + GS.ui.minuten(m, st); }, 0);
  };

  GS.ui.lernziele = function (m, st) { var e = eintrag(m, st); return e ? e.ziele : []; };

  /* Aufklappbarer Kasten im Stationskopf */
  GS.ui.lernzieleBox = function (m, st) {
    var ziele = GS.ui.lernziele(m, st), min = GS.ui.minuten(m, st);
    if (!ziele.length) return "";
    return '<details class="lernziele"><summary><strong>Lernziele</strong> <span class="muted">· ' + ui.esc(GS.ui.dauer(min)) + "</span></summary>" +
      GS.ui.liste(ziele) + '<p class="muted small">Übungen und Quiz dieser Station prüfen diese Lernziele.</p></details>';
  };

  /* ---------- Wegempfehlung ---------- */
  function wahlLesen() { try { return JSON.parse(window.localStorage.getItem(WAHL_KEY)) || {}; } catch (e) { return {}; } }
  function wahlSchreiben(w) { try { window.localStorage.setItem(WAHL_KEY, JSON.stringify(w)); } catch (e) { /* ohne Speicher weiter */ } }

  function passt(regel, w) {
    return Object.keys(regel.wenn).every(function (k) { return regel.wenn[k] === "*" || regel.wenn[k] === w[k]; });
  }

  GS.ui.empfehlung = function (w) {
    var E = GS.einstieg;
    if (!E || E.fragen.some(function (f) { return !w[f.id]; })) return null;
    return E.regeln.filter(function (r) { return passt(r, w); })[0] || null;
  };

  function empfehlungHtml(r) {
    if (!r) return '<p class="muted">Beantworte die drei Fragen, dann erscheint hier ein Vorschlag.</p>';
    var methoden = r.weg.map(function (id) { return ui.byId(GS.methoden, id); }).filter(Boolean);
    var summe = methoden.reduce(function (s, m) { return s + GS.ui.methodenDauer(m); }, 0);
    var schritte = [];
    if (r.vergleich && r.vergleichZuerst) schritte.push('<a href="#/vergleich">Vergleich der Vorgehensweisen</a>');
    methoden.forEach(function (m) {
      schritte.push('<a href="#/' + m.id + '">' + ui.esc(m.titel) + '</a> <span class="muted small">(' + m.stationen.length + " Stationen, " + ui.esc(GS.ui.dauer(GS.ui.methodenDauer(m))) + ")</span>");
    });
    if (r.vergleich && !r.vergleichZuerst) schritte.push('<a href="#/vergleich">Vergleich der Vorgehensweisen</a>');
    var html = "<h4>Vorschlag</h4><ol>" + schritte.map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ol>" +
      "<p>" + ui.esc(r.grund) + "</p>" +
      '<p class="muted small">Zeitbedarf zusammen: ' + ui.esc(GS.ui.dauer(summe)) + " (Richtwerte)</p>";
    if (r.pfad && GS.ui.pfadLink) html += GS.ui.pfadLink();
    return html;
  }

  GS.ui.einstiegKarte = function () {
    var E = GS.einstieg;
    if (!E) return "";
    var w = wahlLesen();
    var html = '<section class="card einstieg" aria-labelledby="einstieg-titel"><h3 id="einstieg-titel">Welcher Weg passt zu dir?</h3>' +
      '<p class="muted">Drei Fragen, ein Vorschlag für die Reihenfolge. Du kannst jederzeit jede Vorgehensweise frei wählen.</p><form class="einstieg-form" novalidate>';
    E.fragen.forEach(function (f) {
      html += '<fieldset class="einstieg-frage"><legend>' + ui.esc(f.frage) + "</legend>";
      f.optionen.forEach(function (o) {
        html += '<label class="quiz-option"><input type="radio" name="ein-' + f.id + '" value="' + o.k + '"' + (w[f.id] === o.k ? " checked" : "") + "> <span>" + ui.esc(o.label) + "</span></label>";
      });
      html += "</fieldset>";
    });
    html += '</form><div class="einstieg-ergebnis" aria-live="polite">' + empfehlungHtml(GS.ui.empfehlung(w)) + "</div></section>";
    return html;
  };

  GS.ui.einstiegBinden = function (main) {
    var form = main.querySelector(".einstieg-form");
    if (!form) return;
    form.addEventListener("change", function (e) {
      var inp = e.target;
      if (!inp || inp.type !== "radio") return;
      var w = wahlLesen();
      w[inp.name.replace(/^ein-/, "")] = inp.value;
      wahlSchreiben(w);
      main.querySelector(".einstieg-ergebnis").innerHTML = empfehlungHtml(GS.ui.empfehlung(w));
    });
  };
})();
