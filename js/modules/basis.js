/* Basis-Absicherung (BSI-Standard 200-2, Kap. 6) – Module der Stationen 4–7 und 9 */
window.GS = window.GS || {};
GS.module = GS.module || {};

(function () {
  var ui = GS.ui, B = GS.basis;

  function bTitel(id) { var b = ui.byId(GS.bausteine, id); return b ? b.titel : id; }
  function zielName(id) { var o = ui.objektIndex()[id]; return o ? id + " " + o.obj.name : id; }
  var TYP_TEXT = {
    Basis: "Basis-Anforderung: elementare Absicherung, die vorrangig erfüllt werden muss.",
    Standard: "Standard-Anforderung: entspricht gemeinsam mit den Basis-Anforderungen dem Stand der Technik – erst in Kern- oder Standard-Absicherung.",
    Hoch: "Anforderung bei erhöhtem Schutzbedarf – nicht Teil der Basis-Absicherung."
  };
  var STATUS = [
    { k: "ja", label: "ja" }, { k: "teilweise", label: "teilweise" }, { k: "nein", label: "nein" }, { k: "entbehrlich", label: "entbehrlich" }
  ];
  function statusBadge(s) { return '<span class="st st-' + s + '">' + s + "</span>"; }

  function station(M, tabs, teilziele) {
    GS.module[M] = {
      render: function (root, tab) { ui.station(root, M, tabs, tab); },
      teilziele: teilziele
    };
  }

  /* ---------- Station 4: Geltungsbereich ---------- */
  (function () {
    var M = "basisGeltung";
    station(M, [
      { id: "grundlagen", titel: "Grundlagen", render: function (el) {
        ui.grundlagen(el, GS.inhalte[M],
          '<section class="card hinweis"><h3>Ausgangslage im Fallbeispiel</h3><p>' + ui.esc(B.ausgangslage) + "</p></section>",
          { tab: "vorschlaege", text: "Weiter zur Übung" });
      } },
      { id: "vorschlaege", titel: "Übung 1: Vorschläge prüfen", prog: "vorschlaege", render: function (el) {
        ui.einordnen(el, {
          key: "geltung.vorschlaege", modul: M, teilziel: "vorschlaege",
          intro: "<h3>Übung 1: Vorschläge für den Geltungsbereich</h3><p>Im Projektteam liegen fünf Vorschläge auf dem Tisch. Beurteile jeden: Ist der Bereich klar abgegrenzt, in sich abgeschlossen und über wenige, eindeutig beschriebene Schnittstellen mit der Umgebung verbunden?</p>",
          optionen: [{ k: "geeignet", label: "geeignet" }, { k: "ungeeignet", label: "ungeeignet" }],
          items: B.geltungVorschlaege.map(function (v) { return { id: v.id, kennung: v.id, titel: v.titel, text: v.text, loesung: v.loesung, begruendung: v.begruendung }; })
        });
      } },
      { id: "objekte", titel: "Übung 2: Bestandteile", prog: "objekte", render: function (el) {
        ui.einordnen(el, {
          key: "geltung.objekte", modul: M, teilziel: "objekte",
          hilfsmittel: ["gehört dazu: wird von den Geschäftsprozessen im Geltungsbereich genutzt oder beherbergt deren Komponenten.", "Schnittstelle: Verbindung oder Übergang zu Bereichen außerhalb des Geltungsbereichs; sie wird beschrieben und abgesichert.", "gehört nicht dazu: kein Bezug zu den Prozessen im Geltungsbereich."],
          intro: "<h3>Übung 2: Was gehört zum Informationsverbund?</h3><p>Brandtwerk wählt Vorschlag V1 (gesamte Verwaltung). Ordne die Einträge aus der Ersterfassung zu: Gehören sie dazu, sind sie eine Schnittstelle zur Umgebung, oder gehören sie nicht dazu?</p>",
          optionen: [{ k: "dazu", label: "gehört dazu" }, { k: "schnittstelle", label: "Schnittstelle" }, { k: "nicht", label: "gehört nicht dazu" }],
          items: B.geltungObjekte.map(function (o) { return { id: o.id, kennung: o.id, titel: o.titel, loesung: o.loesung, begruendung: o.begruendung }; })
        });
      } },
      { id: "ergebnis", titel: "Ergebnis", render: function (el) {
        var fb = GS.fallbeispiel;
        function liste(arr) { return arr.map(function (o) { return '<span class="tag">' + ui.esc(o.id + " " + o.name) + "</span>"; }).join(" "); }
        el.innerHTML = '<section class="card"><h3>Informationsverbund der Basis-Absicherung</h3><p>' + ui.esc(fb.unternehmen.geltungsbereich) + "</p></section>" +
          '<div class="table-wrap"><table class="table"><thead><tr><th>Bestandteil</th><th>Objekte aus der Ersterfassung</th></tr></thead><tbody>' +
          "<tr><td>Geschäftsprozesse</td><td>" + liste(fb.prozesse) + "</td></tr>" +
          "<tr><td>Anwendungen</td><td>" + liste(fb.anwendungen) + "</td></tr>" +
          "<tr><td>IT-Systeme</td><td>" + liste(fb.systeme) + "</td></tr>" +
          "<tr><td>Räume</td><td>" + liste(fb.raeume) + "</td></tr>" +
          "</tbody></table></div>" +
          "<h4>Schnittstellen</h4><ul>" +
          "<li>Internetanbindung (K1) über die Firewall</li>" +
          "<li>Übermittlung der Lohndaten an den externen Abrechnungsdienstleister (K2, VPN)</li>" +
          "<li>Netzverbindung zur ausgeklammerten Fertigungssteuerung über die Firewall</li></ul>" +
          '<div class="callout ok">Anders als bei der Standard-Absicherung folgt keine Strukturanalyse mit Gruppenbildung und keine Schutzbedarfsfeststellung. Die Ersterfassung reicht als Grundlage für die Modellierung.</div>';
      } },
      { id: "quiz", titel: "Quiz", render: ui.quizTab(M), prog: "quiz" }
    ], ["vorschlaege", "objekte", "quiz"]);
  })();

  /* ---------- Station 5: Auswahl und Priorisierung ---------- */
  (function () {
    var M = "basisAuswahl";
    station(M, [
      { id: "grundlagen", titel: "Grundlagen", render: function (el) {
        var r = '<section class="card"><h3>Umsetzungsreihenfolge R1–R3</h3><div class="stufen">';
        ["R1", "R2", "R3"].forEach(function (k) { r += '<div class="stufe"><span class="pill">' + k + "</span><span>" + ui.esc(B.reihenfolgeHinweis[k]) + "</span></div>"; });
        r += '</div><p class="muted small">Die Kennzeichnung ist eine Empfehlung für die zeitliche Reihenfolge und keine Gewichtung. Grundsätzlich müssen alle relevanten Bausteine umgesetzt werden.</p></section>';
        ui.grundlagen(el, GS.inhalte[M], r, { tab: "reihenfolge", text: "Weiter zur Übung" });
      } },
      { id: "reihenfolge", titel: "Übung: Reihenfolge", prog: "reihenfolge", render: function (el) {
        ui.einordnen(el, {
          key: "auswahl.reihenfolge", modul: M, teilziel: "reihenfolge",
          hilfsmittel: Object.keys(B.reihenfolgeHinweis).map(function (k) { return B.reihenfolgeHinweis[k]; }),
          intro: "<h3>Übung: Umsetzungsreihenfolge einschätzen</h3><p>Ordne jedem Baustein die Kennzeichnung zu, die das Kompendium empfiehlt. Faustregel: Was den Sicherheitsprozess erst arbeitsfähig macht, kommt zuerst.</p>",
          optionen: [{ k: "R1", label: "R1" }, { k: "R2", label: "R2" }, { k: "R3", label: "R3" }],
          items: B.reihenfolgeBausteine.map(function (id) {
            var b = ui.byId(GS.bausteine, id);
            return { id: id, kennung: id, titel: b.titel, meta: GS.schichten[GS.schichtVon(id)].name, loesung: b.r, begruendung: B.reihenfolgeHinweis[b.r] };
          })
        });
      } },
      { id: "ergebnis", titel: "Ergebnis", render: function (el) {
        var zuordnung = {};
        GS.fallbeispiel.modellierung.forEach(function (x) { x.loesung.forEach(function (b) { (zuordnung[b] = zuordnung[b] || []).push(x.id); }); });
        var liste = GS.bausteine.filter(function (b) { return zuordnung[b.id]; })
          .sort(function (a, b) { return a.r === b.r ? 0 : a.r < b.r ? -1 : 1; });
        var html = '<section class="card"><h3>Modellierungstabelle</h3><p>Die Bausteine entsprechen der Modellierung der Standard-Absicherung (dort Station 6) – das Modell hängt nicht von der Vorgehensweise ab. ' +
          "Die Spalte Ansprechpartner bleibt bei der Modellierung ein Platzhalter; der Vorschlag ergibt sich aus den Rollen und wird bei der Vorbereitung des Checks bestätigt.</p></section>";
        html += '<div class="table-wrap"><table class="table"><thead><tr><th>Baustein</th><th>Zielobjekte</th><th>Ansprechpartner (Vorschlag)</th><th>Reihenfolge</th></tr></thead><tbody>';
        liste.forEach(function (b) {
          html += '<tr><td><span class="id">' + b.id + "</span> " + ui.esc(b.titel) + "</td><td>" +
            zuordnung[b.id].map(function (z) { return '<span class="tag">' + ui.esc(zielName(z)) + "</span>"; }).join(" ") +
            '</td><td class="muted small">' + ui.esc(B.ansprechpartner[GS.schichtVon(b.id)] || "") + '</td><td><span class="pill">' + b.r + "</span></td></tr>";
        });
        html += "</tbody></table></div>";
        var n = { R1: 0, R2: 0, R3: 0 };
        liste.forEach(function (b) { n[b.r]++; });
        var teile = ["R1", "R2", "R3"].filter(function (k) { return n[k]; }).map(function (k) { return n[k] + " mit " + k; });
        html += '<div class="callout ok"><strong>' + liste.length + " Bausteine</strong>: " + teile.join(", ") +
          ". Mit den R1-Bausteinen – Sicherheitsmanagement, Organisation und Personal, Datensicherung, Patch- und Virenschutz, Vorfallbehandlung – beginnt der Check.</div>";
        el.innerHTML = html;
      } },
      { id: "quiz", titel: "Quiz", render: ui.quizTab(M), prog: "quiz" }
    ], ["reihenfolge", "quiz"]);
  })();

  /* ---------- Station 6: IT-Grundschutz-Check (Basis) ---------- */
  (function () {
    var M = "basisCheck";
    station(M, [
      { id: "grundlagen", titel: "Grundlagen", render: function (el) {
        var st = '<section class="card"><h3>Umsetzungsstatus</h3><div class="stufen">';
        GS.inhalte.check.status.forEach(function (s) { st += '<div class="stufe">' + statusBadge(s.k) + "<span>" + ui.esc(s.text) + "</span></div>"; });
        st += "</div></section>";
        ui.grundlagen(el, GS.inhalte[M], st, { tab: "filter", text: "Weiter zur Übung" });
      } },
      { id: "filter", titel: "Übung 1: Was wird geprüft?", prog: "filter", render: function (el) {
        ui.einordnen(el, {
          key: "check.filter", modul: M, teilziel: "filter",
          hilfsmittel: ["Basis-Anforderungen (B) sind elementar und vorrangig umzusetzen; nur sie werden in der Basis-Absicherung geprüft.", "Standard-Anforderungen (S) bilden zusammen mit den Basis-Anforderungen den Stand der Technik; sie folgen mit der Standard-Absicherung.", "Anforderungen bei erhöhtem Schutzbedarf (H) sind Vorschläge für hohen oder sehr hohen Schutzbedarf."],
          intro: "<h3>Übung 1: Gehört die Anforderung in den Basis-Check?</h3><p>Im Kompendium steht der Typ jeder Anforderung in Klammern hinter dem Titel: (B) Basis, (S) Standard, (H) erhöhter Schutzbedarf. " +
            "Hier ist er ausgeblendet – schätze ein, welche Anforderungen elementar genug für die Basis-Absicherung sind.</p>",
          optionen: [{ k: "Basis", label: "im Basis-Check prüfen" }, { k: "spaeter", label: "nicht im Basis-Check" }],
          items: B.basisFilter.map(function (x) {
            return { id: x.id, kennung: x.id, titel: x.titel, meta: "Baustein " + x.baustein + " " + bTitel(x.baustein),
              loesung: x.typ === "Basis" ? "Basis" : "spaeter", begruendung: TYP_TEXT[x.typ] };
          })
        });
      } },
      { id: "sollist", titel: "Übung 2: Soll-Ist-Vergleich", prog: "sollist", render: function (el) {
        ui.einordnen(el, {
          key: "check.sollist", modul: M, teilziel: "sollist",
          hilfsmittel: ["ja: Alle Teile der Anforderung sind vollständig, wirksam und angemessen umgesetzt.", "teilweise: Ein Teil ist umgesetzt, ein anderer nicht.", "nein: Die Anforderung ist nicht oder nur in unwesentlichen Teilen umgesetzt.", "entbehrlich: Die Anforderung ist nicht relevant oder anders gleichwertig erfüllt – mit Begründung. Bei Basis-Anforderungen ist eine Risikoübernahme ausgeschlossen (BSI-Standard 200-2, Kap. 8.4)."],
          intro: "<h3>Übung 2: Soll-Ist-Vergleich der Basis-Anforderungen</h3><p>Lies die Interviewaussagen und Stichproben und lege den Umsetzungsstatus fest. " +
            "Für „ja“ müssen alle Teile der Anforderung umgesetzt sein – auch die SOLLTE-Sätze. Fehlt ein Teil, ist der Status „teilweise“.</p>" +
            '<p class="muted small">Kennungen, Titel und Typ nach IT-Grundschutz-Kompendium Edition 2023; geprüft wird der Kern der Anforderung, sinngemäß gekürzt.</p>',
          optionen: STATUS,
          items: B.check.map(function (x) {
            return { id: x.id, kennung: x.id, titel: x.titel, meta: "Zielobjekt " + zielName(x.ziel) + " · Geprüft: " + x.aspekt,
              text: x.interview, loesung: x.status, begruendung: x.begruendung };
          })
        });
      } },
      { id: "ergebnis", titel: "Ergebnis", render: function (el) {
        var z = { ja: 0, teilweise: 0, nein: 0, entbehrlich: 0 };
        B.check.forEach(function (x) { z[x.status]++; });
        var relevant = B.check.length - z.entbehrlich;
        var html = '<section class="card"><h3>Dokumentation des Soll-Ist-Vergleichs</h3><p>Je Anforderung: Umsetzungsstatus, Verantwortliche mit Termin und Bemerkungen. ' +
          "So aufbereitet, lassen sich die Ergebnisse später in die Kern- oder Standard-Absicherung übernehmen.</p>" +
          '<div class="kpi"><span class="muted small">Umsetzungsgrad Basis-Anforderungen</span><b>' + Math.round(z.ja / relevant * 100) + " %</b></div></section>";
        html += '<div class="table-wrap"><table class="table"><thead><tr><th>Kennung</th><th>Anforderung</th><th>Zielobjekt</th><th>Status</th><th>Verantwortlich / bis</th><th>Bemerkung</th></tr></thead><tbody>';
        B.check.forEach(function (x) {
          html += '<tr><td class="id">' + x.id + "</td><td>" + ui.esc(x.titel) + '</td><td class="small">' + ui.esc(zielName(x.ziel)) + "</td><td>" + statusBadge(x.status) + '</td><td class="small">' +
            (x.verantwortlich ? ui.esc(x.verantwortlich + " · " + x.termin) : "–") + '</td><td class="small">' + ui.esc(x.bemerkung || (x.status === "entbehrlich" ? x.begruendung : "")) + "</td></tr>";
        });
        html += "</tbody></table></div>";
        el.innerHTML = html;
      } },
      { id: "quiz", titel: "Quiz", render: ui.quizTab(M), prog: "quiz" }
    ], ["filter", "sollist", "quiz"]);
  })();

  /* ---------- Station 7: Realisierung ---------- */
  (function () {
    var M = "basisRealisierung";
    function anf(id) { return ui.byId(B.check, id); }
    var mischung = ["S4", "S1", "S6", "S2", "S5", "S3"];
    station(M, [
      { id: "grundlagen", titel: "Grundlagen", render: function (el) {
        ui.grundlagen(el, GS.inhalte[M], null, { tab: "konsolidierung", text: "Weiter zur Übung" });
      } },
      { id: "konsolidierung", titel: "Übung 1: Konsolidieren", prog: "konsolidierung", render: function (el) {
        var akut = ui.byId(B.pakete, "M3");
        ui.einordnen(el, {
          key: "real.konsolidierung", modul: M, teilziel: "konsolidierung",
          intro: "<h3>Übung 1: Defizite zu Maßnahmenpaketen bündeln</h3><p>Der Basis-Check hat fünf Defizite ergeben. Ordne jedes einem Maßnahmenpaket zu.</p><ul>" +
            B.pakete.filter(function (p) { return p.welle > 0; }).map(function (p) { return "<li><b>" + p.id + " " + ui.esc(p.titel) + ":</b> " + ui.esc(p.massnahme) + "</li>"; }).join("") +
            '</ul><p class="muted small">Bereits erledigt als Sofortmaßnahme ' + akut.id + ": " + ui.esc(akut.massnahme) + ".</p>",
          optionen: B.pakete.filter(function (p) { return p.welle > 0; }).map(function (p) { return { k: p.id, label: p.id + " " + p.titel }; }),
          items: B.konsolidierung.map(function (k) {
            var x = anf(k.id);
            return { id: k.id, kennung: k.id, titel: x.titel, meta: "Status " + x.status + " · " + x.bemerkung, loesung: k.loesung, begruendung: k.begruendung };
          })
        });
      } },
      { id: "schritte", titel: "Übung 2: Reihenfolge", prog: "schritte", render: function (el) {
        ui.einordnen(el, {
          key: "real.schritte", modul: M, teilziel: "schritte",
          hilfsmittel: ["Schritte der Realisierung nach BSI-Standard 200-2: Ergebnisse sichten, Maßnahmen konsolidieren, Kosten und Aufwand schätzen, Umsetzungsreihenfolge festlegen, Aufgaben und Verantwortlichkeiten zuordnen, realisierungsbegleitende Maßnahmen planen."],
          intro: "<h3>Übung 2: Schritte der Realisierung ordnen</h3><p>In welcher Reihenfolge geht der ISB vor? Vergib jedem Schritt seine Position.</p>",
          optionen: ["1", "2", "3", "4", "5", "6"].map(function (n) { return { k: n, label: n + "." }; }),
          items: mischung.map(function (id) { var s = ui.byId(B.realisierungsSchritte, id); return { id: s.id, titel: s.titel, loesung: s.loesung, begruendung: s.begruendung }; })
        });
      } },
      { id: "ergebnis", titel: "Ergebnis", render: function (el) {
        var html = '<section class="card"><h3>Realisierungsplan</h3><p>Die Pakete betreffen überwiegend R1-Bausteine (ORP.2, ORP.3) und werden deshalb im ersten Quartal umgesetzt. ' +
          "NET.3.3 und INF.9 sind R2-Bausteine, ihre Defizite lassen sich aber ohne Mehraufwand mit erledigen. Die Leitung gibt Plan und Budget frei.</p></section>";
        html += '<div class="table-wrap"><table class="table"><thead><tr><th>Paket</th><th>Anforderungen</th><th>Maßnahmen</th><th>Aufwand</th><th>Verantwortlich</th><th>Termin</th></tr></thead><tbody>';
        B.pakete.slice().sort(function (a, b) { return a.welle - b.welle; }).forEach(function (p) {
          var ids = p.id === "M3" ? ["NET.3.3.A5"] : B.konsolidierung.filter(function (k) { return k.loesung === p.id; }).map(function (k) { return k.id; });
          html += '<tr><td><b>' + p.id + "</b> " + ui.esc(p.titel) + '</td><td class="small">' + ids.map(function (i) { return '<span class="tag">' + i + "</span>"; }).join(" ") +
            '</td><td class="small">' + ui.esc(p.massnahme) + '</td><td class="small">' + ui.esc(p.aufwand) + '</td><td class="small">' + ui.esc(p.verantwortlich) +
            "</td><td>" + (p.welle === 0 ? '<span class="pill warn">sofort</span>' : '<span class="pill">Q1</span>') + "</td></tr>";
        });
        html += "</tbody></table></div>" +
          '<div class="callout ok">Realisierungsbegleitend: Die Sensibilisierung aus M2 wird vor der neuen Austritts-Checkliste durchgeführt, damit Führungskräfte die Meldepflicht an die IT kennen.</div>';
        el.innerHTML = html;
      } },
      { id: "quiz", titel: "Quiz", render: ui.quizTab(M), prog: "quiz" }
    ], ["konsolidierung", "schritte", "quiz"]);
  })();

  /* ---------- Station 9: Folgende Vorgehensweise ---------- */
  (function () {
    var M = "basisFolge";
    station(M, [
      { id: "grundlagen", titel: "Grundlagen", render: function (el) {
        var t = '<section class="card"><h3>Die drei Vorgehensweisen im Vergleich</h3><div class="table-wrap"><table class="table"><thead><tr><th><span class="sr-only">Merkmal</span></th><th>Basis</th><th>Kern</th><th>Standard</th></tr></thead><tbody>' +
          "<tr><th scope=\"row\">Ziel</th><td>breite Erstabsicherung</td><td>Kronjuwelen zuerst, in der Tiefe</td><td>umfassender Schutz</td></tr>" +
          "<tr><th scope=\"row\">Geprüfte Anforderungen</th><td>Basis</td><td>Basis und Standard, ggf. erhöht</td><td>Basis und Standard, ggf. erhöht</td></tr>" +
          "<tr><th scope=\"row\">Schutzbedarf und Risikoanalyse</th><td>nein</td><td>ja, für die Kronjuwelen</td><td>ja</td></tr>" +
          "<tr><th scope=\"row\">Zertifizierung ISO 27001 auf Basis IT-Grundschutz</th><td>nicht möglich</td><td>möglich</td><td>möglich</td></tr>" +
          "</tbody></table></div></section>";
        ui.grundlagen(el, GS.inhalte[M], t, { tab: "aussagen", text: "Weiter zur Übung" });
      } },
      { id: "aussagen", titel: "Übung: Kern oder Standard?", prog: "aussagen", render: function (el) {
        ui.einordnen(el, {
          key: "folge.aussagen", modul: M, teilziel: "aussagen",
          hilfsmittel: ["Kern-Absicherung: wenige, besonders gefährdete Kronjuwelen sollen zuerst in der Tiefe geschützt werden – in einem kleinen, abgeschotteten Bereich.", "Standard-Absicherung: umfassender Schutz des gesamten Informationsverbunds; geeignet, wenn kein Bereich deutlich heraussticht und Ressourcen vorhanden sind."],
          intro: "<h3>Übung: Was spricht wofür?</h3><p>Die Basis-Absicherung ist umgesetzt. Ordne jede Aussage zu: Spricht sie für die Kern-Absicherung als Zwischenschritt oder für den direkten Übergang zur Standard-Absicherung?</p>",
          optionen: [{ k: "kern", label: "Kern-Absicherung als Zwischenschritt" }, { k: "standard", label: "direkt Standard-Absicherung" }],
          items: B.folgeAussagen.map(function (a) { return { id: a.id, kennung: a.id, titel: a.titel, loesung: a.loesung, begruendung: a.begruendung }; })
        });
      } },
      { id: "ergebnis", titel: "Ergebnis", render: function (el) {
        el.innerHTML = '<section class="card"><h3>Entscheidung bei Brandtwerk</h3><p>' + ui.esc(B.entscheidung) + "</p>" +
          '<p class="muted small">Die Aussagen F1, F2 und F5 treffen auf Brandtwerk zu; F3 und F4 nicht.</p>' +
          '<div class="actions"><a class="btn secondary" href="#/kern">Weiter zur Kern-Absicherung</a><a class="btn secondary" href="#/standard">Zur Standard-Absicherung</a></div></section>';
      } },
      { id: "quiz", titel: "Quiz", render: ui.quizTab(M), prog: "quiz" }
    ], ["aussagen", "quiz"]);
  })();
})();
