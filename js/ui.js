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
    var html = '<div class="tabs" role="tablist">';
    tabs.forEach(function (t) {
      var done = t.done ? ' <span class="tick" aria-label="erledigt">✓</span>' : "";
      html +=
        '<button role="tab" class="tab' + (t.id === activeId ? " active" : "") +
        '" data-tab="' + t.id + '" aria-selected="' + (t.id === activeId) + '">' +
        GS.ui.esc(t.titel) + done + "</button>";
    });
    html += "</div>";
    container.innerHTML = html;
    container.querySelectorAll(".tab").forEach(function (b) {
      b.addEventListener("click", function () { onChange(b.getAttribute("data-tab")); });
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
            (a === j ? " checked" : "") + (a !== undefined ? " disabled" : "") + "> " + GS.ui.esc(o) + "</label>";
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

  /* Link auf eine Station der aktiven Methode: #/<methode>/station/<id>/<tab> */
  stationHref: function (id, tab) {
    return "#/" + GS.store.methode() + "/station/" + id + (tab ? "/" + tab : "");
  },

  /* Gemeinsamer Rahmen für Stationen mit Tabs */
  station: function (root, modul, tabs, tabId) {
    var aktiv = tabId || tabs[0].id;
    var p = GS.store.get("progress." + modul, {});
    root.innerHTML = '<div class="tabbar"></div><div class="tabpanel"></div>';
    GS.ui.tabs(root.querySelector(".tabbar"),
      tabs.map(function (t) { return { id: t.id, titel: t.titel, done: t.prog && p[t.prog] }; }),
      aktiv,
      function (id) { location.hash = GS.ui.stationHref(modul, id); });
    var tab = tabs.filter(function (t) { return t.id === aktiv; })[0] || tabs[0];
    var panel = root.querySelector(".tabpanel");
    tab.render(panel);
    var aktivTab = root.querySelector(".tab.active");
    if (aktivTab && aktivTab.scrollIntoView) aktivTab.scrollIntoView({ block: "nearest", inline: "center" });
    panel.querySelectorAll("[data-goto]").forEach(function (b) {
      b.addEventListener("click", function () { location.hash = GS.ui.stationHref(modul, b.getAttribute("data-goto")); });
    });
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
