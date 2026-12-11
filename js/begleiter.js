/*
 * Lernbegleiter „Schildi“: Audit-Stempel nach Lernfortschritt, versteckte Praxis-Fundstücke und Sprechblase.
 * Fortschritt = erledigte Teilziele über alle Vorgehensweisen (GS.gesamtBilanz aus app.js).
 * Zustand im Lernstand der App (GS.store, Bereich „begleiter/“); „Fortschritt zurücksetzen“ leert ihn mit.
 * Gestaltung nach dem Design System „Resiliente Klarheit“ (css/app.css, Abschnitt Lernbegleiter).
 */
window.GS = window.GS || {};

GS.begleiter = (function () {
  var TITEL = "Schildi · Lernbegleiter";

  /* Fundstücke: Route, Textstelle (das Symbol folgt direkt auf diese Wörter) und Anekdote */
  var FUNDE = [
    { k: "usb-stick", route: "#/standard/station/umsetzung/grundlagen", nach: "Schulungen und Sensibilisierung",
      titel: "Fundstück 1: Der USB-Stick vom Parkplatz",
      text: "Klassiker! 2016 hätte ihn noch jeder direkt eingesteckt. Heute melden wir ihn brav dem ISB." },
    { k: "kaffeekueche", route: "#/standard/station/struktur/grundlagen", nach: "Wo stehen die Systeme",
      titel: "Fundstück 2: Serverraum neben der Kaffeeküche",
      text: "Kurze Wege zum Kaffee, aber Wasserschaden-Risiko direkt neben dem Rack. Baustein INF.2 lässt grüßen!" },
    { k: "post-it", route: "#/basis/station/check/grundlagen", nach: "Interviews und Stichproben",
      titel: "Fundstück 3: Passwort unterm Keyboard",
      text: "„Winter2026!“ auf gelbem Papier – physische Sicherheit endet nicht an der Eingangstür." },
    { k: "kabelbinder", route: "#/kern/station/struktur/grundlagen", nach: "Kommunikationsverbindungen innerhalb des Verbunds",
      titel: "Fundstück 4: Der legendäre Kabelbinder",
      text: "Strukturierte Verkabelung nach Lehrbuch. Der Auditor nickt anerkennend." },
    { k: "notfallplan", route: "#/bcm/station/plaene/grundlagen", nach: "ausgedruckt im Stabsraum",
      titel: "Fundstück 5: Laminiertes Notfallhandbuch",
      text: "Offline verfügbar, falls das Wiki selbst im Notfall nicht mehr erreichbar ist. Vorbildlich!" }
  ];

  var NOTIZEN = [
    "Prüfnotiz #01: Zu wenig Kaffeepausen im Lernpfad eingeplant. Empfehlung: Kurz durchatmen.",
    "Prüfnotiz #02: Restrisiko „Akuter Paragrafen-Overload“ erfolgreich durch Neugier mitigiert.",
    "Prüfnotiz #03: Feststellung ohne Mängel – der Klickfinger ist auditreif.",
    "Prüfnotiz #04: Ausdruck dieser Seite festgestellt. Hinweis: Auch Papier hat Schutzbedarf – Clean-Desk-Regel beachten."
  ];

  /* Einfache Liniensymbole (24er-Raster, Strichfarbe = Textfarbe) */
  var SYMBOL = {
    "usb-stick": '<rect x="7" y="9" width="10" height="13" rx="2"/><path d="M9 9V3h6v6M11 5.5h0M13 5.5h0"/>',
    "kaffeekueche": '<path d="M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 11h2a2.5 2.5 0 0 1 0 5h-2M8 3c0 2 2 2 2 4M12 3c0 2 2 2 2 4"/>',
    "post-it": '<path d="M5 4h14v10l-6 6H5zM13 20v-6h6M8 9h8M8 12h5"/>',
    "kabelbinder": '<path d="M4 7c4 0 4 10 8 10s4-10 8-10M10 4v4M14 16v4"/><rect x="2.5" y="5.5" width="3" height="3" rx=".5"/>',
    "notfallplan": '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M12 9v6M9 12h6"/>'
  };
  function svg(inhalt, cls) {
    return '<svg class="' + cls + '" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + inhalt + "</svg>";
  }
  var SCHILD = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path class="schild-flaeche" d="M12 2.5 4 5.5v6c0 5 3.4 8.8 8 10 4.6-1.2 8-5 8-10v-6z"/><path class="schild-haken" d="m8.5 12 2.5 2.5 4.5-5" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var el = {}, zustand, klicks = 0, klickTimer = null, beobachter = null, plan = null;

  function laden() {
    var s = GS.store;
    zustand = {
      funde: (s.getGlobal && s.getGlobal("begleiter", "funde", [])) || [],
      offen: !!(s.getGlobal && s.getGlobal("begleiter", "offen", false))
    };
  }
  function speichern() {
    if (!GS.store.setGlobal) return;
    GS.store.setGlobal("begleiter", "funde", zustand.funde);
    GS.store.setGlobal("begleiter", "offen", zustand.offen);
  }

  /* Reifegrad aus den erledigten Teilzielen */
  function reifegrad() {
    var b = GS.gesamtBilanz ? GS.gesamtBilanz() : { prozent: 0 };
    var alle = zustand.funde.length >= FUNDE.length;
    if (b.prozent >= 100 && alle) return { k: "spuernase", label: "Zertifiziert ★ Spürnase", text: "Volle Punktzahl UND alle Fundstücke entdeckt! Du bist offiziell auditreif.", prozent: b.prozent };
    if (b.prozent >= 100) return { k: "zertifiziert", label: "Zertifiziert (inoffiziell)", text: "Pfad abgeschlossen! Schau dich ruhig noch nach den letzten versteckten Fundstücken um.", prozent: b.prozent };
    if (b.prozent >= 60) return { k: "fast", label: "Fast auditreif", text: "Stark! Das Restrisiko sinkt spürbar. Bleib dran!", prozent: b.prozent };
    if (b.prozent >= 25) return { k: "basis", label: "Basis-Absicherung", text: "Die Grundlagen stehen. Schritt für Schritt zum stabilen ISMS!", prozent: b.prozent };
    return { k: "ungeprueft", label: "Ungeprüft · Grüne Wiese", text: "Willkommen! Keine Panik vor 800 Seiten – wir gehen das Baustein für Baustein an.", prozent: b.prozent };
  }

  function bauen() {
    var w = document.createElement("aside");
    w.className = "begleiter";
    w.setAttribute("aria-label", "Lernbegleiter");
    w.innerHTML =
      '<div class="begleiter-blase" id="begleiter-blase" hidden><p class="begleiter-titel"></p><p class="begleiter-text"></p></div>' +
      '<div class="begleiter-dock">' +
      '<button type="button" class="begleiter-schild" aria-expanded="false" aria-controls="begleiter-blase">' + SCHILD + '<span class="sr-only">Sprechblase von Schildi ein- oder ausblenden</span></button>' +
      '<button type="button" class="begleiter-stempel" title="Audit-Status nach deinem Lernfortschritt"></button>' +
      '<span class="begleiter-zaehler" title="Versteckte Praxis-Fundstücke in den Grundlagen"></span></div>' +
      '<p class="sr-only" aria-live="polite" id="begleiter-ansage"></p>';
    document.body.appendChild(w);
    document.body.classList.add("mit-begleiter");
    el.w = w;
    el.blase = w.querySelector(".begleiter-blase");
    el.titel = w.querySelector(".begleiter-titel");
    el.text = w.querySelector(".begleiter-text");
    el.schild = w.querySelector(".begleiter-schild");
    el.stempel = w.querySelector(".begleiter-stempel");
    el.zaehler = w.querySelector(".begleiter-zaehler");
    el.ansage = w.querySelector("#begleiter-ansage");

    el.schild.addEventListener("click", function () {
      zustand.offen = !zustand.offen;
      speichern();
      if (zustand.offen && !el.text.textContent) sagen(TITEL, reifegrad().text, false);
      anzeigen();
    });
    el.stempel.addEventListener("click", function () {
      klicks++;
      clearTimeout(klickTimer);
      klickTimer = setTimeout(function () { klicks = 0; }, 1200);
      if (klicks >= 5) {
        klicks = 0;
        sagen("Geheime Prüfnotiz freigeschaltet!", NOTIZEN[Math.floor(Math.random() * NOTIZEN.length)], true);
      }
    });
    document.addEventListener("click", function (e) {
      var f = e.target.closest && e.target.closest(".fundstueck");
      if (!f) return;
      var fund = FUNDE.filter(function (x) { return x.k === f.getAttribute("data-fund"); })[0];
      if (!fund) return;
      var neu = zustand.funde.indexOf(fund.k) < 0;
      if (neu) { zustand.funde.push(fund.k); speichern(); }
      markieren();
      sagen(neu ? "Gefunden! " + fund.titel : "Bereits entdeckt: " + fund.titel, fund.text, true);
    });
  }

  function sagen(titel, text, oeffnen) {
    el.titel.textContent = titel;
    el.text.textContent = text;
    if (oeffnen) { zustand.offen = true; speichern(); }
    anzeigen();
    if (oeffnen) el.ansage.textContent = titel + ": " + text;
  }

  /* Maße des Docks für die Fußzeile: daneben, wenn dem Text mindestens 360 px bleiben, sonst darunter */
  function vermessen() {
    if (!el.w) return;
    var dock = el.w.querySelector(".begleiter-dock").getBoundingClientRect();
    var root = document.documentElement, footer = document.querySelector(".footer");
    root.style.setProperty("--begleiter-b", Math.ceil(dock.width) + "px");
    root.style.setProperty("--begleiter-h", Math.ceil(dock.height) + "px");
    var breite = footer ? footer.getBoundingClientRect().width : window.innerWidth;
    document.body.classList.toggle("begleiter-seitlich", breite - dock.width - 48 >= 360);
  }

  function anzeigen() {
    var r = reifegrad();
    el.stempel.className = "begleiter-stempel st-" + r.k;
    el.stempel.textContent = r.label;
    el.stempel.setAttribute("aria-label", "Audit-Status: " + r.label + " (" + r.prozent + " % der Teilziele erledigt)");
    el.zaehler.textContent = "Fundstücke " + zustand.funde.length + "/" + FUNDE.length;
    el.blase.hidden = !zustand.offen;
    el.schild.setAttribute("aria-expanded", String(zustand.offen));
    if (zustand.offen && !el.text.textContent) { el.titel.textContent = TITEL; el.text.textContent = r.text; }
    vermessen();
  }

  /* Fundstück-Symbol hinter der Textstelle einsetzen, sobald die Seite gerendert ist */
  function einsetzen() {
    var main = document.getElementById("main");
    if (!main) return;
    var hash = location.hash || "#/";
    FUNDE.forEach(function (f) {
      if (hash !== f.route || main.querySelector('.fundstueck[data-fund="' + f.k + '"]')) return;
      var walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, null), n;
      while ((n = walker.nextNode())) {
        var i = n.data.indexOf(f.nach);
        if (i < 0 || n.parentNode.closest("button, a, .fundstueck")) continue;
        var rest = n.splitText(i + f.nach.length);
        var b = document.createElement("button");
        b.type = "button";
        b.className = "fundstueck";
        b.setAttribute("data-fund", f.k);
        b.innerHTML = svg(SYMBOL[f.k], "fund-symbol");
        n.parentNode.insertBefore(b, rest);
        break;
      }
    });
    markieren();
  }
  function markieren() {
    laden();
    document.querySelectorAll(".fundstueck").forEach(function (b) {
      var k = b.getAttribute("data-fund"), da = zustand.funde.indexOf(k) >= 0;
      b.classList.toggle("gefunden", da);
      b.setAttribute("aria-label", da ? "Fundstück entdeckt – Anekdote erneut lesen" : "Was liegt denn hier? Verstecktes Fundstück");
      b.title = da ? "Bereits entdeckt" : "Was liegt denn hier?";
    });
    if (el.w) anzeigen();
  }

  function start() {
    laden();
    bauen();
    anzeigen();
    var main = document.getElementById("main");
    if (main && window.MutationObserver) {
      beobachter = new MutationObserver(function () {
        if (plan) return;
        plan = setTimeout(function () { plan = null; einsetzen(); }, 0);
      });
      beobachter.observe(main, { childList: true, subtree: true });
    }
    window.addEventListener("resize", vermessen);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(vermessen);
    window.addEventListener("hashchange", function () {
      if (!zustand.offen) el.text.textContent = "";
      setTimeout(einsetzen, 0);
    });
    setTimeout(einsetzen, 0);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  /* Nach „Fortschritt zurücksetzen“ oder Import neu laden */
  return {
    neuLaden: function () { if (!el.w) return; laden(); markieren(); },
    funde: FUNDE
  };
})();
