/*
 * Abschlusstest und Wiederholungsmodus je Vorgehensweise.
 * - #/<methode>/abschlusstest: gemischte Fragen aus den Quizzen aller Stationen, Auswertung je Station.
 * - #/<methode>/wiederholen: alle Fragen, die in einem Stationsquiz oder im Abschlusstest falsch beantwortet wurden.
 *   Eine richtig beantwortete Frage verlässt die Liste.
 * Gespeichert wird im Lernstand der Vorgehensweise (GS.store, Schlüssel test.* und wiederholen).
 */
window.GS = window.GS || {};

(function () {
  var ui = GS.ui, ANZAHL = 12;

  function pool(m) {
    var l = [];
    m.stationen.forEach(function (st) {
      var inh = st.status === "verfuegbar" && GS.inhalte[st.modul];
      if (inh && inh.quiz) inh.quiz.forEach(function (f, i) { l.push({ modul: st.modul, i: i, st: st }); });
    });
    return l;
  }
  function frage(modul, i) { var inh = GS.inhalte[modul]; return inh && inh.quiz && inh.quiz[i]; }
  function station(m, modul) { return m.stationen.filter(function (s) { return s.modul === modul; })[0]; }
  function href(m, st) { return "#/" + m.id + "/station/" + st.id + "/quiz"; }
  /* Lernziele einer Station, deren Fragen nicht alle richtig beantwortet wurden */
  function zieleHtml(m, st) {
    var z = GS.ui.lernziele ? GS.ui.lernziele(m, st) : [];
    return z.length ? '<p class="small muted">Lernziele dieser Station:</p>' + GS.ui.liste(z) : "";
  }

  /* Falsch beantwortete Fragen merken bzw. nach richtiger Antwort entfernen (aufgerufen von ui.quiz und vom Test) */
  GS.ui.merken = function (modul, i, richtig) {
    var l = GS.store.get("wiederholen", []), k = modul + "#" + i, pos = l.indexOf(k);
    if (!richtig && pos < 0) l.push(k);
    if (richtig && pos >= 0) l.splice(pos, 1);
    GS.store.set("wiederholen", l);
  };
  GS.ui.wiederholenAnzahl = function () {
    return GS.store.get("wiederholen", []).filter(function (k) { var p = k.split("#"); return frage(p[0], +p[1]); }).length;
  };

  function mischen(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* Eine Frage als Fieldset; a = gewählte Antwort oder undefined; zeigen = Auflösung anzeigen */
  function fieldset(f, name, nr, a, zeigen, meta) {
    var html = '<fieldset class="quiz-frage"><legend>' + nr + ". " + ui.esc(f.frage) + "</legend>" + (meta ? '<p class="muted small">' + meta + "</p>" : "");
    f.optionen.forEach(function (o, j) {
      var cls = zeigen ? (j === f.richtig ? " richtig" : j === a ? " falsch" : "") : "";
      html += '<label class="quiz-option' + cls + '"><input type="radio" name="' + name + '" value="' + j + '"' + (a === j ? " checked" : "") + (zeigen ? " disabled" : "") + "> <span>" + ui.esc(o) + "</span></label>";
    });
    if (zeigen) html += '<p class="feedback ' + (a === f.richtig ? "ok" : "nok") + '"><strong>' + (a === f.richtig ? "Richtig." : a === undefined ? "Nicht beantwortet." : "Nicht ganz.") + "</strong> " + ui.esc(f.erklaerung) + "</p>";
    return html + "</fieldset>";
  }

  GS.ui.abschlusstest = function (main, m) {
    var alle = pool(m);
    function neu() {
      var auswahl = mischen(alle.slice()).slice(0, Math.min(ANZAHL, alle.length)).map(function (x) { return x.modul + "#" + x.i; });
      GS.store.set("test.auswahl", auswahl); GS.store.set("test.antworten", {}); GS.store.set("test.abgegeben", false);
    }
    var gueltig = (GS.store.get("test.auswahl", []) || []).every(function (k) { var p = k.split("#"); return frage(p[0], +p[1]); });
    if (!GS.store.get("test.auswahl") || !gueltig || !GS.store.get("test.auswahl").length) neu();

    function render() {
      var auswahl = GS.store.get("test.auswahl"), antw = GS.store.get("test.antworten", {}), ab = GS.store.get("test.abgegeben", false);
      var html = '<header class="page-head"><p class="kicker">' + ui.esc(m.titel) + " · Lernkontrolle</p><h2>Abschlusstest</h2>" +
        '<p class="lead">' + auswahl.length + " gemischte Fragen aus den Quizzen aller " + m.stationen.length + " Stationen. Beantworte alle Fragen und werte dann aus; falsch beantwortete Fragen landen im Wiederholungsmodus.</p></header>";
      if (ab) {
        var proSt = {}, richtig = 0;
        auswahl.forEach(function (k) {
          var p = k.split("#"), f = frage(p[0], +p[1]), ok = antw[k] === f.richtig;
          if (ok) richtig++;
          (proSt[p[0]] = proSt[p[0]] || { r: 0, n: 0 }).n++;
          if (ok) proSt[p[0]].r++;
        });
        var quote = Math.round(richtig / auswahl.length * 100);
        html += '<section class="card ergebnis-test"><h3>Ergebnis: ' + richtig + " von " + auswahl.length + " richtig (" + quote + " %)</h3>" +
          '<div class="table-wrap"><table class="table"><thead><tr><th scope="col">Station</th><th scope="col">Richtig</th><th scope="col">Empfehlung</th></tr></thead><tbody>';
        m.stationen.forEach(function (st) {
          var x = proSt[st.modul];
          if (!x) return;
          html += "<tr><td>" + st.nr + " " + ui.esc(st.titel) + "</td><td>" + x.r + " von " + x.n + "</td><td>" +
            (x.r === x.n ? '<span class="muted">sicher</span>' : '<a href="' + href(m, st).replace(/\/quiz$/, "/grundlagen") + '">Grundlagen wiederholen</a>' + zieleHtml(m, st)) + "</td></tr>";
        });
        html += "</tbody></table></div>" + '<div class="actions"><a class="btn secondary" href="#/' + m.id + '/wiederholen">Falsche Fragen wiederholen (' + GS.ui.wiederholenAnzahl() + ")</a>" +
          '<button type="button" class="btn" data-test="neu">Neuen Test zusammenstellen</button></div></section>';
      }
      html += '<form class="test" novalidate>';
      auswahl.forEach(function (k, n) {
        var p = k.split("#"), st = station(m, p[0]);
        html += fieldset(frage(p[0], +p[1]), "t" + n, n + 1, antw[k], ab, st ? "Station " + st.nr + " · " + ui.esc(st.titel) : "");
      });
      var offen = auswahl.filter(function (k) { return antw[k] === undefined; }).length;
      html += "</form>";
      if (!ab) html += '<div class="actions"><span class="muted" aria-live="polite">' + (offen ? offen + " Fragen noch offen" : "Alle Fragen beantwortet") + "</span>" +
        '<button type="button" class="btn secondary" data-test="neu">Andere Fragen</button><button type="button" class="btn" data-test="auswerten"' + (offen ? " disabled" : "") + ">Auswerten</button></div>";
      main.innerHTML = html;

      main.querySelectorAll("form.test input[type=radio]").forEach(function (inp) {
        inp.addEventListener("change", function () {
          var k = auswahl[+inp.name.slice(1)];
          antw[k] = +inp.value; GS.store.set("test.antworten", antw);
          var offen2 = auswahl.filter(function (x) { return antw[x] === undefined; }).length;
          main.querySelector('[data-test="auswerten"]').disabled = offen2 > 0;
          main.querySelector(".actions [aria-live]").textContent = offen2 ? offen2 + " Fragen noch offen" : "Alle Fragen beantwortet";
        });
      });
      main.querySelectorAll('[data-test="neu"]').forEach(function (b) { b.addEventListener("click", function () { neu(); render(); window.scrollTo(0, 0); }); });
      var aus = main.querySelector('[data-test="auswerten"]');
      if (aus) aus.addEventListener("click", function () {
        auswahl.forEach(function (k) { var p = k.split("#"); GS.ui.merken(p[0], +p[1], antw[k] === frage(p[0], +p[1]).richtig); });
        GS.store.set("test.abgegeben", true);
        render(); window.scrollTo(0, 0);
        var h = main.querySelector(".ergebnis-test h3"); if (h) { h.setAttribute("tabindex", "-1"); h.focus(); }
      });
    }
    render();
  };

  GS.ui.wiederholen = function (main, m) {
    var sitzung = {};
    function gemerkt() { return GS.store.get("wiederholen", []).filter(function (k) { var p = k.split("#"); return frage(p[0], +p[1]); }); }
    /* Feste Reihenfolge für diese Sitzung; beantwortete Fragen bleiben mit Auflösung sichtbar */
    var zeigen = gemerkt();
    function render() {
      var liste = gemerkt();
      var html = '<header class="page-head"><p class="kicker">' + ui.esc(m.titel) + " · Lernkontrolle</p><h2>Wiederholen</h2>" +
        '<p class="lead">Hier sammeln sich alle Fragen, die du in einem Stationsquiz oder im Abschlusstest falsch beantwortet hast. Eine richtig beantwortete Frage verlässt die Liste.</p></header>';
      if (!zeigen.length) {
        html += '<section class="card"><p>Keine Fragen zum Wiederholen – entweder ist alles richtig beantwortet oder es wurde noch kein Quiz bearbeitet.</p>' +
          '<div class="actions"><a class="btn" href="#/' + m.id + '/abschlusstest">Zum Abschlusstest</a></div></section>';
        main.innerHTML = html; return;
      }
      html += '<p class="muted" aria-live="polite">' + liste.length + (liste.length === 1 ? " Frage" : " Fragen") + ' zum Wiederholen</p><form class="test" novalidate>';
      zeigen.forEach(function (k, n) {
        var p = k.split("#"), st = station(m, p[0]);
        html += fieldset(frage(p[0], +p[1]), "w" + n, n + 1, sitzung[k], k in sitzung, st ? '<a href="' + href(m, st).replace(/\/quiz$/, "/grundlagen") + '">Station ' + st.nr + " · " + ui.esc(st.titel) + "</a>" : "");
      });
      main.innerHTML = html + "</form>";
      main.querySelectorAll("form.test input[type=radio]").forEach(function (inp) {
        inp.addEventListener("change", function () {
          var k = zeigen[+inp.name.slice(1)], p = k.split("#");
          sitzung[k] = +inp.value;
          GS.ui.merken(p[0], +p[1], sitzung[k] === frage(p[0], +p[1]).richtig);
          var y = window.scrollY; render(); window.scrollTo(0, y);
          var fs = main.querySelectorAll("fieldset")[+inp.name.slice(1)];
          if (fs) { fs.setAttribute("tabindex", "-1"); fs.focus({ preventScroll: true }); }
        });
      });
    }
    render();
  };

  /* Karte für die Startseite einer Vorgehensweise */
  GS.ui.lernkontrolleKarte = function (m) {
    var n = pool(m).length, w = GS.ui.wiederholenAnzahl(), ab = GS.store.get("test.abgegeben", false);
    return '<section class="card"><h3>Lernkontrolle</h3><p>Abschlusstest mit ' + Math.min(ANZAHL, n) + " gemischten Fragen aus " + n + " Quizfragen aller Stationen" +
      (ab ? " – zuletzt ausgewertet." : ".") + " Falsch beantwortete Fragen aus Quizzen und Test sammelt der Wiederholungsmodus.</p>" +
      '<div class="actions"><a class="btn" href="#/' + m.id + '/abschlusstest">Abschlusstest</a>' +
      '<a class="btn secondary" href="#/' + m.id + '/wiederholen">Wiederholen (' + w + (w === 1 ? " Frage" : " Fragen") + ")</a></div></section>";
  };
})();
