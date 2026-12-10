/* Grundschutz++ (BSI-Standard 300-1) – Module der Prozessschritte; umgesetzt: PS1 */
window.GS = window.GS || {};
GS.module = GS.module || {};

(function () {
  var ui = GS.ui, P = GS.gspp.ps1, M = "gsppPs1";

  function items(arr) {
    return arr.map(function (x) { return { id: x.id, kennung: x.id, titel: x.titel, meta: x.meta, text: x.text, loesung: x.loesung, begruendung: x.begruendung }; });
  }
  function grundlagenExtra() {
    return '<section class="card hinweis"><h3>Ausgangslage im Fallbeispiel</h3><p>' + ui.esc(P.ausgangslage) + "</p></section>" +
      '<section class="card"><h3>Was ist anders als bei BSI-Standard 200-2?</h3>' + ui.liste([
        "Zwei Schutzbedarfskategorien (normal, hoch) statt drei. „Hoch“ heißt: Die Auswirkungen können beträchtlich sein. Als Hilfestellung nennt das BSI Schadensszenarien wie existenzbedrohende Folgen, eine Beeinträchtigung der persönlichen Unversehrtheit oder nachhaltige Reputationsschäden – die Schwelle liegt damit deutlich höher als bei BSI-Standard 200-2.",
        "Der Schutzbedarf wird für Geschäftsprozesse festgestellt; Assets folgen in PS2.",
        "Für normalen Schutzbedarf hat das BSI die Risikobetrachtung bereits vorgenommen; eine eigene ist nur in festgelegten Fällen nötig.",
        "Die Methodik ist auf die ISO/IEC 27001 ausgerichtet: PS1 deckt deren Kapitel 4 und 5 ab."
      ]) + "</section>";
  }

  GS.module[M] = {
    teilziele: ["kontext", "parteien", "prozesse", "schutzbedarf", "risiko", "quiz"],
    render: function (root, tab) {
      ui.station(root, M, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          ui.grundlagen(el, GS.inhalte[M], grundlagenExtra(), { tab: "kontext", text: "Weiter zur Übung" });
        } },
        { id: "kontext", titel: "Übung 1: Kontext", prog: "kontext", render: function (el) {
          ui.einordnen(el, {
            key: "ps1.kontext", modul: M, teilziel: "kontext",
            hilfsmittel: ["Externe Faktoren: z. B. geopolitische, rechtliche und regulatorische, technologische, wirtschaftliche, gesellschaftliche und ökologische Rahmenbedingungen.", "Interne Faktoren: Strategie und Ziele, Struktur, Prozesse, IT-Infrastruktur, Kultur, Ressourcenmangel. (BSI-Standard 300-1, Kap. 2.1)"],
            intro: "<h3>Übung 1: Externe oder interne Faktoren?</h3><p>Der ISB hält den Kontext von Brandtwerk fest. Ordne die Faktoren zu.</p>",
            optionen: [{ k: "extern", label: "wirkt von außen" }, { k: "intern", label: "wirkt von innen" }],
            items: items(P.kontext)
          });
        } },
        { id: "parteien", titel: "Übung 2: Pflichten", prog: "parteien", render: function (el) {
          ui.einordnen(el, {
            key: "ps1.parteien", modul: M, teilziel: "parteien",
            hilfsmittel: ["Verbindliche Verpflichtungen: Gesetze, Verordnungen und vertraglich vereinbarte Pflichten – sie gehen als Anforderungen ins ISMS ein.", "Erwartungen: Wünsche interessierter Parteien ohne Bindung – sie werden bewertet, priorisiert und in Abstimmung mit der Leitung ggf. aufgenommen (Kap. 2.2, 2.4)."],
            intro: "<h3>Übung 2: Verpflichtung oder Erwartung?</h3><p>Aus Compliance-Analyse und Analyse der interessierten Parteien liegen Anforderungen vor. Welche sind verbindliche Verpflichtungen, die als Anforderungen ins ISMS eingehen, und welche sind Erwartungen, die bewertet und priorisiert werden?</p>",
            optionen: [{ k: "pflicht", label: "verbindliche Verpflichtung" }, { k: "erwartung", label: "Erwartung" }],
            items: items(P.parteien)
          });
        } },
        { id: "prozesse", titel: "Übung 3: Geschäftsprozesse", prog: "prozesse", render: function (el) {
          ui.einordnen(el, {
            key: "ps1.prozesse", modul: M, teilziel: "prozesse",
            hilfsmittelTitel: "Vereinfachte Geschäftsprozessanalyse (BSI-Standard 300-1, Anhang 2)",
            hilfsmittel: [
              "Geschäftsprozesse sind wesentliche, zielgerichtete und wiederkehrende Abläufe, die zur Erfüllung des Auftrags oder zur Erbringung der Leistungen beitragen.",
              "Ein Ablauf ist ein Geschäftsprozess, wenn alle vier Kriterien zutreffen:",
              "– er wird wiederkehrend durchgeführt, regelmäßig oder anlassbezogen,",
              "– er ist für die Erfüllung des Auftrags oder die Erbringung der Leistungen wesentlich,",
              "– er führt zu einem nachvollziehbaren Ergebnis,",
              "– er besteht aus mehreren sachlich zusammenhängenden Tätigkeiten.",
              "Einzelne Tätigkeiten oder Arbeitsschritte sind keine Geschäftsprozesse, sondern Teil eines größeren Prozesses. Die Granularität sinnvoll wählen und nicht zu fein aufgliedern.",
              "Quellen zum Identifizieren: Organigramme und Geschäftsverteilungspläne, gesetzliche oder satzungsmäßige Aufgaben, Verzeichnis von Verarbeitungstätigkeiten, Anwendungs- und Systemübersichten (CMDB), Prozessverzeichnisse, ISMS-Tools, Vertrags- und Dienstleisterübersichten – und vor allem das Gespräch mit den Zuständigen.",
              "Je Prozess dokumentieren: Kennung, Name, fachlich Verantwortliche (Person, Rolle oder Organisationseinheit), Kurzbeschreibung mit Zweck, Ergebnis und Beitrag zu den Institutionszielen, wesentliche Anwendungen. So einfach wie möglich, so genau wie nötig."
            ],
            intro: "<h3>Übung 3: Ist das ein Geschäftsprozess?</h3><p>Brandtwerk hat keine Prozesslandkarte und nutzt die vereinfachte Geschäftsprozessanalyse nach Anhang 2. Prüfe jeden Kandidaten gegen die vier Kriterien.</p>",
            optionen: [{ k: "ja", label: "Geschäftsprozess" }, { k: "nein", label: "kein Geschäftsprozess" }],
            items: items(P.prozesskandidaten)
          });
        } },
        { id: "schutzbedarf", titel: "Übung 4: Schutzbedarf", prog: "schutzbedarf", render: function (el) {
          ui.einordnen(el, {
            key: "ps1.schutzbedarf", modul: M, teilziel: "schutzbedarf",
            intro: "<h3>Übung 4: Normal oder hoch?</h3><p>Hoher Schutzbedarf liegt nach Grundschutz++ insbesondere vor bei:</p>" + ui.liste([
              "Verstoß gegen Gesetze, Vorschriften oder Verträge mit existenzbedrohender Konsequenz",
              "Beeinträchtigung des informationellen Selbstbestimmungsrechts mit erheblichem Reputationsschaden",
              "Beeinträchtigung der persönlichen Unversehrtheit",
              "nachhaltig geschädigter Reputation",
              "existenzbedrohenden finanziellen Auswirkungen"
            ]),
            optionen: [{ k: "normal", label: "normal" }, { k: "hoch", label: "hoch" }],
            items: items(P.schutzbedarf)
          });
        } },
        { id: "risiko", titel: "Übung 5: Risikobetrachtung", prog: "risiko", render: function (el) {
          ui.einordnen(el, {
            key: "ps1.risiko", modul: M, teilziel: "risiko",
            hilfsmittel: ["Eine explizite Risikobetrachtung ist erforderlich (Kap. 2.11, Anhang 3: MK 32–34):", "– wenn ein Geschäftsprozess bei mindestens einem Schutzziel hohen Schutzbedarf hat,", "– wenn ein relevantes Asset durch die Zielobjektkategorien und ihre Anforderungen nicht hinreichend abgedeckt ist,", "– wenn eine anwendbare SOLLTE-Anforderung dauerhaft nicht erfüllt wird.", "Bei normalem Schutzbedarf genügt die allgemeine Risikobetrachtung des BSI im Anwenderkatalog."],
            intro: "<h3>Übung 5: Ist eine explizite Risikobetrachtung erforderlich?</h3><p>Bei der Initiierung der Risikobetrachtung klärt der ISB, wann Brandtwerk über die allgemeine Risikobetrachtung des BSI hinausgehen muss.</p>",
            optionen: [{ k: "ja", label: "erforderlich" }, { k: "nein", label: "nicht erforderlich" }],
            items: items(P.risikoAusloeser)
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          var sb = P.schutzbedarf.map(function (x) { return [x.titel, x.loesung]; });
          el.innerHTML = '<section class="card"><h3>Anwendungsbereich</h3><p>' + ui.esc(P.anwendungsbereich) + "</p></section>" +
            '<section class="card"><h3>Geschäftsprozesse und Schutzbedarf</h3><div class="table-wrap"><table class="table"><thead><tr><th>Geschäftsprozess</th><th>Schutzbedarf</th><th>Risikobetrachtung</th></tr></thead><tbody>' +
            sb.map(function (z) { return "<tr><td>" + ui.esc(z[0]) + '</td><td><span class="pill' + (z[1] === "hoch" ? " warn" : "") + '">' + z[1] + "</span></td><td>" + (z[1] === "hoch" ? "explizit erforderlich" : "implizit durch das BSI") + "</td></tr>"; }).join("") +
            "</tbody></table></div><p>Begonnen wird mit GP3 als wichtigstem Prozess der höchsten Kategorie.</p></section>" +
            '<section class="card"><h3>Messbare Ziele in der Leitlinie (Auszug)</h3>' + ui.liste(P.ziele) + "</section>" +
            '<section class="card"><h3>Organisation und Risikorahmen</h3>' + ui.liste([
              "ISB als Stabsstelle der Geschäftsführung; Interessenkonflikte zwischen IT-Leitung und ISB sowie Datenschutz und ISB werden durch getrennte Rollen vermieden.",
              "Der ISB wird bei sicherheitsrelevanten Projekten zu festgelegten Zeitpunkten beteiligt.",
              "Verfahren zur Kommunikation und zur Lenkung der ISMS-Dokumente sind festgelegt.",
              "Risikoeigentümer ist grundsätzlich der Eigentümer des Geschäftsprozesses; für GP3 die Konstruktionsleitung.",
              "Risikoappetit und Akzeptanzkriterien legt die Geschäftsführung fest und autorisiert sie zusammen mit Verfahren und Rollen."
            ]) + "</section>" +
            '<section class="card"><h3>Freigaben durch die Geschäftsführung</h3>' + ui.liste(P.freigaben) + "</section>";
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M), prog: "quiz" }
      ], tab);
    }
  };

  /* ---------- PS2 Anforderungsanalyse ---------- */
  var Q = GS.gspp.ps2, M2 = "gsppPs2";
  function eltern(name) {
    var kette = [], z = ui.byId(GS.gspp.zok.map(function (k) { return { id: k.name, eltern: k.eltern }; }), name);
    while (z && z.eltern) { kette.push(z.eltern); z = ui.byId(GS.gspp.zok.map(function (k) { return { id: k.name, eltern: k.eltern }; }), z.eltern); }
    return kette;
  }
  GS.gspp.elternVon = eltern;
  var PAKET = [
    { k: "methodik", label: "Methodik (verpflichtend)" }, { k: "ohne", label: "ohne Kategorie (verpflichtend)" },
    { k: "zok", label: "über zugeordnete Kategorie" }, { k: "kann", label: "optional (KANN)" }, { k: "nicht", label: "nicht im Paket" }
  ];

  /* Hierarchie der Zielobjektkategorien als Hilfsmittel */
  /* Je Wurzelkategorie ein Kasten, darin die Kindknoten als Baum mit Verbindungslinien */
  function zokRaster() {
    var kinder = {};
    GS.gspp.zok.forEach(function (z) { if (z.eltern) (kinder[z.eltern] = kinder[z.eltern] || []).push(z.name); });
    function zweig(name) {
      var k = kinder[name];
      return k ? '<ul class="zok-baum">' + k.map(function (n) { return "<li><span>" + ui.esc(n) + "</span>" + zweig(n) + "</li>"; }).join("") + "</ul>" : "";
    }
    return '<div class="zok-raster">' + GS.gspp.zok.filter(function (z) { return !z.eltern; }).map(function (z) {
      return '<div class="zok-gruppe"><p class="zok-wurzel">' + ui.esc(z.name) + "</p>" + (zweig(z.name) || '<p class="muted small">ohne Kindknoten im Ausschnitt</p>') + "</div>";
    }).join("") + "</div>";
  }
  function zokBaum() {
    return '<p class="small">Zielobjektkategorien (Ausschnitt). Ein Asset erhält seine Kategorie und alle darüberliegenden Elternknoten bis zur Wurzel.</p>' + zokRaster();
  }

  GS.module[M2] = {
    teilziele: ["abhaengigkeiten", "zok", "vererbung", "paket", "quiz"],
    render: function (root, tab) {
      ui.station(root, M2, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          var baum = '<section class="card"><h3>Zielobjektkategorien (Ausschnitt)</h3>' +
            "<p>Die Kategorien bilden einen Baum. Ein Asset erhält die spezifischste passende Kategorie und erbt alle Elternknoten bis zur Wurzel, zum Beispiel E-Mail → Interpersonelle Kommunikation → Anwendungen.</p>" +
            zokRaster() + '<p class="muted small">Ausschnitt der Hierarchie; maßgeblich ist die aktuelle Stand-der-Technik-Bibliothek des BSI.</p></section>';
          ui.grundlagen(el, GS.inhalte[M2], '<section class="card hinweis"><h3>Ausgangslage</h3><p>' + ui.esc(Q.ausgangslage) + "</p></section>" + baum,
            { tab: "abhaengigkeiten", text: "Weiter zur Übung" });
        } },
        { id: "abhaengigkeiten", titel: "Übung 1: Abhängigkeiten", prog: "abhaengigkeiten", render: function (el) {
          ui.einordnen(el, {
            key: "ps2.abh", modul: M2, teilziel: "abhaengigkeiten",
            hilfsmittel: ["Normaler Schutzbedarf: mindestens die Abhängigkeiten Anwendung ↔ IT-System (physisch und virtuell) und IT-System ↔ Raum dokumentieren.", "Hoher Schutzbedarf: zusätzlich Zugehörigkeit und Abhängigkeit der Assets zum Geschäftsprozess entlang des Ressourcenpfads (Kap. 3.2)."],
            intro: "<h3>Übung 1: Welche Abhängigkeiten müssen dokumentiert werden?</h3><p>Ordne zu: Ist die Abhängigkeit immer zu dokumentieren – oder nur, weil GP3 einen hohen Schutzbedarf hat?</p>",
            optionen: [{ k: "immer", label: "immer (auch bei normal)" }, { k: "hoch", label: "nur bei hohem Schutzbedarf" }],
            items: items(Q.abhaengigkeiten)
          });
        } },
        { id: "zok", titel: "Übung 2: Kategorien", prog: "zok", render: function (el) {
          var opt = ["Anwendungen", "IT-Systeme", "Hostsysteme", "Räume", "Serverräume", "Daten", "Interne Netzsegmente", "Administrierende", "Dienstleistungen"];
          ui.einordnen(el, {
            key: "ps2.zok", modul: M2, teilziel: "zok",
            hilfsmittel: zokBaum(), hilfsmittelTitel: "Hilfsmittel: Hierarchie der Zielobjektkategorien",
            intro: "<h3>Übung 2: Zielobjektkategorien zuordnen</h3><p>Wähle für jedes Asset die spezifischste passende Kategorie. Die Elternknoten erbt es automatisch.</p>",
            optionen: opt.map(function (o) { return { k: o, label: o }; }),
            items: items(Q.assets)
          });
        } },
        { id: "vererbung", titel: "Übung 3: Vererbung", prog: "vererbung", render: function (el) {
          ui.einordnen(el, {
            key: "ps2.vererbung", modul: M2, teilziel: "vererbung",
            hilfsmittel: zokBaum(), hilfsmittelTitel: "Hilfsmittel: Hierarchie der Zielobjektkategorien",
            intro: "<h3>Übung 3: Welche Kategorien erhält der Serverraum?</h3><p>Dem Serverraum R1 ist die Kategorie Serverräume zugeordnet. Welche Kategorien gelten damit für ihn – und damit auch deren Anforderungen?</p>",
            optionen: [{ k: "ja", label: "gilt für R1" }, { k: "nein", label: "gilt nicht" }],
            items: Q.vererbung.map(function (z) {
              return { id: z.id, titel: z.titel, loesung: z.loesung,
                begruendung: z.loesung === "ja" ? "Liegt auf dem Pfad von Serverräume zur Wurzel und wird mit zugeordnet." : "Geschwister- oder Nachbarknoten – wird nicht vererbt." };
            })
          });
        } },
        { id: "paket", titel: "Übung 4: Anforderungspaket", prog: "paket", render: function (el) {
          ui.einordnen(el, {
            key: "ps2.paket", modul: M2, teilziel: "paket",
            hilfsmittel: ["Methodik-Anforderungen gelten für jeden Informationsverbund und sind verpflichtend.",
              "Technische und organisatorische Anforderungen ohne Zielobjektkategorie sind verpflichtend ins Paket aufzunehmen.",
              "Anforderungen mit Zielobjektkategorie kommen ins Paket, wenn ein Asset dieser Kategorie (oder einem Kindknoten) zugeordnet ist.",
              "Anforderungen mit Niveau „erhöht“ tragen laut Standard KANN und sind optional; sie können in der Risikobetrachtung herangezogen werden. Der Anwenderkatalog enthält derzeit einzelne Ausnahmen mit SOLLTE.",
              "Ohne passendes Asset (Kategorie nicht zugeordnet) gelangt die Anforderung nicht ins Paket (Kap. 3.4).",
              "Zugeordnete Kategorien der Konstruktionsumgebung (Ergebnis aus Übung 2, einschließlich Elternknoten): " + (function () {
                var set = [];
                Q.assets.forEach(function (x) { [x.loesung].concat(eltern(x.loesung)).forEach(function (k) { if (set.indexOf(k) < 0) set.push(k); }); });
                return set.join(", ");
              })() + "."],
            intro: "<h3>Übung 4: Wie gelangt die Anforderung ins Paket?</h3><p>Die Anforderungen stammen aus dem Anwenderkatalog Grundschutz++. Methodik-Praktiken sind Governance und Compliance, Strukturmodellierung, Umsetzung, Verbesserung, Monitoring-Evaluation und Risikomanagement.</p>",
            optionen: PAKET,
            items: Q.anforderungen.map(function (a) {
              return { id: a.id.replace(/\./g, "-"), kennung: a.id, titel: a.praktik + " " + a.modal + " " + a.text + ".",
                meta: "Niveau " + a.niveau + " · Zielobjektkategorie " + a.zok, loesung: a.loesung, begruendung: a.begruendung };
            })
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          var html = '<section class="card"><h3>Assets und Zielobjektkategorien des Informationsverbunds Konstruktion</h3><p>Abhängigkeiten sind wegen des hohen Schutzbedarfs von GP3 bis zum Geschäftsprozess dokumentiert.</p></section>' +
            '<div class="table-wrap"><table class="table"><thead><tr><th>Asset</th><th>Kategorie</th><th>geerbte Kategorien</th></tr></thead><tbody>';
          Q.assets.forEach(function (a) {
            html += '<tr><td><span class="id">' + a.id + "</span> " + ui.esc(a.titel) + "</td><td>" + ui.esc(a.loesung) + '</td><td class="small">' + ui.esc(eltern(a.loesung).join(" → ") || "–") + "</td></tr>";
          });
          html += "</tbody></table></div>" +
            '<section class="card"><h3>Gestaltungsentscheidungen (Parameter)</h3><div class="table-wrap"><table class="table"><thead><tr><th>Anforderung</th><th>Inhalt</th><th>Kategorie</th><th>Festgelegter Wert</th></tr></thead><tbody>' +
            Q.parameter.map(function (p) { return '<tr><td class="id">' + p.id + "</td><td>" + ui.esc(p.text) + "</td><td>" + ui.esc(p.zok) + "</td><td><b>" + ui.esc(p.wert) + "</b></td></tr>"; }).join("") +
            "</tbody></table></div></section>" +
            '<div class="callout ok">Das Anforderungspaket enthält alle Methodik-Anforderungen, alle Anforderungen ohne Kategorie und die Anforderungen der zugeordneten Kategorien samt Elternknoten – jede nur einmal. ' +
            "Eine Blaupause nutzt Brandtwerk nicht; ergänzt wird eine eigene Anforderung für das Exportverfahren des PDM-Systems. KANN-Anforderungen wie die Verschlüsselung at-rest gehen in die Risikobetrachtung für GP3 ein.</div>" + ui.animation("ressourcenpfad") + ui.animation("zokVererbung");
          el.innerHTML = html;
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M2), prog: "quiz" }
      ], tab);
    }
  };

  /* ---------- PS3 Realisierung (Teil 1: Umsetzungsstatus und Bewertung) ---------- */
  var R3 = GS.gspp.ps3, M3 = "gsppPs3";
  var FOLGE = {
    temporaer: "begründet dokumentieren, Risiko der Leitung mitteilen",
    dauerhaft: "Risikobetrachtung, Restrisiko zur Freigabe",
    massnahme: "Maßnahme festlegen, keine Akzeptanz möglich",
    optional: "optional; bei hohem Schutzbedarf in der Risikobetrachtung prüfen"
  };
  function idSicher(id) { return id.replace(/\./g, "-"); }

  GS.module[M3] = {
    teilziele: ["status", "bewertung", "risiko", "plan", "quiz"],
    render: function (root, tab) {
      ui.station(root, M3, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          ui.grundlagen(el, GS.inhalte[M3], '<section class="card hinweis"><h3>Ausgangslage</h3><p>' + ui.esc(R3.ausgangslage) + "</p></section>",
            { tab: "status", text: "Weiter zur Übung" });
        } },
        { id: "status", titel: "Übung 1: Umsetzungsstatus", prog: "status", render: function (el) {
          ui.einordnen(el, {
            key: "ps3.status", modul: M3, teilziel: "status",
            hilfsmittel: ["erfüllt: Die Anforderung ist vollständig umgesetzt und nachgewiesen.", "nicht erfüllt: Die Anforderung ist ganz oder teilweise nicht umgesetzt – ein „teilweise“ gibt es nicht; auch ein nicht eingehaltener Parameter bedeutet „nicht erfüllt“.", "nicht anwendbar: Die Anforderung kann funktional nicht erfüllt werden oder die zugrunde liegende Komponente existiert nicht; Begründung dokumentieren (Kap. 4.1.1)."],
            intro: "<h3>Übung 1: Umsetzungsstatus ermitteln</h3><p>Bewerte jede Anforderung aus dem Anforderungspaket der Konstruktionsumgebung.</p>",
            optionen: [{ k: "erfuellt", label: "erfüllt" }, { k: "nicht", label: "nicht erfüllt" }, { k: "na", label: "nicht anwendbar" }],
            items: R3.status.map(function (x) {
              return { id: idSicher(x.id), kennung: x.id, titel: x.titel, meta: x.modal + " · Zielobjektkategorie " + x.zok, text: x.text, loesung: x.loesung, begruendung: x.begruendung };
            })
          });
        } },
        { id: "bewertung", titel: "Übung 2: Fehlende Umsetzung", prog: "bewertung", render: function (el) {
          ui.einordnen(el, {
            key: "ps3.bewertung", modul: M3, teilziel: "bewertung",
            hilfsmittel: ["MUSS: Maßnahmen zur Erfüllung festlegen; Risikoakzeptanz oder Ausnahme ist nicht möglich.", "SOLLTE, temporär: Erfüllung ist vorgesehen und absehbar – stichhaltig begründen, Risiko der Leitung mitteilen.", "SOLLTE, dauerhaft: auf absehbare Zeit oder endgültig nicht erfüllt – Risikobetrachtung (MK 34), Restrisiko von der Leitung freigeben (MK 30).", "KANN (Niveau erhöht): optional (Kap. 4.1.2)."],
            intro: "<h3>Übung 2: Was folgt aus der Nichterfüllung?</h3><p>Das weitere Vorgehen richtet sich nach dem Modalverb – und bei SOLLTE danach, ob die Nichterfüllung temporär oder dauerhaft ist.</p>",
            optionen: [
              { k: "temporaer", label: "SOLLTE, temporär" }, { k: "dauerhaft", label: "SOLLTE, dauerhaft" },
              { k: "massnahme", label: "MUSS – Maßnahme" }, { k: "optional", label: "KANN – optional" }
            ],
            items: R3.bewertung.map(function (x) {
              return { id: idSicher(x.id), kennung: x.id, titel: x.titel, meta: x.modal, text: x.text, loesung: x.loesung, begruendung: x.begruendung };
            })
          });
        } },
        { id: "risiko", titel: "Übung 3: Risikobehandlung", prog: "risiko", render: function (el) {
          ui.einordnen(el, {
            key: "ps3.risiko", modul: M3, teilziel: "risiko",
            hilfsmittel: ["Vermeidung: die risikobehaftete Tätigkeit wird eingestellt oder nicht aufgenommen.", "Reduktion: Maßnahmen senken Wahrscheinlichkeit oder Auswirkung.", "Transfer: die Folgen werden auf Dritte verlagert, etwa eine Versicherung.", "Akzeptanz: das Risiko liegt innerhalb der Akzeptanzkriterien und wird getragen (MK 23, 29)."],
            intro: "<h3>Übung 3: Risikobehandlungsoption festlegen</h3><p>" + ui.esc(R3.risikoRahmen) + "</p><p>Wähle für jedes Risiko die Behandlungsoption (MK 23).</p>",
            optionen: [{ k: "reduktion", label: "Reduktion" }, { k: "vermeidung", label: "Vermeidung" }, { k: "transfer", label: "Transfer" }, { k: "akzeptanz", label: "Akzeptanz" }],
            items: R3.risiken.map(function (x) {
              return { id: x.id, kennung: x.id, titel: x.titel, meta: x.objekt + " · Schutzziele " + x.schutzziele + " · " + x.gefaehrdungen + " · Niveau " + x.niveau, text: x.text, loesung: x.loesung, begruendung: x.begruendung };
            })
          });
        } },
        { id: "plan", titel: "Übung 4: Umsetzungsplan", prog: "plan", render: function (el) {
          ui.einordnen(el, {
            key: "ps3.plan", modul: M3, teilziel: "plan",
            hilfsmittel: ["Je Maßnahme mindestens: zugehörige Anforderung, Datum der Umsetzung oder Überprüfung, dokumentierende bzw. prüfende Person (Kap. 4.3).", "Maßnahmen sind mit den Anforderungen und Risiken zu verknüpfen, die sie adressieren (Kap. 4.3, MK 25).", "Umsetzung und Fortschrittsverfolgung nicht bei derselben Person – Interessenkonflikt vermeiden (Kap. 4.5)."],
            intro: "<h3>Übung 4: Umsetzungsplan prüfen</h3><p>Der ISB legt den Entwurf des Umsetzungsplans vor. Prüfe jede Zeile gegen die Mindestangaben aus Kap. 4.3–4.5.</p>",
            optionen: [{ k: "ok", label: "vollständig" }, { k: "termin", label: "Datum fehlt" }, { k: "konflikt", label: "Rollenkonflikt" }, { k: "verknuepfung", label: "Verknüpfung fehlt" }],
            items: R3.plan.map(function (x) {
              return { id: x.id, kennung: x.id, titel: x.massnahme,
                meta: "Anforderung " + x.anforderungen + " · Risiko " + x.risiko + " · zuständig " + x.zustaendig + " · prüft " + x.pruefer + " · Termin " + x.termin,
                loesung: x.loesung, begruendung: x.begruendung };
            })
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          var html = '<section class="card"><h3>Umsetzungsstatus und Folgen</h3><p>Die Bewertung ist Grundlage für Risikobetrachtung und Umsetzungsplan.</p></section>' +
            '<div class="table-wrap"><table class="table"><thead><tr><th>Kennung</th><th>Anforderung</th><th>Modal</th><th>Status</th><th>Folge</th></tr></thead><tbody>';
          var label = { erfuellt: "erfüllt", nicht: "nicht erfüllt", na: "nicht anwendbar" };
          R3.status.forEach(function (x) {
            var b = ui.byId(R3.bewertung, x.id);
            var folge = x.loesung === "na" ? "Begründung dokumentiert" : x.loesung === "erfuellt" ? "–" : (b ? FOLGE[b.loesung] : "");
            html += '<tr><td class="id">' + x.id + "</td><td>" + ui.esc(x.titel) + "</td><td>" + x.modal + "</td><td>" + label[x.loesung] + '</td><td class="small">' + ui.esc(folge) + "</td></tr>";
          });
          R3.bewertung.filter(function (b) { return !ui.byId(R3.status, b.id); }).forEach(function (b) {
            html += '<tr><td class="id">' + b.id + "</td><td>" + ui.esc(b.titel) + "</td><td>" + b.modal + "</td><td>nicht erfüllt</td><td class=\"small\">" + ui.esc(FOLGE[b.loesung]) + "</td></tr>";
          });
          html += "</tbody></table></div>" +
            '<div class="callout ok">Die Geschäftsführung erhält die Liste der eingeplanten, noch nicht erfüllten Anforderungen mit dem verbleibenden Risiko und trägt es bis zur Umsetzung. ' +
            "Für BER.3.12 folgt eine Risikobetrachtung; GC.9.1.1.2 und UMS.4.1 werden ohne Ausnahme umgesetzt.</div>";
          var OPT = { reduktion: "Reduktion", vermeidung: "Vermeidung", transfer: "Transfer", akzeptanz: "Akzeptanz" };
          html += '<section class="card"><h3>Risikoregister (Mindestangaben nach MK 15)</h3></section><div class="table-wrap"><table class="table"><thead><tr>' +
            "<th>ID</th><th>Objekt</th><th>Beschreibung</th><th>Schutzziele</th><th>Niveau</th><th>Eigentümerin</th><th>Option</th><th>Maßnahmen</th></tr></thead><tbody>";
          R3.risiken.forEach(function (x) {
            html += '<tr><td class="id">' + x.id + "</td><td>" + ui.esc(x.objekt) + "</td><td>" + ui.esc(x.titel) + "</td><td>" + x.schutzziele + "</td><td>" + x.niveau +
              "</td><td>Leiterin Konstruktion</td><td>" + OPT[x.loesung] + "</td><td>" + (x.massnahmen.join(", ") || "–") + "</td></tr>";
          });
          html += "</tbody></table></div>";
          html += '<section class="card"><h3>Umsetzungsplan (korrigiert)</h3></section><div class="table-wrap"><table class="table"><thead><tr>' +
            "<th>Maßnahme</th><th>Anforderung / Risiko</th><th>Zuständig</th><th>Prüft</th><th>Termin</th></tr></thead><tbody>";
          var KORR = { "M-02": { termin: "31.03." }, "M-03": { pruefer: "ISB" }, "M-04": { anforderungen: "BER.3.12", risiko: "RI-2" } };
          R3.plan.forEach(function (x) {
            var k = KORR[x.id] || {}, anf = k.anforderungen || x.anforderungen, ris = k.risiko || x.risiko;
            html += '<tr><td><span class="id">' + x.id + "</span> " + ui.esc(x.massnahme) + "</td><td>" + anf + " / " + ris + "</td><td>" + ui.esc(x.zustaendig) +
              "</td><td>" + ui.esc(k.pruefer || x.pruefer) + "</td><td>" + ui.esc(k.termin || x.termin) + "</td></tr>";
          });
          html += "</tbody></table></div>" +
            '<div class="callout ok">Freigaben: Die Geschäftsführung autorisiert die Restrisiken (MK 30) und gibt das Vorgehen zu Zuständigkeiten und Fristen frei; die Leiterin Konstruktion autorisiert als Risikoeigentümerin die Umsetzungsplanung (MK 31). ' +
            "Der ISB verfolgt den Fortschritt und berichtet im Managementbericht.</div>";
          el.innerHTML = html;
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M3), prog: "quiz" }
      ], tab);
    }
  };

  /* ---------- PS4 Überwachung ---------- */
  var U4 = GS.gspp.ps4, M4 = "gsppPs4";
  GS.module[M4] = {
    teilziele: ["instrumente", "bericht", "quiz"],
    render: function (root, tab) {
      ui.station(root, M4, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          ui.grundlagen(el, GS.inhalte[M4], '<section class="card hinweis"><h3>Ausgangslage</h3><p>' + ui.esc(U4.ausgangslage) + "</p></section>",
            { tab: "instrumente", text: "Weiter zur Übung" });
        } },
        { id: "instrumente", titel: "Übung 1: Instrumente", prog: "instrumente", render: function (el) {
          ui.einordnen(el, {
            key: "ps4.instrumente", modul: M4, teilziel: "instrumente",
            hilfsmittel: ["Leistungsbewertung (5.1): Wirksamkeit und Fortschritt des ISMS messen und der Leitung vorlegen.", "Internes Audit (5.2): geplante Selbstkontrolle mit Fokus auf Verbesserungspotenziale.", "Managementbewertung (5.3): die Leitung prüft Eignung, Angemessenheit und Wirksamkeit.", "Monitoring (5.4): Vorfallerkennung, Umgang mit Schwachstellen und neuen Bedrohungen.", "Validierung (5.5): prüfen, ob die Anforderungen bei Änderungen noch angemessen und aktuell sind."],
            intro: "<h3>Übung 1: Welches Überwachungsinstrument greift?</h3><p>Ordne jede Situation dem passenden Element aus Kap. 5 zu.</p>",
            optionen: [{ k: "leistung", label: "Leistungsbewertung" }, { k: "audit", label: "Internes Audit" }, { k: "management", label: "Managementbewertung" },
              { k: "monitoring", label: "Monitoring" }, { k: "validierung", label: "Validierung" }],
            items: items(U4.instrumente)
          });
        } },
        { id: "bericht", titel: "Übung 2: Managementbericht", prog: "bericht", render: function (el) {
          ui.einordnen(el, {
            key: "ps4.bericht", modul: M4, teilziel: "bericht",
            hilfsmittel: ["Pflichtaspekte der Managementbewertung (Kap. 5.3):"].concat(U4.berichtAspekte),
            intro: "<h3>Übung 2: Was gehört in den Managementbericht?</h3><p>Der ISB stellt den Bericht für die Managementbewertung zusammen. Welche Inhalte deckt ein Pflichtaspekt aus Kap. 5.3 ab?</p>",
            optionen: [{ k: "pflicht", label: "Pflichtaspekt" }, { k: "nein", label: "gehört nicht hinein" }],
            items: U4.bericht.map(function (x) { return { id: x.id, kennung: x.id, titel: x.titel, loesung: x.loesung, begruendung: x.begruendung }; })
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          var html = '<section class="card"><h3>Gliederung des Managementberichts</h3><ul>';
          U4.berichtAspekte.forEach(function (a) {
            var b = U4.bericht.filter(function (x) { return x.aspekt === a; });
            html += "<li><strong>" + ui.esc(a) + "</strong>" + (b.length ? ": " + b.map(function (x) { return ui.esc(x.titel); }).join("; ") : ": jährliche Bewertung, nächster Termin im Managementbericht festhalten") + "</li>";
          });
          html += '</ul></section><section class="card"><h3>Verankerte Monitoring-Verfahren</h3><ul>';
          U4.monitoring.forEach(function (m) { html += "<li>" + ui.esc(m) + "</li>"; });
          html += '</ul></section><div class="callout ok">Die Ergebnisse von Audit, Leistungsbewertung und Monitoring gehen in PS5 ein – die Feststellung zu M-03 wird dort aufgearbeitet.</div>';
          el.innerHTML = html;
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M4), prog: "quiz" }
      ], tab);
    }
  };

  /* ---------- PS5 Kontinuierliche Verbesserung ---------- */
  var V5 = GS.gspp.ps5, M5 = "gsppPs5";
  GS.module[M5] = {
    teilziele: ["ursachen", "schritte", "quiz"],
    render: function (root, tab) {
      ui.station(root, M5, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          ui.grundlagen(el, GS.inhalte[M5], '<section class="card hinweis"><h3>Ausgangslage</h3><p>' + ui.esc(V5.ausgangslage) + "</p></section>",
            { tab: "ursachen", text: "Weiter zur Übung" });
        } },
        { id: "ursachen", titel: "Übung 1: Ursachenanalyse", prog: "ursachen", render: function (el) {
          ui.einordnen(el, {
            key: "ps5.ursachen", modul: M5, teilziel: "ursachen",
            hilfsmittel: ["Feststellung: die beobachtete Abweichung selbst.", "Unmittelbare Ursache: der direkte Anlass der Abweichung.", "Zugrunde liegende Ursache (Root Cause): die systemische Ursache, an der die Korrektur ansetzen muss, damit sich die Abweichung nicht wiederholt (Kap. 6.1)."],
            intro: "<h3>Übung 1: Ursachenanalyse zur Abweichung bei M-03</h3><p>Unterscheide Feststellung, unmittelbare Ursache und zugrunde liegende Ursache (Root Cause, Kap. 6.1).</p>",
            optionen: [{ k: "feststellung", label: "Feststellung" }, { k: "unmittelbar", label: "unmittelbare Ursache" }, { k: "grund", label: "zugrunde liegende Ursache" }],
            items: V5.ursachen.map(function (x) { return { id: x.id, kennung: x.id, titel: x.titel, loesung: x.loesung, begruendung: x.begruendung }; })
          });
        } },
        { id: "schritte", titel: "Übung 2: Verbesserungsprozess", prog: "schritte", render: function (el) {
          ui.einordnen(el, {
            key: "ps5.schritte", modul: M5, teilziel: "schritte",
            hilfsmittel: ["Nicht-Konformitäten (6.1): erfassen, Ursachen analysieren, ähnliche Fälle suchen.", "Verbesserungspotenziale (6.2): aus Bedrohungslage, Audits, Vorfällen und Vorschlägen erkennen und bewerten.", "Korrektur- und Verbesserungsplan (6.3): priorisieren und in den Umsetzungsplan übernehmen.", "Evaluation (6.4): Wirksamkeit umgesetzter Maßnahmen mit messbaren Kriterien prüfen."],
            intro: "<h3>Übung 2: Welcher Schritt der Verbesserung?</h3><p>Ordne jede Tätigkeit dem Abschnitt aus Kap. 6 zu.</p>",
            optionen: [{ k: "nk", label: "Nicht-Konformität" }, { k: "potenzial", label: "Verbesserungspotenzial" }, { k: "plan", label: "Korrektur-/Verbesserungsplan" }, { k: "evaluation", label: "Evaluation" }],
            items: items(V5.schritte)
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          var html = '<section class="card"><h3>Korrektur- und Verbesserungsplan</h3><p>Aufgenommen in den Umsetzungsplan aus PS3.</p></section>' +
            '<div class="table-wrap"><table class="table"><thead><tr><th>Maßnahme</th><th>Bezug</th><th>Ursache</th><th>Zuständig</th><th>Prüft</th><th>Termin</th></tr></thead><tbody>';
          V5.plan.forEach(function (k) {
            html += '<tr><td><span class="id">' + k.id + "</span> " + ui.esc(k.massnahme) + "</td><td>" + ui.esc(k.bezug) + "</td><td>" + (k.ursache || "–") + "</td><td>" +
              ui.esc(k.zustaendig) + "</td><td>" + ui.esc(k.pruefer) + "</td><td>" + k.termin + "</td></tr>";
          });
          html += "</tbody></table></div>" +
            '<div class="callout ok">Der Zyklus schließt sich: K-04 ergänzt die Risikobetrachtung (PS3), die Validierung (PS4) prüft das Anforderungspaket für den neuen Cloud-Dienst, ' +
            "und im nächsten PDCA-Durchlauf folgen GP1 und GP2 gemäß der Reihenfolge aus PS1.</div>";
          el.innerHTML = html;
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M5), prog: "quiz" }
      ], tab);
    }
  };
})();
