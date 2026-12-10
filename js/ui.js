/* Kleine UI-Helfer ohne Abhängigkeiten */
window.GS = window.GS || {};

GS.ui = {
  esc: function (s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },

  /* Systeme in einem Raum: dort aufgestellt (raum) oder dort genutzt (genutzt, z. B. mobile Arbeitsplätze) */
  systemeImRaum: function (rid) {
    var fb = GS.fallbeispiel, r = GS.ui.byId(fb.raeume, rid) || {}, extra = r.genutzt || [];
    return fb.systeme.filter(function (s) { return s.raum === rid || extra.indexOf(s.id) >= 0; });
  },
  byId: function (list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  },

  /* Alle Objekte des Fallbeispiels in einer Map (id -> Objekt mit Kategorie) */
  objektIndex: function () {
    var fb = GS.fallbeispiel, idx = {};
    fb.prozesse.forEach(function (o) { idx[o.id] = { obj: o, kat: "Geschäftsprozess" }; });
    fb.anwendungen.forEach(function (o) { idx[o.id] = { obj: o, kat: "Anwendung" }; });
    fb.systeme.forEach(function (o) { idx[o.id] = { obj: o, kat: "IT-System" }; });
    fb.raeume.forEach(function (o) { idx[o.id] = { obj: o, kat: "Raum" }; });
    if (fb.informationsverbund) idx[fb.informationsverbund.id] = { obj: fb.informationsverbund, kat: "Informationsverbund" };
    return idx;
  },

  label: function (id) {
    var e = GS.ui.objektIndex()[id];
    return e ? id + " " + e.obj.name : id;
  },

  /* Tabs innerhalb einer Station */
  tabs: function (container, tabs, activeId, onChange) {
    var html = '<div class="tabs" role="tablist" aria-label="Abschnitte der Station">';
    tabs.forEach(function (t) {
      var aktiv = t.id === activeId;
      var done = t.done ? ' <span class="tick" aria-hidden="true">✓</span><span class="sr-only">(erledigt)</span>' : "";
      html +=
        '<button type="button" role="tab" id="tab-' + t.id + '" class="tab' + (aktiv ? " active" : "") +
        '" data-tab="' + t.id + '" aria-selected="' + aktiv + '" tabindex="' + (aktiv ? "0" : "-1") + '">' +
        GS.ui.esc(t.titel) + done + "</button>";
    });
    html += "</div>";
    container.innerHTML = html;
    var knoepfe = Array.prototype.slice.call(container.querySelectorAll(".tab"));
    knoepfe.forEach(function (b, i) {
      b.addEventListener("click", function () { onChange(b.getAttribute("data-tab")); });
      /* Pfeiltasten bewegen den Fokus innerhalb der Reiterleiste; Enter/Leertaste aktiviert */
      b.addEventListener("keydown", function (e) {
        var ziel = null;
        if (e.key === "ArrowRight") ziel = knoepfe[(i + 1) % knoepfe.length];
        else if (e.key === "ArrowLeft") ziel = knoepfe[(i - 1 + knoepfe.length) % knoepfe.length];
        else if (e.key === "Home") ziel = knoepfe[0];
        else if (e.key === "End") ziel = knoepfe[knoepfe.length - 1];
        if (ziel) {
          e.preventDefault();
          knoepfe.forEach(function (k) { k.setAttribute("tabindex", "-1"); });
          ziel.setAttribute("tabindex", "0");
          ziel.focus();
        }
      });
    });
  },

  quiz: function (root, fragen, storeKey, onDone) {
    var antworten = GS.store.get(storeKey, {});
    function render() {
      var html = "";
      fragen.forEach(function (f, i) {
        var a = antworten[i];
        html += '<fieldset class="quiz-frage"><legend>' + (i + 1) + ". " + GS.ui.esc(f.frage) + "</legend>";
        f.optionen.forEach(function (o, j) {
          var cls = "";
          if (a !== undefined) {
            if (j === f.richtig) cls = " richtig";
            else if (j === a) cls = " falsch";
          }
          html +=
            '<label class="quiz-option' + cls + '"><input type="radio" name="q' + i + '" value="' + j + '"' +
            (a === j ? " checked" : "") + (a !== undefined ? " disabled" : "") + "> <span>" + GS.ui.esc(o) + "</span></label>";
        });
        if (a !== undefined) {
          html += '<p class="feedback ' + (a === f.richtig ? "ok" : "nok") + '"><strong>' +
            (a === f.richtig ? "Richtig." : "Nicht ganz.") + "</strong> " + GS.ui.esc(f.erklaerung) + "</p>";
        }
        html += "</fieldset>";
      });
      var beantwortet = Object.keys(antworten).length;
      var richtig = fragen.filter(function (f, i) { return antworten[i] === f.richtig; }).length;
      html += '<div class="actions"><span class="muted">' + beantwortet + " von " + fragen.length +
        " beantwortet · " + richtig + " richtig</span>" +
        '<button class="btn secondary" data-act="reset">Quiz zurücksetzen</button></div>';
      root.innerHTML = html;

      root.querySelectorAll("input[type=radio]").forEach(function (inp) {
        inp.addEventListener("change", function () {
          var i = Number(inp.name.slice(1));
          antworten[i] = Number(inp.value);
          GS.store.set(storeKey, antworten);
          /* Falsche Antworten für den Wiederholungsmodus merken (nur Stationsquizze: Schlüssel <modul>.quiz) */
          var modul = storeKey.replace(/\.quiz$/, "");
          if (GS.ui.merken && GS.inhalte && GS.inhalte[modul] && GS.inhalte[modul].quiz === fragen) GS.ui.merken(modul, i, antworten[i] === fragen[i].richtig);
          render();
          if (Object.keys(antworten).length === fragen.length && onDone) onDone();
        });
      });
      root.querySelector('[data-act="reset"]').addEventListener("click", function () {
        antworten = {};
        GS.store.set(storeKey, antworten);
        render();
      });
    }
    render();
  },

  /*
   * Übung „Einordnen“: jedes Element genau einer Kategorie zuordnen.
   * cfg: { key, modul, teilziel, intro (HTML), optionen: [{ k, label }], items: [{ id, titel, text, meta, loesung, begruendung }] }
   * Speichert Antworten unter <key> und <key>.geprueft; meldet das Teilziel, wenn alles richtig ist.
   */
  einordnen: function (el, cfg) {
    var ui = GS.ui;
    var label = {};
    cfg.optionen.forEach(function (o) { label[o.k] = o.label; });
    function render() {
      var antw = GS.store.get(cfg.key, {}), geprueft = GS.store.get(cfg.key + ".geprueft", false), richtig = 0;
      var html = cfg.intro || cfg.hilfsmittel ? '<section class="card">' + (cfg.intro || "") + (cfg.hilfsmittel ? ui.hilfsmittel(cfg.hilfsmittel, cfg.hilfsmittelTitel) : "") + "</section>" : "";
      cfg.items.forEach(function (x) {
        var a = antw[x.id], ok = geprueft && a === x.loesung;
        if (ok) richtig++;
        html += '<section class="card objekt einordnen' + (geprueft && a ? (ok ? " ok" : " nok") : "") + '">' +
          "<h3>" + (x.kennung ? '<span class="id">' + ui.esc(x.kennung) + "</span> " : "") + ui.esc(x.titel) + "</h3>" +
          (x.meta ? '<p class="muted small">' + ui.esc(x.meta) + "</p>" : "") +
          (x.text ? '<p class="interview">' + ui.esc(x.text) + "</p>" : "") +
          '<div class="status-wahl" role="radiogroup" aria-label="' + ui.esc("Zuordnung für " + (x.kennung ? x.kennung + " " : "") + x.titel) + '">';
        cfg.optionen.forEach(function (o) {
          html += '<label class="st-opt st-' + o.k + (a === o.k ? " gewaehlt" : "") + '"><input type="radio" name="eo-' + x.id + '" value="' + o.k + '"' +
            (a === o.k ? " checked" : "") + "> " + ui.esc(o.label) + "</label>";
        });
        html += "</div>";
        if (geprueft && a) html += '<div class="feedback ' + (ok ? "ok" : "nok") + '">' + (ok ? "✓ " : "✗ Erwartet: " + ui.esc(label[x.loesung]) + ". ") + ui.esc(x.begruendung) + "</div>";
        html += "</section>";
      });
      html += ui.aktionen(geprueft ? richtig + " von " + cfg.items.length + " richtig" : "Noch nicht geprüft");
      el.innerHTML = html;

      el.querySelectorAll('input[type="radio"]').forEach(function (r) {
        r.addEventListener("change", function () {
          antw[r.name.slice(3)] = r.value;
          GS.store.set(cfg.key, antw);
          GS.store.set(cfg.key + ".geprueft", false);
          var y = window.scrollY; render(); window.scrollTo(0, y);
        });
      });
      ui.bind(el, {
        pruefen: function () {
          GS.store.set(cfg.key + ".geprueft", true);
          if (cfg.items.every(function (x) { return antw[x.id] === x.loesung; })) ui.fortschritt(cfg.modul, cfg.teilziel);
          render();
        },
        loesung: function () {
          var l = {};
          cfg.items.forEach(function (x) { l[x.id] = x.loesung; });
          GS.store.set(cfg.key, l); GS.store.set(cfg.key + ".geprueft", true); render();
        },
        reset: function () { GS.store.set(cfg.key, {}); GS.store.set(cfg.key + ".geprueft", false); render(); }
      });
    }
    render();
  },

  /* Einheitlicher Grundlagen-Tab: Ziel, optionale Zusatzkarten (HTML), Vorgehen, Praxistipps, Weiter-Knopf */
  grundlagen: function (el, inh, zusatz, weiter) {
    var ui = GS.ui;
    var html = '<section class="card"><h3>Worum geht es?</h3><p>' + ui.esc(inh.ziel) + "</p></section>";
    if (zusatz) html += zusatz;
    if (inh.vorgehen) html += '<section class="card"><h3>Vorgehen</h3>' + ui.flow(inh.vorgehen) + "</section>";
    if (inh.praxistipps) html += '<section class="card"><h3>Praxistipps</h3>' + ui.liste(inh.praxistipps) + "</section>";
    if (weiter) html += '<div class="actions right"><button class="btn" data-goto="' + weiter.tab + '">' + ui.esc(weiter.text) + " →</button></div>";
    el.innerHTML = html;
  },

  /* Link auf eine Station der aktiven Methode: #/<methode>/station/<id>/<tab> */
  stationHref: function (id, tab) {
    return "#/" + GS.store.methode() + "/station/" + id + (tab ? "/" + tab : "");
  },

  /* Gemeinsamer Rahmen für Stationen mit Tabs */
  station: function (root, modul, tabs, tabId) {
    var aktiv = tabId || tabs[0].id;
    /* Die Route braucht die Stations-ID; Modulname und Stations-ID sind nicht immer gleich (z. B. gsppPs3 ↔ ps3) */
    var m = (GS.methoden || []).filter(function (x) { return x.id === GS.store.methode(); })[0];
    var st = m && m.stationen.filter(function (x) { return x.modul === modul; })[0];
    var stId = st ? st.id : modul;
    var p = GS.store.get("progress." + modul, {});
    root.innerHTML = '<div class="tabbar"></div><div class="tabpanel" id="tabpanel" role="tabpanel" tabindex="-1"></div>';
    GS.ui.tabs(root.querySelector(".tabbar"),
      tabs.map(function (t) { return { id: t.id, titel: t.titel, done: t.prog && p[t.prog] }; }),
      aktiv,
      function (id) { location.hash = GS.ui.stationHref(stId, id); });
    var tab = tabs.filter(function (t) { return t.id === aktiv; })[0] || tabs[0];
    var panel = root.querySelector(".tabpanel");
    panel.setAttribute("aria-labelledby", "tab-" + tab.id);
    root.querySelectorAll(".tabbar .tab").forEach(function (b) { b.setAttribute("aria-controls", "tabpanel"); });
    tab.render(panel);
    if (tab.id === "ergebnis") panel.insertAdjacentHTML("beforeend", GS.ui.druckKnopf());
    var aktivTab = root.querySelector(".tab.active");
    if (aktivTab && aktivTab.scrollIntoView) aktivTab.scrollIntoView({ block: "nearest", inline: "center" });
    panel.querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () { location.hash = GS.ui.stationHref(stId, b.getAttribute("data-goto")); });
    });
  },

  /* Hilfsmittel einer Übung: Liste (Array) oder fertiges HTML, aufklappbar und standardmäßig offen */
  hilfsmittel: function (inhalt, titel) {
    var body = Array.isArray(inhalt) ? GS.ui.liste(inhalt) : inhalt;
    return '<details class="hilfsmittel" open><summary><strong>' + GS.ui.esc(titel || "Hilfsmittel") + "</strong></summary>" + body + "</details>";
  },

  /* Druckknopf für Ergebnisseiten; das Druck-Stylesheet blendet Navigation und Bedienelemente aus */
  druckKnopf: function () {
    return '<div class="actions druck"><button type="button" class="btn secondary" onclick="window.print()">Ergebnis drucken oder als PDF speichern</button></div>';
  },

  fortschritt: function (modul, key) {
    var p = GS.store.get("progress." + modul, {});
    p[key] = true;
    GS.store.set("progress." + modul, p);
    GS.app.refreshNav();
  },

  aktionen: function (text) {
    return '<div class="actions"><span class="muted">' + text + "</span>" +
      '<button class="btn secondary" data-act="loesung">Lösung anzeigen</button>' +
      '<button class="btn secondary" data-act="reset">Zurücksetzen</button>' +
      '<button class="btn" data-act="pruefen">Prüfen</button></div>';
  },

  bind: function (el, fns) {
    Object.keys(fns).forEach(function (k) {
      var b = el.querySelector('[data-act="' + k + '"]');
      if (b) b.addEventListener("click", fns[k]);
    });
  },

  liste: function (items) {
    return "<ul>" + items.map(function (x) { return "<li>" + GS.ui.esc(x) + "</li>"; }).join("") + "</ul>";
  },

  flow: function (items) {
    return '<ol class="flow">' + items.map(function (t) {
      return "<li><strong>" + GS.ui.esc(t.titel) + "</strong><span>" + GS.ui.esc(t.text) + "</span></li>";
    }).join("") + "</ol>";
  },

  quizTab: function (modul) {
    return function (el) {
      el.innerHTML = '<section class="card"><h3>Lernkontrolle</h3><p class="muted">Jede Frage hat genau eine richtige Antwort.</p></section><div id="quiz"></div>';
      GS.ui.quiz(el.querySelector("#quiz"), GS.inhalte[modul].quiz, modul + ".quiz", function () { GS.ui.fortschritt(modul, "quiz"); });
    };
  }
};
