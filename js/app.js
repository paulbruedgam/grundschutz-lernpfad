/*
 * App-Shell: Navigation, Routing, Übersichts- und Methodenseiten.
 * Routen:
 *   #/                                   Übersicht mit Methodenauswahl
 *   #/<methode>                          Startseite einer Vorgehensweise
 *   #/<methode>/station/<id>[/<tab>]     Station einer Vorgehensweise
 *   #/station/<id>[/<tab>]               alte Route (bis 0.4.x) → #/standard/station/…
 */
window.GS = window.GS || {};

GS.app = (function () {
  var ui = GS.ui;
  var lage = { methode: null, station: null };

  function methodeVon(id) { return ui.byId(GS.methoden, id); }
  function methodeHref(m) { return "#/" + m.id; }
  function stationHref(m, st, tab) { return "#/" + m.id + "/station/" + st.id + (tab ? "/" + tab : ""); }

  function stationsFortschritt(m, st) {
    var mod = st.modul && GS.module[st.modul];
    if (!mod || st.status === "geplant") return null;
    var p = GS.store.getIn(m.id, "progress." + st.modul, {});
    var done = mod.teilziele.filter(function (k) { return p[k]; }).length;
    return { done: done, total: mod.teilziele.length };
  }

  function methodenFortschritt(m) {
    var done = 0, total = 0;
    m.stationen.forEach(function (st) {
      var f = stationsFortschritt(m, st);
      if (f) { done += f.done; total += f.total; }
    });
    return total ? { done: done, total: total } : null;
  }

  function pill(f, zusatz) {
    return f ? '<span class="pill' + (f.done === f.total ? " ok" : "") + '">' + f.done + "/" + f.total + (zusatz || "") + "</span>" : "";
  }

  /* Status einer Station: fertig, arbeit (begonnen), offen oder geplant */
  function stationsStatus(m, st) {
    if (st.status === "geplant" || m.status === "geplant") return "geplant";
    var f = stationsFortschritt(m, st);
    if (!f) return "geplant";
    return f.done === f.total ? "fertig" : f.done > 0 ? "arbeit" : "offen";
  }
  var STATUS_TEXT = { fertig: "Abgeschlossen", arbeit: "In Bearbeitung", offen: "Offen", geplant: "Geplant", aktuell: "Aktuell" };
  function statusBadge(s) { return '<span class="status s-' + s + '">' + STATUS_TEXT[s] + "</span>"; }

  /* Abgeschlossene Stationen und Teilziele über alle oder eine Vorgehensweise */
  function bilanz(liste) {
    var b = { fertig: 0, stationen: 0, done: 0, total: 0 };
    liste.forEach(function (m) {
      if (m.status === "geplant") return;
      m.stationen.forEach(function (st) {
        var f = stationsFortschritt(m, st);
        if (!f) return;
        b.stationen++; b.done += f.done; b.total += f.total;
        if (f.done === f.total) b.fertig++;
      });
    });
    b.prozent = b.total ? Math.round(100 * b.done / b.total) : 0;
    return b;
  }
  GS.gesamtBilanz = function () { return bilanz(GS.methoden); };
  function balken(prozent) { return '<div class="fortschritt" aria-hidden="true"><span style="width:' + prozent + '%"></span></div>'; }

  function bereiche() {
    var m = lage.methode && methodeVon(lage.methode);
    return [
      { href: "#/", titel: "Lernpfad", aktiv: lage.bereich === "lernpfad" },
      { href: "#/fallbeispiel", titel: "Fallbeispiel (Brandtwerk)", aktiv: lage.bereich === "fallbeispiel" },
      { href: "#/vergleich", titel: "Methoden & Standards", aktiv: lage.bereich === "vergleich" },
      { href: "#/glossar", titel: "Glossar", aktiv: lage.bereich === "glossar" },
      { href: m && m.status !== "geplant" ? "#/" + m.id + "/mappe" : "#/mappen", titel: "Dokumentenmappe", aktiv: lage.bereich === "mappe" }
    ];
  }

  function refreshKopf() {
    var leiste = document.getElementById("funktionsleiste");
    if (leiste) leiste.innerHTML = bereiche().map(function (b) {
      return '<a href="' + b.href + '"' + (b.aktiv ? ' aria-current="page"' : "") + ">" + ui.esc(b.titel) + "</a>";
    }).join("");
    var g = document.getElementById("gesamtfortschritt");
    if (g) {
      var b = bilanz(GS.methoden);
      g.innerHTML = "<p><b>Gesamtfortschritt: " + b.prozent + " %</b> (" + b.fertig + "/" + b.stationen + " Stationen)</p>" + balken(b.prozent);
      g.setAttribute("title", b.done + " von " + b.total + " Teilzielen erledigt");
    }
  }

  function refreshNav() {
    var nav = document.getElementById("nav");
    var am = lage.methode && methodeVon(lage.methode);
    var b = bilanz(am ? [am] : GS.methoden);
    var html = '<div class="nav-uebersicht"><p class="nav-titel">' + (am ? ui.esc(am.titel) : "Lernpfad Übersicht") + "</p>" +
      (b.stationen ? balken(b.prozent) + '<p class="small">' + b.fertig + " von " + b.stationen + " Stationen abgeschlossen</p>" : '<p class="small">In Vorbereitung</p>') + "</div>";
    html += '<ul class="nav-bereiche" role="list">' + bereiche().map(function (x) {
      return '<li><a class="nav-item' + (x.aktiv ? " active" : "") + '" href="' + x.href + '"' + (x.aktiv ? ' aria-current="page"' : "") + ">" + ui.esc(x.titel) + "</a></li>";
    }).join("") + "</ul>";
    if (GS.pfad) html += '<a class="nav-item nav-pfad' + (lage.pfad ? " active" : "") + '" href="#/pfad"' + (lage.pfad && !lage.pfadMappe ? ' aria-current="page"' : "") + '><span class="t">Gesamtpfad Basis → Kern → Standard</span></a>';
    var offen = navOffen();
    GS.methoden.forEach(function (m) {
      var geplant = m.status === "geplant", aktiv = lage.methode === m.id, auf = aktiv || offen.indexOf(m.id) >= 0;
      var f = methodenFortschritt(m);
      html += '<div class="nav-methode' + (aktiv ? " aktiv" : "") + '"><div class="nav-kopf">' +
        '<a class="nav-group' + (aktiv && !lage.station ? " active" : "") + (geplant ? " geplant" : "") + '" href="' + methodeHref(m) + '"' +
        (aktiv && !lage.station ? ' aria-current="page"' : "") + '><span class="m-titel">' + ui.esc(m.titel) + '</span><small class="m-std">' + ui.esc(m.standard) + "</small></a>" +
        (geplant ? '<span class="pill">geplant</span>' : pill(f)) +
        '<button type="button" class="nav-auf" aria-expanded="' + auf + '" aria-controls="nav-st-' + m.id + '" data-methode="' + m.id + '"' +
        (aktiv ? ' disabled title="Aktive Vorgehensweise"' : "") + '><span class="sr-only">Stationen von ' + ui.esc(m.titel) + " " + (auf ? "zuklappen" : "aufklappen") + "</span></button></div>" +
        '<div class="nav-stationen" id="nav-st-' + m.id + '"' + (auf ? "" : " hidden") + ">";
      m.stationen.forEach(function (st) {
        var cur = aktiv && lage.station === st.id, s = stationsStatus(m, st);
        var meta = s === "geplant" && st.meilenstein ? '<span class="status s-geplant">' + ui.esc(st.meilenstein) + "</span>" : statusBadge(cur ? "aktuell" : s);
        html += '<a class="nav-item' + (cur ? " active" : "") + (s === "geplant" ? " geplant" : "") + '" href="' + stationHref(m, st) + '"' +
          (cur ? ' aria-current="page"' : "") + '><span class="nr s-' + (cur ? "aktuell" : s) + '" aria-hidden="true">' + (s === "fertig" && !cur ? "✓" : st.nr) + '</span><span class="t"><span class="sr-only">Station ' + st.nr + ": </span>" + ui.esc(st.titel) + "</span>" + meta + "</a>";
      });
      html += "</div></div>";
    });
    nav.innerHTML = html;
    refreshKopf();
  }

  /* Aufgeklappte Vorgehensweisen im Menü (zusätzlich zur aktiven), pro Browser gemerkt */
  var NAV_KEY = "gs-nav-offen";
  function navOffen() {
    try { return JSON.parse(localStorage.getItem(NAV_KEY)) || []; } catch (e) { return []; }
  }
  function navUmschalten(id) {
    var o = navOffen(), i = o.indexOf(id);
    if (i >= 0) o.splice(i, 1); else o.push(id);
    try { localStorage.setItem(NAV_KEY, JSON.stringify(o)); } catch (e) { /* ohne Speicher nur für diese Sitzung */ }
    var btn = document.querySelector('.nav-auf[data-methode="' + id + '"]'), list = document.getElementById("nav-st-" + id);
    var auf = i < 0;
    btn.setAttribute("aria-expanded", String(auf));
    btn.querySelector(".sr-only").textContent = btn.querySelector(".sr-only").textContent.replace(/(auf|zu)klappen$/, auf ? "zuklappen" : "aufklappen");
    list.hidden = !auf;
  }

  function prozessleiste(m, aktivId) {
    var pr = m.prozess || { vorher: [], nachher: [] };
    var html = '<nav class="prozess" aria-label="Einordnung im Sicherheitsprozess">';
    pr.vorher.forEach(function (p) { html += '<span class="ps aussen">' + ui.esc(p) + "</span>"; });
    m.stationen.forEach(function (st) {
      html += '<a class="ps' + (st.id === aktivId ? " aktiv" : "") + '" href="' + stationHref(m, st) + '">' +
        st.nr + " " + ui.esc(st.titel) + "</a>";
    });
    pr.nachher.forEach(function (p) { html += '<span class="ps aussen">' + ui.esc(p) + "</span>"; });
    return html + "</nav>";
  }

  /* Steckbrief des Fallbeispiels; mit Vorgehensweise m zeigt er deren betrachteten Umfang, mitGrafik daneben die Standortgrafik */
  function steckbrief(m, ohneUmfang, mitGrafik) {
    var fb = GS.fallbeispiel, u = fb.unternehmen, umf = m && fb.umfaenge && fb.umfaenge[m.id];
    return '<section class="card"><h3>Fallbeispiel: ' + ui.esc(u.name) +
      ' <span class="badge">' + ui.esc(u.hinweis) + "</span></h3>" + (mitGrafik ? '<div class="steckbrief-grafik">' : "") + "<dl class=\"steckbrief\">" +
      "<dt>Branche</dt><dd>" + ui.esc(u.branche) + "</dd>" +
      "<dt>Mitarbeitende</dt><dd>" + u.mitarbeitende + "</dd>" +
      "<dt>Standort</dt><dd>" + ui.esc(u.standort) + "</dd>" +
      (ohneUmfang ? "" : "<dt>Betrachteter Umfang</dt><dd>" + (umf ? ui.esc(umf.text) :
        'Je Vorgehensweise ein anderer Ausschnitt – <a href="#/fallbeispiel">Übersicht im Fallbeispiel</a>') + "</dd>") + "</dl>" +
      (mitGrafik ? standortgrafik() + "</div>" : "") +
      '<p class="muted small">Alle Vorgehensweisen nutzen dasselbe Fallbeispiel – so lassen sich die Ergebnisse vergleichen.</p></section>';
  }

  /* Standortgrafik: Gebäude mit ihren Geschäftsprozessen und die externen Partner. Mit Vorgehensweise m sind
     die betrachteten Prozesse hervorgehoben, die übrigen ausgegraut. Reines HTML, damit die Texte auch auf
     schmalen Bildschirmen lesbar bleiben und umbrechen. */
  function standortgrafik(m) {
    var fb = GS.fallbeispiel, g = fb.gesamt, umf = m && fb.umfaenge[m.id], name = {};
    g.prozesse.forEach(function (p) { name[p.id] = p.name; });
    function drin(id) { return !umf || umf.prozesse.indexOf(id) >= 0; }
    function zustand(id) { return umf ? '<span class="sr-only">' + (drin(id) ? " (betrachtet)" : " (nicht betrachtet)") + "</span>" : ""; }
    var dach = '<svg class="halle-dach" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
      '<path d="M0 12 L0 0 L20 12 L20 0 L40 12 L40 0 L60 12 L60 0 L80 12 L80 0 L100 12 L100 0 L120 12" vector-effect="non-scaling-stroke"/></svg>';
    var html = '<figure class="standort' + (umf ? " mit-umfang" : "") + '" aria-label="Standort von ' + ui.esc(fb.unternehmen.name) + '">';
    if (umf) html += '<p class="standort-legende" aria-hidden="true"><span class="leg an">betrachtet</span><span class="leg aus">nicht betrachtet</span></p>';
    html += '<div class="standort-gelaende"><p class="standort-label">Standort</p><div class="standort-spalten">';
    g.gebaeude.forEach(function (geb) {
      var aktiv = geb.prozesse.some(drin);
      html += '<div class="gebaeude ' + ui.esc(geb.form) + (aktiv ? "" : " aus") + '">' + (geb.form === "halle" ? dach : "") +
        '<p class="gebaeude-name">' + ui.esc(geb.name) + '</p><ul class="standort-prozesse">' +
        geb.prozesse.map(function (id) {
          return '<li class="' + (drin(id) ? "an" : "aus") + '"><span class="kennung">' + ui.esc(id) + "</span> " + ui.esc(name[id]) + zustand(id) + "</li>";
        }).join("") + "</ul></div>";
    });
    html += '</div></div><div class="standort-spalten standort-extern">';
    g.gebaeude.forEach(function (geb) {
      html += "<div>" + g.extern.filter(function (x) { return geb.prozesse.indexOf(x.prozess) >= 0; }).map(function (x) {
        return '<p class="extern ' + (drin(x.prozess) ? "an" : "aus") + '">' + ui.esc(x.name) + ' <span class="extern-zusatz">extern, ' + ui.esc(x.prozess) + "</span>" + zustand(x.prozess) + "</p>";
      }).join("") + "</div>";
    });
    return html + "</div></figure>";
  }

  /* Geschäftsprozesse des Unternehmens als Standortgrafik; mit Vorgehensweise m markiert, welche sie betrachtet */
  function prozesskarte(m) {
    return '<section class="card"><h3>Geschäftsprozesse von Brandtwerk</h3>' + standortgrafik(m) +
      '<p class="muted small"><a href="#/fallbeispiel">Fallbeispiel mit allen Prozessen, Anwendungen und Umfängen</a></p></section>';
  }

  function kennzahlen() {
    var fb = GS.fallbeispiel;
    return '<section class="card"><h3>Informationsverbund der Standard-Absicherung</h3><ul class="kennzahlen">' +
      "<li><b>" + fb.prozesse.length + "</b> Geschäftsprozesse</li>" +
      "<li><b>" + fb.anwendungen.length + "</b> Anwendungen</li>" +
      "<li><b>" + fb.systeme.length + "</b> IT-Systeme (Zielobjekte)</li>" +
      "<li><b>" + fb.raeume.length + "</b> Räume</li>" +
      "<li><b>" + fb.verbindungen.length + "</b> Kommunikationsverbindungen</li></ul>" +
      '<p class="muted">Die Zahlen ergeben sich erst im Laufe der Strukturanalyse – sie dienen hier nur zur Orientierung.</p></section>';
  }

  function download(name, text) {
    var blob = new Blob([text], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  function renderUebersicht(main) {
    var html = '<header class="page-head"><h2>Sicherheitskonzepte nach IT-Grundschutz</h2>' +
      '<p class="lead">Interaktiver Lernpfad durch die Vorgehensweisen des BSI. Wähle eine Vorgehensweise – ' +
      "ein durchgehendes Fallbeispiel verbindet die Stationen: Das Ergebnis eines Schritts ist die Eingabe des nächsten.</p></header>";

    if (ui.einstiegKarte) html += ui.einstiegKarte();
    html += '<section class="card"><h3>Vorgehensweisen</h3><ul class="methoden">';
    GS.methoden.forEach(function (m) {
      var f = methodenFortschritt(m), geplant = m.status === "geplant";
      html += '<li class="' + (geplant ? "geplant" : "verfuegbar") + '"><a href="' + methodeHref(m) + '">' +
        '<span class="m-kopf"><strong>' + ui.esc(m.titel) + '</strong><span class="badge neutral">' + ui.esc(m.standard) + "</span></span>" +
        "<small>" + ui.esc(m.kurz) + "</small>" +
        (geplant ? '<span class="pill">in Vorbereitung</span>' : pill(f, " Teilziele")) + "</a></li>";
    });
    html += "</ul>" + (ui.pfadLink ? ui.pfadLink() : "") + vergleichLink() + "</section>";

    html += '<div class="grid-2">' + steckbrief() + prozesskarte() + "</div>";

    html += '<section class="card hinweis"><h3>Hinweise</h3><ul>' +
      "<li>Der Lernstand wird nur lokal in diesem Browser gespeichert, getrennt je Vorgehensweise.</li>" +
      "<li>Die Texte sind eigene Zusammenfassungen. Maßgeblich sind die BSI-Standards 200-1, 200-2, 200-3 und 300-1 sowie das IT-Grundschutz-Kompendium.</li>" +
      "<li>Das Unternehmen und alle Daten des Fallbeispiels sind frei erfunden.</li></ul>" +
      '<div class="actions"><button class="btn secondary" data-act="export">Lernstand exportieren (JSON)</button>' +
      '<label class="btn secondary datei">Lernstand importieren<input type="file" accept="application/json,.json" data-act="import" class="sr-only"></label>' +
      '<button class="btn secondary danger" data-act="reset">Gesamten Lernstand zurücksetzen</button></div></section>';
    main.innerHTML = html;
    if (ui.einstiegBinden) ui.einstiegBinden(main);

    main.querySelector('[data-act="reset"]').addEventListener("click", function () {
      if (window.confirm("Gesamten Lernstand aller Vorgehensweisen in diesem Browser löschen?")) { GS.store.reset(); route(); }
    });
    main.querySelector('[data-act="export"]').addEventListener("click", function () {
      download("gs-lernstand.json", GS.store.exportJSON());
    });
    main.querySelector('[data-act="import"]').addEventListener("change", function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var leser = new FileReader();
      leser.onload = function () {
        if (!window.confirm("Den aktuellen Lernstand durch die Datei „" + f.name + "“ ersetzen?")) return;
        if (GS.store.importJSON(String(leser.result))) route();
        else window.alert("Die Datei enthält keinen gültigen Lernstand.");
      };
      leser.readAsText(f);
    });
  }

  function renderMethode(main, m) {
    var html = m.stationen.length ? prozessleiste(m, null) : "";
    html += '<header class="page-head"><p class="kicker">' + ui.esc(m.quelle) + "</p><h2>" + ui.esc(m.titel) + "</h2>" +
      '<p class="lead">' + ui.esc(m.kurz) + "</p>" +
      (m.stationen.length && ui.methodenDauer ? '<p class="muted small">' + m.stationen.length + " Stationen · Zeitbedarf " + ui.esc(ui.dauer(ui.methodenDauer(m))) + " (Richtwert)</p>" : "") + "</header>";

    if (m.status === "geplant") {
      html += '<section class="card geplant-box"><h3>In Vorbereitung</h3><p>Diese Vorgehensweise wird in einer der nächsten Versionen ergänzt. ' +
        "Sie nutzt dasselbe Fallbeispiel wie die übrigen Vorgehensweisen.</p>" +
        '<a class="btn secondary" href="#/">Zur Übersicht</a></section>';
      main.innerHTML = html;
      return;
    }

    html += '<div class="grid-2">' + steckbrief(m) + prozesskarte(m) + "</div>";
    if (m.id === "standard") html += kennzahlen();
    html += '<section class="card"><h3>Lernpfad</h3><ol class="stationen">';
    m.stationen.forEach(function (st) {
      var f = stationsFortschritt(m, st);
      html += '<li class="' + st.status + '"><a href="' + stationHref(m, st) + '"><span class="nr">' + st.nr + "</span>" +
        "<span><strong>" + ui.esc(st.titel) + "</strong><small>" + ui.esc(st.kurz) + (ui.minuten && ui.minuten(m, st) ? " · " + ui.esc(ui.dauer(ui.minuten(m, st))) : "") + "</small></span>" +
        (st.status === "geplant" ? '<span class="pill">folgt in ' + st.meilenstein + "</span>" : pill(f, " erledigt")) +
        "</a></li>";
    });
    html += "</ol>" + (ui.pfadLink && (m.id === "basis" || m.id === "kern" || m.id === "standard") ? ui.pfadLink() : "") + (m.id === "standard" || m.id === "gspp" || m.id === "bcm" ? vergleichLink() : "") +
      '<div class="actions"><button class="btn secondary danger" data-act="reset">Lernstand dieser Vorgehensweise zurücksetzen</button></div></section>';
    html += '<div class="grid-2">' + ui.lernkontrolleKarte(m) + ui.mappeKarte(m) + (ui.auditKarte ? ui.auditKarte(m) : "") + "</div>";
    main.innerHTML = html;

    main.querySelector('[data-act="reset"]').addEventListener("click", function () {
      if (window.confirm("Lernstand der " + m.titel + " in diesem Browser löschen?")) { GS.store.resetMethode(m.id); route(); }
    });
  }

  function referenz(m, st) {
    var u = GS.fallbeispiel.unternehmen;
    return '<section class="card referenz" aria-labelledby="ref-titel"><h3 id="ref-titel">Fallbeispiel: ' + ui.esc(u.name) + "</h3>" +
      '<p class="profil-streifen">' + ui.esc(u.branche) + " · " + u.mitarbeitende + " Mitarbeitende · " + ui.esc(u.standort) + "</p>" +
      (GS.fallbeispiel.umfaenge[m.id] ? '<p class="profil-streifen"><strong>Betrachteter Umfang:</strong> ' + ui.esc(GS.fallbeispiel.umfaenge[m.id].kurz) + ' · <a href="#/fallbeispiel">alle Prozesse</a></p>' : "") +
      '<div class="io"><div><span>Eingabe</span>' + ui.esc(st.eingabe) + '</div><div><span>Ergebnis</span>' + ui.esc(st.ergebnis) + "</div></div>" +
      (st.stufen && ui.stufenInfo ? ui.stufenInfo(st.stufen) : "") + (ui.lernzieleBox ? ui.lernzieleBox(m, st) : "") + "</section>";
  }

  function renderStation(main, m, st, tab) {
    var html = prozessleiste(m, st.id);
    html += '<header class="page-head"><div class="kopf-zeile"><div><h2>Station ' + st.nr + ": " + ui.esc(st.titel) + "</h2>" +
      '<div class="kopf-tags"><span class="tag">' + ui.esc(m.titel) + '</span><span class="tag">' + ui.esc(st.quelle) + "</span></div></div>" +
      '<div class="kopf-status">' + statusBadge(stationsStatus(m, st)) + "</div></div>" +
      '<p class="lead">' + ui.esc(st.kurz) + "</p></header>" +
      '<div class="arbeitsbereich">' + referenz(m, st) + '<div id="station"></div></div>';
    main.innerHTML = html;
    var root = main.querySelector("#station");

    if (st.status === "geplant" || !GS.module[st.modul]) {
      root.innerHTML = '<section class="card geplant-box"><h3>In Vorbereitung</h3><p>Diese Station wird in einer der nächsten Versionen ergänzt. ' +
        "Sie baut auf den Ergebnissen der vorherigen Station auf.</p>" +
        '<a class="btn secondary" href="' + methodeHref(m) + '">Zum Lernpfad</a></section>';
      return;
    }
    GS.module[st.modul].render(root, tab);
  }

  /* Fallbeispiel als eigener Bereich: das ganze Unternehmen (GS.fallbeispiel.gesamt) und der Ausschnitt je Vorgehensweise.
     IT-Systeme, Räume und Verbindungen erarbeitet man in der Strukturanalyse – sie stehen hier nicht. */
  function renderFallbeispiel(main) {
    var fb = GS.fallbeispiel, g = fb.gesamt, ix = {}, nutzer = {};
    g.anwendungen.forEach(function (a) { ix[a.id] = a; nutzer[a.id] = []; });
    g.prozesse.forEach(function (p) { p.anwendungen.forEach(function (a) { nutzer[a].push(p.id); }); });
    var methoden = GS.methoden.filter(function (m) { return fb.umfaenge[m.id]; });
    function inMethoden(id) {
      return methoden.filter(function (m) { return fb.umfaenge[m.id].prozesse.indexOf(id) >= 0; })
        .map(function (m) { return '<a class="tag" href="#/' + m.id + '">' + ui.esc(m.titel) + "</a>"; }).join(" ");
    }
    var html = '<header class="page-head"><h2>Fallbeispiel: ' + ui.esc(fb.unternehmen.name) + "</h2>" +
      '<p class="lead">Alle Vorgehensweisen nutzen dasselbe fiktive Unternehmen mit vier Geschäftsprozessen. Jede Vorgehensweise betrachtet davon einen eigenen Ausschnitt – so lassen sich die Ergebnisse vergleichen.</p></header>';
    html += steckbrief(null, true, true);
    html += '<section class="card"><h3>Geschäftsprozesse</h3><div class="table-wrap"><table class="table fb-prozesse"><thead><tr><th scope="col">Kennung</th><th scope="col">Prozess</th><th scope="col">Beschreibung</th><th scope="col">Informationen</th><th scope="col">Anwendungen und Ressourcen</th><th scope="col">Betrachtet in</th></tr></thead><tbody>';
    g.prozesse.forEach(function (p) {
      html += '<tr><td class="id">' + ui.esc(p.id) + "</td><td>" + ui.esc(p.name) + "</td><td>" + ui.esc(p.beschreibung) + "</td><td>" + ui.esc(p.informationen) + "</td><td>" +
        p.anwendungen.map(function (a) { return '<span class="tag">' + ui.esc(a) + "</span> " + ui.esc(ix[a].name); })
          .concat((p.ressourcen || []).map(function (r) { return ui.esc(r); })).join("<br>") +
        "</td><td>" + inMethoden(p.id) + "</td></tr>";
    });
    html += "</tbody></table></div></section>";
    html += '<section class="card"><h3>Anwendungen</h3><div class="table-wrap"><table class="table"><thead><tr><th scope="col">Kennung</th><th scope="col">Anwendung</th><th scope="col">Beschreibung</th><th scope="col">Genutzt von</th></tr></thead><tbody>';
    g.anwendungen.forEach(function (a) {
      html += '<tr><td class="id">' + ui.esc(a.id) + "</td><td>" + ui.esc(a.name) + "</td><td>" + ui.esc(a.beschreibung) + "</td><td>" +
        nutzer[a.id].map(function (id) { return '<span class="tag">' + ui.esc(id) + "</span>"; }).join(" ") + "</td></tr>";
    });
    html += "</tbody></table></div>" +
      '<p class="muted small">IT-Systeme, Räume und Kommunikationsverbindungen erarbeitest du in der Strukturanalyse der jeweiligen Vorgehensweise.</p></section>';
    html += '<section class="card"><h3>Betrachteter Umfang je Vorgehensweise</h3><div class="table-wrap"><table class="table"><thead><tr><th scope="col">Vorgehensweise</th><th scope="col">Prozesse</th><th scope="col">Umfang</th></tr></thead><tbody>';
    methoden.forEach(function (m) {
      var u = fb.umfaenge[m.id];
      html += '<tr><th scope="row"><a href="#/' + m.id + '">' + ui.esc(m.titel) + '</a><br><span class="muted small">' + ui.esc(m.standard) + "</span></th><td>" +
        u.prozesse.map(function (id) { return '<span class="tag">' + ui.esc(id) + "</span>"; }).join(" ") + "</td><td>" + ui.esc(u.text) + "</td></tr>";
    });
    html += "</tbody></table></div></section>";
    main.innerHTML = html;
  }

  /* Änderungen aus CHANGELOG.md (data/changelog.js, erzeugt mit tools/changelog.js) */
  function inline(text) {
    return ui.esc(text)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");
  }
  function renderAenderungen(main) {
    var log = GS.changelog || [];
    var html = '<header class="page-head"><h2>Änderungen</h2><p class="lead">Was sich in den Versionen des Grundschutz-Lernpfads geändert hat, neueste zuerst. Du nutzt Version ' + ui.esc(GS.version || "") + ".</p></header>";
    if (!log.length) { main.innerHTML = html + '<section class="card"><p>Keine Änderungen hinterlegt.</p></section>'; return; }
    html += '<section class="card aenderungen">';
    log.forEach(function (v, i) {
      var id = "v-" + v.version.replace(/[^0-9a-z]/gi, "-");
      html += '<details class="version-eintrag"' + (i < 3 ? " open" : "") + ' id="' + id + '"><summary><span class="v-nr">Version ' + ui.esc(v.version) + "</span>" +
        (v.datum ? '<span class="v-datum">' + ui.esc(v.datum) + "</span>" : "") + (v.version === GS.version ? '<span class="status s-aktuell">Aktuell</span>' : "") + "</summary>";
      v.abschnitte.forEach(function (a) {
        if (a.titel) html += "<h3>" + ui.esc(a.titel) + "</h3>";
        html += "<ul>" + a.punkte.map(function (p) {
          return "<li>" + inline(p.text) + (p.unter ? "<ul>" + p.unter.map(function (u) { return "<li>" + inline(u) + "</li>"; }).join("") + "</ul>" : "") + "</li>";
        }).join("") + "</ul>";
      });
      html += "</details>";
    });
    main.innerHTML = html + "</section>";
  }

  /* Übersicht der Dokumentenmappen aller Vorgehensweisen */
  function renderMappen(main) {
    var html = '<header class="page-head"><h2>Dokumentenmappe</h2><p class="lead">Jede Vorgehensweise sammelt deine Ergebnisse in einer eigenen Mappe. Wähle die Mappe, die du ansehen oder drucken möchtest.</p></header>' +
      '<section class="card"><h3>Mappen der Vorgehensweisen</h3><ul class="methoden">';
    GS.methoden.forEach(function (m) {
      if (m.status === "geplant") return;
      var f = methodenFortschritt(m);
      html += '<li class="verfuegbar"><a href="#/' + m.id + '/mappe"><span class="m-kopf"><strong>' + ui.esc(m.titel) + '</strong><span class="badge neutral">' + ui.esc(m.standard) + "</span></span>" +
        "<small>Dokumentenmappe der " + ui.esc(m.titel) + "</small>" + pill(f, " Teilziele") + "</a></li>";
    });
    if (GS.pfad) html += '<li class="verfuegbar"><a href="#/pfad/mappe"><span class="m-kopf"><strong>Gesamtpfad</strong><span class="badge neutral">Basis → Kern → Standard</span></span><small>Gemeinsame Mappe über alle drei Stufen</small></a></li>';
    main.innerHTML = html + "</ul></section>";
  }

  /* Brotkrümelpfad über dem Seitenkopf */
  function breadcrumb(main, teile) {
    if (!teile.length) return;
    var html = '<nav class="breadcrumb" aria-label="Brotkrümelpfad"><ol><li><a href="#/">Lernpfad</a></li>';
    teile.forEach(function (t, i) {
      html += i === teile.length - 1 ? '<li aria-current="page">' + ui.esc(t.titel) + "</li>" : '<li><a href="' + t.href + '">' + ui.esc(t.titel) + "</a></li>";
    });
    main.insertAdjacentHTML("afterbegin", html + "</ol></nav>");
  }

  function vergleichLink() {
    return '<p class="vergleich-link"><a href="#/vergleich">Vergleich 200-2 ↔ 300-1 und ISMS ↔ BCM am selben Fallbeispiel →</a></p>';
  }

  function renderVergleich(main) {
    var V = GS.vergleich;
    var html = '<header class="page-head"><p class="kicker">BSI-Standard 200-2 · BSI-Standard 300-1 · BSI-Standard 200-4</p><h2>Vergleich der Vorgehensweisen</h2>' +
      '<p class="lead">' + ui.esc(V.einleitung) + "</p></header>";
    html += ui.animation("absicherungen");
    html += '<div class="table-wrap"><table class="table vergleich"><thead><tr><th scope="col">Aspekt</th><th scope="col">BSI-Standard 200-2</th>' +
      '<th scope="col">BSI-Standard 300-1 (Grundschutz++)</th><th scope="col">Am Fallbeispiel</th></tr></thead><tbody>';
    V.zeilen.forEach(function (z) {
      html += '<tr id="v-' + z.id + '"><th scope="row">' + ui.esc(z.aspekt) + "</th><td>" + ui.esc(z.a200) + '<br><span class="quelle">' + ui.esc(z.q200) + "</span></td>" +
        "<td>" + ui.esc(z.a300) + '<br><span class="quelle">' + ui.esc(z.q300) + "</span></td><td class=\"small\">" + ui.esc(z.fall) + "</td></tr>";
    });
    html += "</tbody></table></div>";
    if (V.bcm) {
      html += '<section class="card"><h3>ISMS und Business Continuity Management</h3><p>' + ui.esc(V.bcm.einleitung) + "</p></section>" +
        '<div class="table-wrap"><table class="table vergleich"><thead><tr><th scope="col">Aspekt</th><th scope="col">ISMS (200-2, 200-3, Kompendium)</th>' +
        '<th scope="col">BCM (BSI-Standard 200-4)</th><th scope="col">Am Fallbeispiel</th></tr></thead><tbody>';
      V.bcm.zeilen.forEach(function (z) {
        html += '<tr id="vb-' + z.id + '"><th scope="row">' + ui.esc(z.aspekt) + "</th><td>" + ui.esc(z.isms) + '<br><span class="quelle">' + ui.esc(z.qIsms) + "</span></td>" +
          "<td>" + ui.esc(z.bcm) + '<br><span class="quelle">' + ui.esc(z.qBcm) + "</span></td><td class=\"small\">" + ui.esc(z.fall) + "</td></tr>";
      });
      html += "</tbody></table></div>";
    }
    html += ui.druckKnopf() + '<div id="vergleich-uebung"></div>';
    main.innerHTML = html;
    ui.einordnen(main.querySelector("#vergleich-uebung"), {
      key: "uebung", modul: "vergleich", teilziel: "uebung",
      intro: "<h3>Übung: Welche Vorgehensweise?</h3><p>Gilt die Aussage für BSI-Standard 200-2, für 300-1 oder für beide?</p>",
      optionen: [{ k: "s200", label: "200-2" }, { k: "s300", label: "300-1" }, { k: "beide", label: "beide" }],
      items: V.uebung.map(function (x) { return { id: x.id, kennung: x.id, titel: x.titel, loesung: x.loesung, begruendung: x.begruendung }; })
    });
  }

  function setzeTitel(m, seite) {
    var sub = document.getElementById("brand-sub");
    /* Die Angabe des Standards entfällt auf schmalen Bildschirmen (CSS), damit die Kopfzeile einzeilig bleibt */
    if (sub) sub.innerHTML = m ? ui.esc(m.titel) + '<span class="brand-std"> · ' + ui.esc(m.standard) + "</span>" : "Interaktiver Lernpfad nach BSI-Standards 200-1 bis 200-4 und 300-1";
    document.title = [seite, m && m.titel, "Grundschutz-Lernpfad"].filter(Boolean).join(" – ");
  }

  function route() {
    var teile = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    var main = document.getElementById("main");

    if (teile[0] === "station") {
      location.replace("#/standard/" + teile.join("/"));
      return;
    }

    var m = teile[0] && methodeVon(teile[0]);
    lage = { methode: m ? m.id : null, station: null, vergleich: teile[0] === "vergleich", glossar: teile[0] === "glossar", pfad: teile[0] === "pfad" && !!GS.pfad,
      fallbeispiel: teile[0] === "fallbeispiel", mappen: teile[0] === "mappen", aenderungen: teile[0] === "aenderungen" };
    lage.pfadMappe = lage.pfad && teile[1] === "mappe";
    lage.bereich = lage.aenderungen ? "aenderungen" : lage.fallbeispiel ? "fallbeispiel" : lage.vergleich ? "vergleich" : lage.glossar ? "glossar" :
      (lage.mappen || lage.pfadMappe || (m && teile[1] === "mappe")) ? "mappe" : "lernpfad";
    if (m) GS.store.setMethode(m.id);
    var mk = m ? { href: methodeHref(m), titel: m.titel } : null, krumen = [];
    var UNTERSEITEN = { abschlusstest: "Abschlusstest", mappe: "Dokumentenmappe", audit: "Fehler finden", wiederholen: "Wiederholen" };

    if (lage.pfad) {
      GS.store.setMethode("pfad");
      if (lage.pfadMappe) { ui.pfadMappe(main); setzeTitel(null, "Gemeinsame Mappe"); krumen = [{ href: "#/pfad", titel: "Gesamtpfad" }, { titel: "Gemeinsame Mappe" }]; }
      else { ui.pfadSeite(main); setzeTitel(null, "Gesamtpfad Basis → Kern → Standard"); krumen = [{ titel: "Gesamtpfad Basis → Kern → Standard" }]; }
    } else if (lage.fallbeispiel) {
      renderFallbeispiel(main);
      setzeTitel(null, "Fallbeispiel");
      krumen = [{ titel: "Fallbeispiel (Brandtwerk)" }];
    } else if (lage.aenderungen) {
      renderAenderungen(main);
      setzeTitel(null, "Änderungen");
      krumen = [{ titel: "Änderungen" }];
    } else if (lage.mappen) {
      renderMappen(main);
      setzeTitel(null, "Dokumentenmappe");
      krumen = [{ titel: "Dokumentenmappe" }];
    } else if (lage.glossar) {
      ui.glossarSeite(main, teile[1]);
      setzeTitel(null, "Glossar");
      krumen = [{ titel: "Glossar" }];
    } else if (lage.vergleich) {
      GS.store.setMethode("vergleich");
      renderVergleich(main);
      setzeTitel(null, "Vergleich der Vorgehensweisen");
      krumen = [{ titel: "Methoden & Standards" }];
    } else if (m && teile[1] === "station" && ui.byId(m.stationen, teile[2])) {
      var st = ui.byId(m.stationen, teile[2]);
      lage.station = st.id;
      renderStation(main, m, st, teile[3]);
      setzeTitel(m, st.titel);
      krumen = [mk, { titel: "Station " + st.nr + ": " + st.titel }];
    } else if (m && teile[1] === "abschlusstest") {
      ui.abschlusstest(main, m);
      setzeTitel(m, "Abschlusstest");
    } else if (m && teile[1] === "mappe") {
      ui.mappe(main, m);
      setzeTitel(m, "Dokumentenmappe");
    } else if (m && teile[1] === "audit" && ui.auditVorhanden && ui.auditVorhanden(m)) {
      ui.audit(main, m);
      setzeTitel(m, "Fehler finden");
    } else if (m && teile[1] === "wiederholen") {
      ui.wiederholen(main, m);
      setzeTitel(m, "Wiederholen");
    } else if (m) {
      renderMethode(main, m);
      setzeTitel(m, null);
      krumen = [{ titel: m.titel }];
    } else {
      renderUebersicht(main);
      setzeTitel(null, null);
    }
    if (m && UNTERSEITEN[teile[1]] && !krumen.length && !(teile[1] === "audit" && !(ui.auditVorhanden && ui.auditVorhanden(m)))) krumen = [mk, { titel: UNTERSEITEN[teile[1]] }];
    breadcrumb(main, krumen);
    refreshNav();
    /* Prozessleiste: auf schmalen Bildschirmen einzeilig und seitlich verschiebbar – aktive Station in die Mitte holen */
    var leiste = main.querySelector(".prozess"), aktivPs = leiste && leiste.querySelector(".ps.aktiv");
    if (aktivPs && leiste.scrollWidth > leiste.clientWidth) leiste.scrollLeft = aktivPs.offsetLeft - leiste.offsetLeft - (leiste.clientWidth - aktivPs.offsetWidth) / 2;
    if (ui.animationenStarten) ui.animationenStarten(main);
    if (ui.glossarVerlinken && !lage.glossar && teile[1] !== "mappe" && (!teile[3] || /^(grundlagen|ergebnis)$/.test(teile[3]))) ui.glossarVerlinken(main);
    main.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  document.addEventListener("DOMContentLoaded", function () {
    var ver = document.getElementById("app-version");
    if (ver && GS.version) {
      ver.textContent = "v" + GS.version;
      ver.setAttribute("aria-label", "v" + GS.version + " – Änderungsprotokoll öffnen");
    }
    var toggle = document.getElementById("menu-toggle");
    function menu(auf) {
      document.body.classList.toggle("nav-open", auf);
      toggle.setAttribute("aria-expanded", String(auf));
      if (auf) { var a = document.querySelector("#nav [aria-current], #nav a"); if (a) a.focus(); }
    }
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "nav");
    toggle.addEventListener("click", function () { menu(!document.body.classList.contains("nav-open")); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) { menu(false); toggle.focus(); }
    });
    document.getElementById("nav").addEventListener("click", function (e) {
      var b = e.target.closest(".nav-auf");
      if (b) { navUmschalten(b.getAttribute("data-methode")); return; }
      if (e.target.closest("a")) menu(false);
    });
    document.querySelector(".nav-schleier").addEventListener("click", function () { menu(false); });
    /* Scrollbare Tabellen per Tastatur erreichbar machen (WCAG 2.1.1) */
    var main = document.getElementById("main");
    function tabellenFokus() {
      main.querySelectorAll(".table-wrap:not([tabindex])").forEach(function (w) {
        w.setAttribute("tabindex", "0");
        w.setAttribute("role", "region");
        var cap = w.closest("section, .tabpanel, main").querySelector("h3, h2");
        var name = "Tabelle" + (cap ? ": " + cap.textContent : ""), n = 1, kandidat = name;
        while (main.querySelector('.table-wrap[aria-label="' + kandidat.replace(/"/g, '\\"') + '"]')) kandidat = name + " (" + (++n) + ")";
        w.setAttribute("aria-label", kandidat);
      });
    }
    if (window.MutationObserver) new MutationObserver(tabellenFokus).observe(main, { childList: true, subtree: true });
    route();
  });

  return { refreshNav: refreshNav, route: route };
})();
