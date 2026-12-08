/* Kern-Absicherung (BSI-Standard 200-2, Kap. 7) – Module der Stationen 1–5 */
window.GS = window.GS || {};
GS.module = GS.module || {};

(function () {
  var ui = GS.ui, K = GS.kern;

  function bTitel(id) { var b = ui.byId(GS.bausteine, id); return b ? b.titel : id; }
  function objName(id) {
    if (id === "IV") return "IV Informationsverbund (Kern)";
    var o = ui.byId(K.objekte, id);
    return o ? id + " " + o.name : id;
  }
  function statusBadge(s) { return '<span class="st st-' + s + '">' + s + "</span>"; }
  var SB = { n: "normal", h: "hoch", sh: "sehr hoch" };
  var TYP_TEXT = {
    Basis: "Basis-Anforderung – im Kern-Check zu prüfen.",
    Standard: "Standard-Anforderung – kommt im Kern-Check zu den Basis-Anforderungen hinzu.",
    Hoch: "Anforderung für erhöhten Schutzbedarf – Grundlage für zusätzliche Maßnahmen in der Risikoanalyse."
  };

  function station(M, tabs, teilziele) {
    GS.module[M] = { render: function (root, tab) { ui.station(root, M, tabs, tab); }, teilziele: teilziele };
  }
  function ausgangslage() {
    return '<section class="card hinweis"><h3>Ausgangslage im Fallbeispiel</h3><p>' + ui.esc(K.ausgangslage) + "</p></section>";
  }

  /* ---------- Station 1: Geltungsbereich ---------- */
  station("kernGeltung", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.kernGeltung, ausgangslage(), { tab: "vorschlaege", text: "Weiter zur Übung" });
    } },
    { id: "vorschlaege", titel: "Übung: Bereich abgrenzen", prog: "vorschlaege", render: function (el) {
      ui.einordnen(el, {
        key: "geltung.vorschlaege", modul: "kernGeltung", teilziel: "vorschlaege",
        hilfsmittel: ["Der Geltungsbereich umfasst alles, was die Kronjuwelen verarbeitet, speichert oder transportiert.", "Er ist so klein wie möglich, klar abgegrenzt und hat wenige, gut beschriebene Schnittstellen.", "Gemeinsam genutzte Infrastruktur wird mit erfasst; ein gemischtes Netz ohne Abschottung erschwert die Abgrenzung."],
        intro: "<h3>Übung: Welcher Bereich eignet sich für die Kern-Absicherung?</h3><p>Beurteile die Vorschläge. Maßstab: alles, was die Kronjuwelen verarbeitet, aber so klein und abgeschottet wie möglich.</p>",
        optionen: [{ k: "geeignet", label: "geeignet" }, { k: "ungeeignet", label: "ungeeignet" }],
        items: K.geltungVorschlaege.map(function (v) { return { id: v.id, kennung: v.id, titel: v.titel, text: v.text, loesung: v.loesung, begruendung: v.begruendung }; })
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      var v = ui.byId(K.geltungVorschlaege, "V3");
      el.innerHTML = '<section class="card"><h3>Eingeschränkter Informationsverbund: ' + ui.esc(v.titel) + "</h3><p>" + ui.esc(v.text) + "</p>" +
        "<p>Die Verlagerung ist selbst eine Sicherheitsmaßnahme: Die Kronjuwelen verlassen die Büroumgebung, und nur noch sechs Arbeitsplätze müssen auf das hohe Niveau gebracht werden.</p></section>" +
        '<div class="callout ok">Anforderungsniveau: Basis- und Standard-Anforderungen der relevanten Bausteine vollständig, dazu eine Risikoanalyse für den erhöhten Schutzbedarf.</div>';
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("kernGeltung"), prog: "quiz" }
  ], ["vorschlaege", "quiz"]);

  /* ---------- Station 2: Kronjuwelen ---------- */
  station("kernKronjuwelen", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      var bsp = '<section class="card"><h3>Typische Beispiele aus der Praxis</h3>' + ui.liste([
        "Details zu anstehenden geschäftlichen Entscheidungen, etwa Strategiepapiere für Firmenkäufe",
        "Details zu Produktentwicklungen, etwa Material zu Patentanträgen oder Designentwürfe",
        "Administrative Zugangsdaten für Server und kryptografische Masterschlüssel",
        "Baupläne oder Rezepturen für Produkte"
      ]) + '<p class="muted small">Sinngemäß nach BSI-Standard 200-2, Kap. 7.3.</p></section>';
      ui.grundlagen(el, GS.inhalte.kernKronjuwelen, bsp, { tab: "kandidaten", text: "Weiter zur Übung" });
    } },
    { id: "kandidaten", titel: "Übung: Kronjuwel oder nicht?", prog: "kandidaten", render: function (el) {
      ui.einordnen(el, {
        key: "kj.kandidaten", modul: "kernKronjuwelen", teilziel: "kandidaten",
        hilfsmittel: ["Kronjuwelen sind Geschäftsprozesse oder Informationen, deren Verlust von Vertraulichkeit, Integrität oder Verfügbarkeit existenzbedrohend wäre (sehr hoher Schutzbedarf).", "Nur wenige Assets ragen deutlich heraus; „wichtig“ reicht nicht.", "Anwendungen und IT-Systeme können keine Kronjuwelen sein – sie verarbeiten sie und erben ihren Schutzbedarf."],
        intro: "<h3>Übung: Kandidaten bewerten</h3><p>Der ISB hat Vorschläge gesammelt. Welche sind Kronjuwelen, welche nur wichtig – und welche können gar keine Kronjuwelen sein?</p>",
        optionen: [{ k: "kronjuwel", label: "Kronjuwel" }, { k: "wichtig", label: "wichtig, aber kein Kronjuwel" }, { k: "objekt", label: "kann kein Kronjuwel sein" }],
        items: K.kandidaten.map(function (x) { return { id: x.id, kennung: x.id, titel: x.titel, loesung: x.loesung, begruendung: x.begruendung }; })
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      var kj = K.kandidaten.filter(function (x) { return x.loesung === "kronjuwel"; });
      el.innerHTML = '<section class="card"><h3>Festgelegte Kronjuwelen</h3><p>Die Geschäftsführung beschließt auf Vorschlag des ISB:</p><ul>' +
        kj.map(function (x) { return "<li><b>" + x.id + "</b> " + ui.esc(x.titel) + "</li>"; }).join("") + "</ul>" +
        "<p>Zuständig für KJ1 und KJ2 ist die Konstruktionsleitung; rechenschaftspflichtig bleibt die Geschäftsführung. KJ3 wird organisatorisch geschützt: Wissen dokumentieren, Vertretung einarbeiten.</p></section>" +
        '<div class="callout ok">KJ1 und KJ2 entstehen durch Kumulation: Einzelne Zeichnungen oder Angebote sind nicht existenzbedrohend, der Gesamtbestand schon.</div>';
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("kernKronjuwelen"), prog: "quiz" }
  ], ["kandidaten", "quiz"]);

  /* ---------- Station 3: Strukturanalyse und Schutzbedarf ---------- */
  station("kernStruktur", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.kernStruktur, null, { tab: "objekte", text: "Weiter zur Übung" });
    } },
    { id: "objekte", titel: "Übung 1: Objekte", prog: "objekte", render: function (el) {
      ui.einordnen(el, {
        key: "struktur.objekte", modul: "kernStruktur", teilziel: "objekte",
        hilfsmittel: ["gehört dazu: verarbeitet, speichert oder transportiert die Kronjuwelen oder beherbergt solche Komponenten.", "Schnittstelle: Übergang zur Umgebung außerhalb des Kern-Verbunds.", "gehört nicht dazu: kein Bezug zu den Kronjuwelen."],
        intro: "<h3>Übung 1: Was gehört zum Kern-Verbund?</h3><p>Brandtwerk hat die abgeschottete Konstruktionsumgebung (V3) gewählt. Ordne die Objekte zu.</p>",
        optionen: [{ k: "dazu", label: "gehört dazu" }, { k: "schnittstelle", label: "Schnittstelle" }, { k: "nicht", label: "gehört nicht dazu" }],
        items: K.objekte.map(function (o) { return { id: o.id, kennung: o.id, titel: o.name, meta: o.typ, loesung: o.loesung, begruendung: o.begruendung }; })
      });
    } },
    { id: "schutzbedarf", titel: "Übung 2: Schutzbedarf", prog: "schutzbedarf", render: function (el) {
      var kat = GS.fallbeispiel.schutzbedarf.kategorien;
      var t = '<div class="table-wrap"><table class="table"><thead><tr><th>Kategorie</th><th>finanziell</th><th>Aufgabenerfüllung</th></tr></thead><tbody>';
      kat.forEach(function (k) { t += "<tr><td>" + SB[k.stufe] + "</td><td>" + ui.esc(k.finanziell) + "</td><td>" + ui.esc(k.aufgaben) + "</td></tr>"; });
      t += "</tbody></table></div>";
      ui.einordnen(el, {
        key: "struktur.schutzbedarf", modul: "kernStruktur", teilziel: "schutzbedarf",
        intro: "<h3>Übung 2: Schutzbedarf der Kronjuwelen</h3><p>Bewerte jeden Grundwert anhand der Schadensszenarien. Es gelten die Schutzbedarfskategorien des Fallbeispiels (Auszug):</p>" + t,
        optionen: [{ k: "n", label: "normal" }, { k: "h", label: "hoch" }, { k: "sh", label: "sehr hoch" }],
        items: K.schutzbedarf.map(function (x) { return { id: x.id, titel: x.titel, text: x.text, loesung: x.loesung, begruendung: x.begruendung }; })
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      var html = '<section class="card"><h3>Objekte und Schutzbedarf</h3><p>Nach dem Maximumprinzip erben PDM-System, Server, Arbeitsplätze, Sicherung und Räume den Schutzbedarf der Kronjuwelen: ' +
        "<b>Vertraulichkeit sehr hoch, Integrität sehr hoch, Verfügbarkeit sehr hoch</b> (bestimmt durch KJ1).</p></section>";
      html += '<div class="table-wrap"><table class="table"><thead><tr><th>Objekt</th><th>Art</th><th>Rolle im Kern-Verbund</th></tr></thead><tbody>';
      K.objekte.filter(function (o) { return o.loesung !== "nicht"; }).forEach(function (o) {
        html += '<tr><td><span class="id">' + o.id + "</span> " + ui.esc(o.name) + "</td><td>" + ui.esc(o.typ) + '</td><td class="small">' + ui.esc(o.begruendung) + "</td></tr>";
      });
      html += "</tbody></table></div>" +
        '<div class="callout ok">Hinweis zum Serverraum R1: Er beherbergt auch Systeme der übrigen Verwaltung. Für den Kern-Verbund zählt er wegen des PDM-Servers – seine Maßnahmen schützen damit auch die anderen Systeme.</div>';
      el.innerHTML = html;
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("kernStruktur"), prog: "quiz" }
  ], ["objekte", "schutzbedarf", "quiz"]);

  /* ---------- Station 4: Modellierung und Check ---------- */
  station("kernCheck", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      var t = '<section class="card"><h3>Modellierung des Kern-Verbunds</h3><div class="table-wrap"><table class="table"><thead><tr><th>Zielobjekt</th><th>Bausteine</th><th>Hinweis</th></tr></thead><tbody>';
      K.modellierung.forEach(function (m) {
        t += "<tr><td>" + ui.esc(objName(m.id)) + "</td><td>" + m.bausteine.map(function (b) { return '<span class="tag" title="' + ui.esc(bTitel(b)) + '">' + b + "</span>"; }).join(" ") +
          '</td><td class="small">' + ui.esc(m.hinweis) + "</td></tr>";
      });
      t += "</tbody></table></div></section>";
      ui.grundlagen(el, GS.inhalte.kernCheck, t, { tab: "typen", text: "Weiter zur Übung" });
    } },
    { id: "typen", titel: "Übung 1: Was wird geprüft?", prog: "typen", render: function (el) {
      ui.einordnen(el, {
        key: "check.typen", modul: "kernCheck", teilziel: "typen",
        hilfsmittel: ["Im Kern-Check werden die Basis- und Standard-Anforderungen der modellierten Bausteine geprüft.", "Anforderungen bei erhöhtem Schutzbedarf (H) sind Grundlage für die anschließende Risikoanalyse, da die Kronjuwelen sehr hohen Schutzbedarf haben."],
        intro: "<h3>Übung 1: Im Check prüfen oder in der Risikoanalyse verwenden?</h3><p>Der Typ der Anforderung ist ausgeblendet. Entscheide, ob sie im Kern-Check geprüft wird oder als Grundlage für die Risikoanalyse dient.</p>",
        optionen: [{ k: "check", label: "im Check prüfen" }, { k: "risiko", label: "Grundlage der Risikoanalyse" }],
        items: K.typFilter.map(function (x) {
          return { id: x.id, kennung: x.id, titel: x.titel, meta: "Baustein " + x.baustein + " " + bTitel(x.baustein),
            loesung: x.typ === "Hoch" ? "risiko" : "check", begruendung: TYP_TEXT[x.typ] };
        })
      });
    } },
    { id: "sollist", titel: "Übung 2: Soll-Ist-Vergleich", prog: "sollist", render: function (el) {
      ui.einordnen(el, {
        key: "check.sollist", modul: "kernCheck", teilziel: "sollist",
        hilfsmittel: ["ja: Alle Teile der Anforderung sind vollständig, wirksam und angemessen umgesetzt.", "teilweise: Ein Teil ist umgesetzt, ein anderer nicht.", "nein: Die Anforderung ist nicht oder nur in unwesentlichen Teilen umgesetzt.", "entbehrlich: nur mit Begründung, wenn die Anforderung im konkreten Fall nicht relevant ist oder anders gleichwertig erfüllt wird – nicht, weil sie aufwendig ist. Bei Basis-Anforderungen ist eine Risikoübernahme ausgeschlossen (BSI-Standard 200-2, Kap. 8.4)."],
        intro: "<h3>Übung 2: Soll-Ist-Vergleich</h3><p>Bewerte die Basis- und Standard-Anforderungen im Kern-Verbund. Achte darauf, wann „entbehrlich“ zulässig ist.</p>",
        optionen: [{ k: "ja", label: "ja" }, { k: "teilweise", label: "teilweise" }, { k: "nein", label: "nein" }, { k: "entbehrlich", label: "entbehrlich" }],
        items: K.check.map(function (x) {
          return { id: x.id, kennung: x.id, titel: x.titel, meta: x.typ + "-Anforderung · Zielobjekt " + objName(x.ziel) + " · Geprüft: " + x.aspekt,
            text: x.interview, loesung: x.status, begruendung: x.begruendung };
        })
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      var html = '<section class="card"><h3>Defizite im Kern-Verbund</h3><p>Die Defizite fließen zusammen mit dem sehr hohen Schutzbedarf in die Risikoanalyse.</p></section>' +
        '<div class="table-wrap"><table class="table"><thead><tr><th>Kennung</th><th>Anforderung</th><th>Typ</th><th>Zielobjekt</th><th>Status</th></tr></thead><tbody>';
      K.check.forEach(function (x) {
        html += '<tr><td class="id">' + x.id + "</td><td>" + ui.esc(x.titel) + "</td><td>" + x.typ + '</td><td class="small">' + ui.esc(objName(x.ziel)) + "</td><td>" + statusBadge(x.status) + "</td></tr>";
      });
      html += "</tbody></table></div>";
      el.innerHTML = html;
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("kernCheck"), prog: "quiz" }
  ], ["typen", "sollist", "quiz"]);

  /* ---------- Station 5: Risikoanalyse und Umsetzung ---------- */
  station("kernRisiko", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.kernRisiko, null, { tab: "massnahmen", text: "Weiter zur Übung" });
    } },
    { id: "massnahmen", titel: "Übung: Maßnahmen einordnen", prog: "massnahmen", render: function (el) {
      ui.einordnen(el, {
        key: "risiko.massnahmen", modul: "kernRisiko", teilziel: "massnahmen",
        hilfsmittel: ["Durch Basis/Standard abgedeckt: Die Maßnahme erfüllt eine Basis- oder Standard-Anforderung, die im Check geprüft wird.", "Zusätzlich aus der Risikoanalyse: Die Maßnahme geht wegen des sehr hohen Schutzbedarfs über Basis und Standard hinaus (etwa aus H-Anforderungen oder eigenen Überlegungen)."],
        intro: "<h3>Übung: Woher kommt die Maßnahme?</h3><p>Ist die Maßnahme schon durch die im Check geprüften Basis- und Standard-Anforderungen abgedeckt, oder ergänzt sie die Risikoanalyse wegen des sehr hohen Schutzbedarfs?</p>",
        optionen: [{ k: "abgedeckt", label: "durch Basis/Standard abgedeckt" }, { k: "zusaetzlich", label: "zusätzlich aus der Risikoanalyse" }],
        items: K.massnahmen.map(function (m) { return { id: m.id, kennung: m.id, titel: m.titel, meta: m.meta, loesung: m.loesung, begruendung: m.begruendung }; })
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      var gef = function (id) { var g = ui.byId(GS.gefaehrdungen, id); return g ? g.titel : id; };
      var html = '<section class="card"><h3>Risikoanalyse für die Kronjuwelen (Auszug)</h3><p>Die Bewertung folgt der Methodik nach BSI-Standard 200-3 wie in Station 8 der Standard-Absicherung.</p></section>' +
        '<div class="table-wrap"><table class="table"><thead><tr><th>Gefährdung</th><th>Betroffen</th><th>Szenario</th><th>Maßnahmen</th></tr></thead><tbody>';
      K.risiken.forEach(function (r) {
        html += '<tr><td><span class="id">' + r.g + "</span> " + ui.esc(gef(r.g)) + '</td><td class="small">' + ui.esc(r.ziel) + '</td><td class="small">' + ui.esc(r.text) + '</td><td class="small">' + ui.esc(r.massnahmen) + "</td></tr>";
      });
      html += "</tbody></table></div>" +
        '<section class="card"><h3>Umsetzung und weitere Schritte</h3>' + ui.liste([
          "Defizite aus dem Check und die zusätzlichen Maßnahmen M2–M5 und M7 werden konsolidiert und nach Kap. 9 umgesetzt.",
          "Die Wirksamkeit wird jährlich und bei Änderungen der Gefährdungslage überprüft.",
          "Nächster Schritt: das Sicherheitskonzept mit der Standard-Absicherung auf die gesamte Verwaltung ausweiten."
        ]) + '<div class="actions"><a class="btn secondary" href="#/standard">Zur Standard-Absicherung</a></div></section>';
      el.innerHTML = html;
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("kernRisiko"), prog: "quiz" }
  ], ["massnahmen", "quiz"]);
})();
