/* Business Continuity Management nach BSI-Standard 200-4 – Module der Stationen */
window.GS = window.GS || {};
GS.module = GS.module || {};

(function () {
  var ui = GS.ui, B = GS.bcm;

  function items(arr) {
    return arr.map(function (x) { return { id: x.id, kennung: x.id, titel: x.titel, meta: x.meta, text: x.text, loesung: x.loesung, begruendung: x.begruendung }; });
  }
  function ausgangslage() {
    return '<section class="card hinweis"><h3>Ausgangslage im Fallbeispiel</h3><p>' + ui.esc(B.ausgangslage) + "</p>" +
      "<p>Geschäftsprozesse im Geltungsbereich des BCMS:</p>" +
      ui.liste(B.prozesse.map(function (p) { return p.id + " " + p.name + " – " + p.kurz; })) +
      '<p class="small">Anders als in den ISMS-Beispielen gehört hier die Fertigung dazu: Für die Lieferfähigkeit ist sie der entscheidende Prozess.</p></section>';
  }

  /* ---------- BCMS-Stufen: Geltung je Station (Kopf jeder Station) und Übersicht ---------- */
  var STU = B.stufen;
  function giltText(g) {
    if (g === "RAS") return "alle Stufen";
    return g.split("").map(function (k) { return STU.namen[k]; }).join(" und ").replace(/-BCMS und /g, "- und ");
  }
  function stufenTabelle(teile, mitStation) {
    var html = '<div class="table-wrap"><table class="table"><thead><tr>' + (mitStation ? '<th scope="col">Station</th>' : "") + '<th scope="col">Prozessschritt</th>' +
      ["R", "A", "S"].map(function (k) { return '<th scope="col" class="st">' + STU.namen[k].replace("-BCMS", "") + "</th>"; }).join("") + "</tr></thead><tbody>";
    teile.forEach(function (t) {
      html += "<tr>" + (mitStation ? "<td>" + t.nr + "</td>" : "") + "<td>" + ui.esc(t.teil) + (t.reaktiv ? '<br><span class="small muted">' + ui.esc(t.reaktiv) + "</span>" : "") + "</td>" +
        ["R", "A", "S"].map(function (k) {
          var ja = t.gilt.indexOf(k) >= 0;
          return '<td class="st"><span class="' + (ja ? "ja" : "nein") + '" aria-hidden="true">' + (ja ? "✓" : "–") + '</span><span class="sr-only">' + (ja ? "gilt" : "gilt nicht") + "</span></td>";
        }).join("") + "</tr>";
    });
    return html + "</tbody></table></div>";
  }
  GS.ui.stufenInfo = function (teile) {
    var alle = teile.every(function (t) { return t.gilt === "RAS"; });
    var gleich = teile.every(function (t) { return t.gilt === teile[0].gilt; });
    var kurz = alle ? "alle BCMS-Stufen" : gleich ? "nur " + giltText(teile[0].gilt) : "je nach BCMS-Stufe unterschiedlich";
    return '<details class="stufen-info"><summary>Gilt für: <strong>' + ui.esc(kurz) + "</strong></summary>" + stufenTabelle(teile, false) +
      '<p class="quelle">Zuordnung nach BSI-Standard 200-4, Abbildung 11 und Kap. 2.6.2. Brandtwerk baut ein Standard-BCMS auf.</p></details>';
  };
  function stufenUebersicht() {
    var teile = [];
    B.stationen.forEach(function (st) { (st.stufen || []).forEach(function (t) { teile.push({ nr: st.nr, teil: t.teil, gilt: t.gilt, reaktiv: t.reaktiv }); }); });
    return stufenTabelle(teile, true);
  }

  /* ---------- Station 1: Initiierung ---------- */
  var I = B.init, M1 = "bcmInit";
  GS.module[M1] = {
    teilziele: ["stufen", "vorlage", "quiz"],
    render: function (root, tab) {
      ui.station(root, M1, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          ui.grundlagen(el, GS.inhalte[M1], ausgangslage() +
            '<section class="card"><h3>BCM und Informationssicherheit</h3>' + ui.liste([
              "Das ISMS schützt Vertraulichkeit, Integrität und Verfügbarkeit von Informationen; das BCM sichert die Fortführung zeitkritischer Geschäftsprozesse bei Ausfällen jeder Art – auch ohne IT-Bezug, etwa bei Personalausfall oder Brand.",
              "Beide nutzen dieselben Strukturen: Geschäftsprozesse, Ressourcen und Abhängigkeiten. Ein vorhandenes ISMS ist eine gute Ausgangsbasis.",
              "Grundlage hier: BSI-Standard 200-4 (Business Continuity Management)."
            ]) + "</section>" +
            '<section class="card"><h3>BCMS-Stufen in zwei Dimensionen</h3><div class="table-wrap"><table class="table"><thead><tr><th scope="col">Stufe</th><th scope="col">Methodik</th><th scope="col">Umfang der Geschäftsprozesse</th><th scope="col">Vorteil</th><th scope="col">Nachteil</th></tr></thead><tbody>' +
            STU.dimensionen.map(function (d) {
              var v = STU.vergleich.filter(function (x) { return x.stufe === d.stufe; })[0];
              return "<tr><th scope=\"row\">" + ui.esc(STU.namen[d.stufe]) + "</th><td>" + ui.esc(d.methodik) + "</td><td>" + ui.esc(d.umfang) + "</td><td>" + ui.esc(v.vorteil) + "</td><td>" + ui.esc(v.nachteil) + "</td></tr>";
            }).join("") + '</tbody></table></div><p class="quelle">BSI-Standard 200-4, Kap. 2.6 und 2.6.1 (Tabelle 2)</p></section>' +
            ui.animation("bcmsStufen") +
            '<section class="card"><h3>Welche Prozessschritte gelten in welcher Stufe?</h3><p>Die Stationen dieser App folgen dem Standard-BCMS. Im Reaktiv-BCMS entfallen einige Schritte oder werden vereinfacht; jede Station zeigt das oben unter „Gilt für“.</p>' +
            stufenUebersicht() + '<p class="quelle">Nach BSI-Standard 200-4, Abbildung 11 (BCM-Prozess Gesamtübersicht) und Kap. 2.6.2</p></section>',
            { tab: "stufen", text: "Weiter zur Übung" });
        } },
        { id: "stufen", titel: "Übung 1: BCMS-Stufe", prog: "stufen", render: function (el) {
          ui.einordnen(el, {
            key: "init.stufen", modul: M1, teilziel: "stufen",
            intro: "<h3>Übung 1: Welche Einstiegsstufe passt?</h3><p>Der Standard unterscheidet drei Stufen. Welche würdest du der jeweiligen Institution empfehlen?</p>",
            hilfsmittelTitel: "Hilfsmittel: Stufen, Vor- und Nachteile, Auswahlkriterien (Kap. 2.6.1)",
            hilfsmittel: ui.liste(STU.dimensionen.map(function (d) {
              var v = STU.vergleich.filter(function (x) { return x.stufe === d.stufe; })[0];
              return STU.namen[d.stufe] + ": Methodik " + d.methodik + ", Umfang " + d.umfang + ". Vorteil: " + v.vorteil + ". Nachteil: " + v.nachteil + ".";
            }).concat(["Ein Reaktiv-BCMS setzt nichts voraus und eignet sich für den Einstieg, sofern keine regulatorischen Anforderungen dagegensprechen. Mit Aufbau- oder Standard-BCMS einzusteigen empfiehlt sich, wenn die angekreuzten Kriterien zutreffen; Ziel ist immer das Standard-BCMS."])) +
              '<div class="table-wrap"><table class="table"><caption class="small">Gegenüberstellung der BCMS-Stufen anhand verschiedener Kriterien (Kap. 2.6.1, Tabelle 3)</caption><thead><tr><th scope="col">Kriterium</th><th scope="col">Aufbau-BCMS</th><th scope="col">Standard-BCMS</th></tr></thead><tbody>' +
              STU.kriterienTabelle.map(function (k) { return "<tr><td>" + ui.esc(k.kriterium) + "</td><td>" + ui.esc(k.A || "–") + "</td><td>" + ui.esc(k.S || "–") + "</td></tr>"; }).join("") + "</tbody></table></div>",
            optionen: [{ k: "reaktiv", label: "Reaktiv-BCMS" }, { k: "aufbau", label: "Aufbau-BCMS" }, { k: "standard", label: "Standard-BCMS" }],
            items: items(I.stufen)
          });
        } },
        { id: "vorlage", titel: "Übung 2: Entscheidungsvorlage", prog: "vorlage", render: function (el) {
          ui.einordnen(el, {
            key: "init.vorlage", modul: M1, teilziel: "vorlage",
            hilfsmittel: ["Die Verantwortung für das BCM verbleibt bei der Institutionsleitung; delegiert werden nur operative Aufgaben (Kap. 3.1).", "Abzusichernder Zeitraum: in der Praxis 14 bis 30 Tage, in der Produktion auch länger; zu kurz gewählt fallen relevante Prozesse heraus (Kap. 3.2.3).", "Geltungsbereich: Geschäftsprozesse vollständig enthalten, Grenzen klar, Einschränkungen dokumentiert und begründet (Kap. 3.3).", "BC-Beauftragte: möglichst Stabsstelle mit direktem Vorspracherecht, ausreichend Zeit, qualifizierte Vertretung; nicht in der Linie, etwa der IT (Kap. 3.5).", "Die Leitung wählt die BCMS-Stufe; der PDCA-Zyklus wird am besten am Geschäftsjahr ausgerichtet (Kap. 3.4)."],
            intro: "<h3>Übung 2: Entscheidungsvorlage für die Geschäftsführung prüfen</h3><p>Der Entwurf zur Initiierung des BCMS bei Brandtwerk liegt vor. Welche Punkte passen, welche müssen korrigiert werden?</p>",
            optionen: [{ k: "ok", label: "passt" }, { k: "korrektur", label: "korrigieren" }],
            items: items(I.vorlage)
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          el.innerHTML = '<section class="card"><h3>Entscheidungen der Geschäftsführung</h3>' + ui.liste(I.entscheidungen) + "</section>" +
            '<div class="callout ok">Diese Entscheidungen fließen in die Leitlinie BCMS ein (Station 2).</div>';
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M1), prog: "quiz" }
      ], tab);
    }
  };

  /* ---------- Station 2: Konzeption und Planung ---------- */
  var K = B.konzeption, M2 = "bcmKonzeption";
  GS.module[M2] = {
    teilziele: ["begriffe", "rollen", "leitlinie", "quiz"],
    render: function (root, tab) {
      ui.station(root, M2, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          ui.grundlagen(el, GS.inhalte[M2], '<section class="card"><h3>Störung, Notfall, Krise</h3>' + ui.liste([
            "Störung: Prozesse oder Ressourcen stehen nicht wie vorgesehen zur Verfügung; Behebung im Normalbetrieb durch die Allgemeine Aufbauorganisation (AAO).",
            "Notfall: Unterbrechung mindestens eines zeitkritischen Geschäftsprozesses, die nicht im Normalbetrieb rechtzeitig behoben werden kann; Bewältigung durch die Besondere Aufbauorganisation (BAO) mit vorhandenen Plänen.",
            "Krise: erhebliche Auswirkungen, für die keine spezifischen Pläne vorliegen oder greifen; Bewältigung durch die BAO."
          ]) + "</section>", { tab: "begriffe", text: "Weiter zur Übung" });
        } },
        { id: "begriffe", titel: "Übung 1: Eskalationsstufen", prog: "begriffe", render: function (el) {
          ui.einordnen(el, {
            key: "konzeption.begriffe", modul: M2, teilziel: "begriffe",
            hilfsmittel: ["Störung: Prozesse oder Ressourcen stehen nicht wie vorgesehen zur Verfügung; Behebung im Normalbetrieb durch die AAO.", "Notfall: Unterbrechung mindestens eines zeitkritischen Prozesses, die nicht im Normalbetrieb rechtzeitig behoben werden kann; Bewältigung durch die BAO mit vorhandenen Plänen. Er kann schon bei drohender Unterbrechung ausgerufen werden.", "Krise: erhebliche Auswirkungen, für die keine spezifischen Pläne vorliegen oder greifen; Bewältigung durch die BAO (Kap. 2.1)."],
            intro: "<h3>Übung 1: Störung, Notfall oder Krise?</h3><p>Die BC-Beauftragte testet die Begriffsdefinitionen an Ereignissen, die bei Brandtwerk denkbar sind.</p>",
            optionen: [{ k: "stoerung", label: "Störung" }, { k: "notfall", label: "Notfall" }, { k: "krise", label: "Krise" }],
            items: items(K.ereignisse)
          });
        } },
        { id: "rollen", titel: "Übung 2: Rollen", prog: "rollen", render: function (el) {
          ui.einordnen(el, {
            key: "konzeption.rollen", modul: M2, teilziel: "rollen",
            hilfsmittel: ["Geschäftsführung (Institutionsleitung): Ziele und Rahmenbedingungen, BCB benennen, Ressourcen, Leitlinie freigeben und bekannt geben.", "BC-Beauftragte: Methoden, Vorgaben und Rollen definieren, Umsetzung überwachen, Leitung und Aufsicht informieren.", "BC-Koordinierende (optional): Kontaktpersonen in den Organisationseinheiten, z. B. BIA durchführen, Geschäftsfortführungspläne erstellen.", "BAO (Stab): bewältigt Notfälle und Krisen (Kap. 4.3)."],
            intro: "<h3>Übung 2: Wer ist zuständig?</h3><p>Ordne die Aufgaben den Rollen der BC-Aufbauorganisation zu.</p>",
            optionen: [{ k: "leitung", label: "Geschäftsführung" }, { k: "bcb", label: "BC-Beauftragte" }, { k: "bck", label: "BC-Koordinierende" }, { k: "bao", label: "BAO (Stab)" }],
            items: items(K.rollen)
          });
        } },
        { id: "leitlinie", titel: "Übung 3: Leitlinie", prog: "leitlinie", render: function (el) {
          ui.einordnen(el, {
            key: "konzeption.leitlinie", modul: M2, teilziel: "leitlinie",
            hilfsmittel: ["Pflichtinhalte (Kap. 4.8.1): Motivation einschließlich rechtlicher und regulatorischer Anforderungen; Ziele; abzusichernder Zeitraum; Geltungsbereich; Gesamtverantwortung und Selbstverpflichtung der Leitung; Definition von BCM, Störung, Notfall und Krise; zentrale Rollen der Vorsorgeorganisation ohne Besetzung; Bereitstellung angemessener Ressourcen; im Aufbau- und Standard-BCMS die Anforderungen der Interessengruppen.", "Empfohlen ist ein geringer Detailgrad („Leitplanken“) – auch, weil die Leitlinie einem großen Personenkreis bekannt gegeben wird."],
            intro: "<h3>Übung 3: Gehört das in die Leitlinie BCMS?</h3><p>Die Leitlinie beschreibt nur Leitplanken und wird einem großen Personenkreis bekannt gegeben.</p>",
            optionen: [{ k: "ja", label: "gehört hinein" }, { k: "nein", label: "gehört nicht hinein" }],
            items: items(K.leitlinie)
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          el.innerHTML = '<section class="card"><h3>Gliederung der Leitlinie BCMS von Brandtwerk</h3>' + ui.liste(K.leitlinieGliederung) + "</section>" +
            '<div class="callout ok">Die Geschäftsführung prüft die Leitlinie, gibt sie frei und macht sie allen Mitarbeitenden bekannt – auch neuen. Kunden und zeitkritischen Dienstleistern kann sie ebenfalls zur Kenntnis gegeben werden.</div>';
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M2), prog: "quiz" }
      ], tab);
    }
  };

  /* ---------- Station 3: Aufbau und Befähigung der BAO ---------- */
  var A = B.bao, M3 = "bcmBao";
  function summe() { return A.reaktionszeit.reduce(function (a, x) { return a + x.stunden; }, 0); }
  function zahl(n) { return String(n).replace(".", ","); }
  GS.module[M3] = {
    teilziele: ["stab", "meldungen", "quiz"],
    render: function (root, tab) {
      ui.station(root, M3, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          ui.grundlagen(el, GS.inhalte[M3], '<section class="card"><h3>Drei Ebenen der Bewältigung</h3>' + ui.liste([
            "Strategische Ebene: legt Ziele und Prioritäten der Bewältigung fest.",
            "Taktische Ebene (Stab): analysiert die Lage, beschließt Maßnahmen und überwacht ihre Umsetzung und Wirkung.",
            "Operative Ebene (Bewältigungsteams): setzt die Maßnahmen um und meldet Erfolg und Wirkung zurück."
          ]) + "</section>", { tab: "stab", text: "Weiter zur Übung" });
        } },
        { id: "stab", titel: "Übung 1: Stab", prog: "stab", render: function (el) {
          ui.einordnen(el, {
            key: "bao.stab", modul: M3, teilziel: "stab",
            hilfsmittel: ["Kernteam: Stabsleitung und Schlüsselfunktionen (z. B. IT, Personal, Gebäude, Kommunikation, bei Produzierenden die Produktionssteuerung); wird lageunabhängig alarmiert.", "Situative Erweiterung: wird lageabhängig hinzugezogen, z. B. ISB, Recht, Finanzen, externe Fachleute.", "Stabsassistenz: entlastet den Stab organisatorisch, mindestens Protokollierung und eine weitere Person; die BCB kann hier eingebunden werden.", "Bewältigungsteams: operative Ebene, setzen Aufträge des Stabs um (Kap. 5.1)."],
            intro: "<h3>Übung 1: Wohin gehört die Rolle?</h3><p>Die BC-Beauftragte schlägt der Geschäftsführung die Rollen der BAO vor. Ordne sie zu.</p>",
            optionen: [{ k: "kernteam", label: "Kernteam" }, { k: "erweiterung", label: "situative Erweiterung" }, { k: "assistenz", label: "Stabsassistenz" }, { k: "team", label: "Bewältigungsteam" }],
            items: items(A.stab)
          });
        } },
        { id: "meldungen", titel: "Übung 2: Ereignismeldungen", prog: "meldungen", render: function (el) {
          ui.einordnen(el, {
            key: "bao.meldungen", modul: M3, teilziel: "meldungen",
            hilfsmittel: ["Störung: wird in der AAO behoben; die zentrale Entscheidungsinstanz lässt sich über den Verlauf informieren.", "Notfall oder Krise: die zentrale Entscheidungsinstanz alarmiert die BAO unverzüglich – auch bei absehbarem Ausfall oder Ereignissen ohne vorhandenen Meldeprozess wie massivem Personalausfall.", "Sofortmaßnahmen: bei Gefahr für Leib und Leben oder Gefahr im Verzug zuerst handeln – Leib und Leben gehen vor Sachwerten (Kap. 5.2, 5.3)."],
            intro: "<h3>Übung 2: Was tut die zentrale Entscheidungsinstanz?</h3><p>Bei der diensthabenden Stabsleitung gehen Meldungen ein. Entscheide über das nächste Vorgehen.</p>",
            optionen: [{ k: "info", label: "Störung – informiert bleiben" }, { k: "alarm", label: "BAO alarmieren" }, { k: "sofort", label: "zuerst Sofortmaßnahmen" }],
            items: items(A.meldungen)
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          var html = '<section class="card"><h3>Alarmierungs- und Eskalationsschema</h3><ol>' +
            A.schema.map(function (x) { return "<li>" + ui.esc(x) + "</li>"; }).join("") + "</ol></section>";
          html += '<section class="card"><h3>Stab von Brandtwerk (Rollen)</h3><div class="table-wrap"><table class="table"><thead><tr><th>Bereich</th><th>Rollen</th></tr></thead><tbody>';
          [["kernteam", "Kernteam"], ["erweiterung", "Situative Erweiterung"], ["assistenz", "Stabsassistenz"], ["team", "Bewältigungsteams"]].forEach(function (g) {
            html += "<tr><th>" + g[1] + "</th><td>" + A.stab.filter(function (r) { return r.loesung === g[0]; }).map(function (r) { return ui.esc(r.titel); }).join("; ") + "</td></tr>";
          });
          html += "</tbody></table></div></section>";
          html += '<section class="card"><h3>BAO-Reaktionszeit</h3><div class="table-wrap"><table class="table"><thead><tr><th>Phase</th><th>Stunden</th></tr></thead><tbody>';
          A.reaktionszeit.forEach(function (x) { html += "<tr><td>" + ui.esc(x.phase) + "</td><td>" + zahl(x.stunden) + "</td></tr>"; });
          html += "<tr><th>Summe (zentral festgelegt)</th><th>" + zahl(summe()) + "</th></tr></tbody></table></div>" +
            "<p>Die BAO-Reaktionszeit wird in der BIA von der maximal tolerierbaren Ausfallzeit abgezogen, um die geforderte Wiederanlaufzeit zu bestimmen; Alarmierungsübungen präzisieren den Wert.</p></section>" +
            '<div class="callout ok">Die Geschäftsführung gibt Aufbau, Besetzung und Befugnisse der BAO frei; alles wird im Notfallhandbuch dokumentiert.</div>';
          el.innerHTML = html;
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M3), prog: "quiz" }
      ], tab);
    }
  };

  /* ---------- Station 4: Business-Impact-Analyse ---------- */
  var D = B.bia, M4 = "bcmBia";
  function biaHilfsmittel() {
    return [
      "Schadenskategorien: " + D.kategorien.map(function (k, i) { return (i + 1) + " " + k; }).join(", ") + ".",
      "Untragbarkeitsniveau: ab Kategorie " + D.untragbar + " (" + D.kategorien[D.untragbar - 1] + ") ist der Schaden nicht mehr tolerierbar.",
      "MTPD: der erste Zeithorizont, in dem das Untragbarkeitsniveau erreicht wird (Festlegung im Fallbeispiel).",
      "Nicht zeitkritisch: Das Untragbarkeitsniveau wird innerhalb des abzusichernden Zeitraums (30 Tage) nicht erreicht.",
      "Bewertet wird jeweils der ungünstigste Ausfallzeitpunkt."
    ];
  }
  function stdText(h) { return h % 24 === 0 && h >= 72 ? (h / 24) + " Tage (" + h + " Std.)" : h + " Std."; }
  function profilText(p) {
    return "Schadenspotenzial: " + D.horizonte.map(function (h, i) { return h.label + " " + D.kategorien[p[i] - 1]; }).join(" · ");
  }
  GS.module[M4] = {
    teilziele: ["kritikalitaet", "rto", "ressourcen", "quiz"],
    render: function (root, tab) {
      ui.station(root, M4, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          var rz = B.bao.reaktionszeit.reduce(function (a, x) { return a + x.stunden; }, 0);
          ui.grundlagen(el, GS.inhalte[M4], '<section class="card"><h3>BIA-Parameter von Brandtwerk</h3>' + ui.liste([
            "Zeithorizonte: " + D.horizonte.map(function (h) { return h.label; }).join(", ") + " – der längste entspricht dem abzusichernden Zeitraum.",
            "Schadensszenarien: " + D.szenarien.join("; ") + ".",
            "Schadenskategorien: " + D.kategorien.map(function (k, i) { return (i + 1) + " " + k; }).join(", ") + ".",
            "Untragbarkeitsniveau: ab Kategorie " + D.untragbar + " (" + D.kategorien[D.untragbar - 1] + "). Die MTPD ist der erste Zeithorizont, in dem es erreicht wird (Festlegung im Fallbeispiel).",
            "BAO-Reaktionszeit aus Station 3: " + rz + " Stunden einschließlich Puffer."
          ]) + "</section>" + ui.animation("bia"), { tab: "kritikalitaet", text: "Weiter zur Übung" });
        } },
        { id: "kritikalitaet", titel: "Übung 1: Zeitkritikalität", prog: "kritikalitaet", render: function (el) {
          ui.einordnen(el, {
            key: "bia.kritikalitaet", modul: M4, teilziel: "kritikalitaet",
            hilfsmittel: biaHilfsmittel(),
            intro: "<h3>Übung 1: Wie lange darf der Prozess ausfallen?</h3><p>Die Prozessverantwortlichen haben das Schadenspotenzial bewertet; angegeben ist je Zeithorizont das höchste über alle Szenarien. Bestimme die MTPD oder ob der Prozess nicht zeitkritisch ist.</p>",
            optionen: [{ k: "24", label: "MTPD 24 Std." }, { k: "72", label: "MTPD 3 Tage" }, { k: "168", label: "MTPD 7 Tage" }, { k: "nein", label: "nicht zeitkritisch" }],
            items: D.prozesse.map(function (x) { return { id: x.id, kennung: x.id, titel: x.titel, meta: profilText(x.profil), text: x.text, loesung: x.loesung, begruendung: x.begruendung }; })
          });
        } },
        { id: "rto", titel: "Übung 2: RTO", prog: "rto", render: function (el) {
          ui.einordnen(el, {
            key: "bia.rto", modul: M4, teilziel: "rto",
            hilfsmittel: ["RTO = MTPD − BAO-Reaktionszeit (6 Std. einschließlich Puffer, Station 3); die RTO muss kleiner als die MTPD sein.", "Unverzichtbare Prozessabhängigkeit: Die RTO des benötigten Prozesses wird so abgestimmt, dass die RTO des abhängigen Prozesses eingehalten wird (Kap. 7.2.2).", "Umrechnung: 24 Std. = 1 Tag, 72 Std. = 3 Tage, 168 Std. = 7 Tage."],
            intro: "<h3>Übung 2: Geforderte Wiederanlaufzeit berechnen</h3><p>RTO = MTPD − BAO-Reaktionszeit (6 Stunden einschließlich Puffer). Beachte unverzichtbare Prozessabhängigkeiten.</p>",
            optionen: [{ k: "6", label: "6 Std." }, { k: "18", label: "18 Std." }, { k: "66", label: "66 Std." }, { k: "162", label: "162 Std." }, { k: "168", label: "168 Std." }],
            items: items(D.rto)
          });
        } },
        { id: "ressourcen", titel: "Übung 3: Ressourcen", prog: "ressourcen", render: function (el) {
          ui.einordnen(el, {
            key: "bia.ressourcen", modul: M4, teilziel: "ressourcen",
            hilfsmittel: ["Nur Ressourcen, die im Notbetrieb eines zeitkritischen Prozesses zwingend nötig sind, erhalten eine RTO.", "Minimalprinzip: Benötigen mehrere Prozesse dieselbe Ressource, gilt die kleinste RTO (Kap. 7.2.3).", "Ressourcen nicht zeitkritischer Prozesse werden im BCM nicht weiter betrachtet."],
            intro: "<h3>Übung 3: RTO der Ressourcen</h3><p>Prozess-RTO nach Abstimmung: GP4 18 Std., GP1 18 Std., GP2 162 Std. Welche RTO erhält die Ressource?</p>",
            optionen: [{ k: "18", label: "18 Std." }, { k: "162", label: "162 Std." }, { k: "keine", label: "nicht zeitkritisch" }],
            items: D.ressourcen.map(function (x) { return { id: x.id, kennung: x.id, titel: x.titel, meta: x.kategorie + " · benötigt von " + x.prozesse.join(", "), loesung: x.loesung, begruendung: x.begruendung }; })
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          var rtoVon = { GP4: 18, GP1: 18, GP2: 162 };
          var html = '<section class="card"><h3>Zeitkritische Geschäftsprozesse</h3></section><div class="table-wrap"><table class="table"><thead><tr><th>Prozess</th><th>MTPD</th><th>RTO</th><th>Notbetriebsniveau</th></tr></thead><tbody>';
          D.prozesse.forEach(function (p) {
            var mtpd = p.loesung === "nein" ? null : Number(p.loesung);
            html += '<tr><td><span class="id">' + p.id + "</span> " + ui.esc(p.titel) + "</td><td>" + (mtpd ? stdText(mtpd) : "nicht zeitkritisch") + "</td><td>" +
              (mtpd ? stdText(rtoVon[p.id]) + (p.id === "GP1" ? " (abgestimmt auf GP4)" : "") : "–") + "</td><td>" + ui.esc(D.notbetrieb[p.id] || "–") + "</td></tr>";
          });
          html += '</tbody></table></div><section class="card"><h3>Zeitkritische Ressourcen</h3></section><div class="table-wrap"><table class="table"><thead><tr><th>Ressource</th><th>Kategorie</th><th>RTO</th><th>RPO</th><th>benötigt von</th></tr></thead><tbody>';
          D.ressourcen.filter(function (r) { return r.loesung !== "keine"; }).forEach(function (r) {
            html += "<tr><td>" + ui.esc(r.titel) + "</td><td>" + ui.esc(r.kategorie) + "</td><td>" + r.loesung + " Std.</td><td>" + (r.rpo || "–") + "</td><td>" + r.prozesse.join(", ") + "</td></tr>";
          });
          html += '</tbody></table></div><section class="card"><h3>Single Points of Failure</h3><ul>' +
            D.spof.map(function (x) { return "<li><strong>" + ui.esc(x.art) + ":</strong> " + ui.esc(x.text) + "</li>"; }).join("") + "</ul>" +
            "<p>SPoF werden in der BCM-Risikoanalyse untersucht und in den BC-Strategien berücksichtigt.</p></section>" +
            '<div class="callout ok">Die BC-Beauftragte prüft die Ergebnisse auf Vollständigkeit, Korrektheit und Nachvollziehbarkeit; die Geschäftsführung gibt die Gesamtübersicht frei. Sie ist Grundlage für den Soll-Ist-Vergleich (Station 5).</div>';
          el.innerHTML = html;
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M4), prog: "quiz" }
      ], tab);
    }
  };

  /* ---------- Station 5: Soll-Ist-Vergleich ---------- */
  var SI = B.sollist, M5 = "bcmSollIst";
  var SI_LABEL = { ok: "erfüllt", rto: "Abweichung RTO", rpo: "Abweichung RPO", unbekannt: "Lücke: RTA unbekannt" };
  function wert(x) { return x === null ? "unbekannt" : x + " Std."; }
  GS.module[M5] = {
    teilziele: ["vergleich", "quiz"],
    render: function (root, tab) {
      ui.station(root, M5, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          ui.grundlagen(el, GS.inhalte[M5], "", { tab: "vergleich", text: "Weiter zur Übung" });
        } },
        { id: "vergleich", titel: "Übung: Soll-Ist", prog: "vergleich", render: function (el) {
          ui.einordnen(el, {
            key: "sollist.vergleich", modul: M5, teilziel: "vergleich",
            hilfsmittel: ["Erfüllt: RTA ≤ RTO bzw. tatsächlicher Datenverlust (Sicherungszyklus) ≤ RPO.", "Abweichung: RTA > RTO bzw. Sicherungszyklus > RPO.", "Ist die RTA nicht bekannt oder nicht belegt, ist die Ressource nicht nachweislich abgesichert – eine Lücke (Kap. 8.2)."],
            intro: "<h3>Übung: Reichen die vorhandenen Maßnahmen?</h3><p>Die Ressourcenzuständigen haben die tatsächlichen Werte geliefert. Vergleiche mit den Soll-Werten aus der BIA.</p>",
            optionen: [{ k: "ok", label: "erfüllt" }, { k: "rto", label: "Abweichung RTO" }, { k: "rpo", label: "Abweichung RPO" }, { k: "unbekannt", label: "Lücke: RTA unbekannt" }],
            items: SI.map(function (x) {
              return { id: x.id, kennung: x.id, titel: x.titel,
                meta: (x.art === "rpo" ? "RPO " + x.soll + " Std. · Sicherungszyklus " : "RTO " + x.soll + " Std. · RTA ") + wert(x.ist) + " · zuständig: " + x.zustaendig,
                text: "Nachweis: " + x.nachweis, loesung: x.loesung, begruendung: x.begruendung };
            })
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          var html = '<section class="card"><h3>Soll-Ist-Vergleich der zeitkritischen Ressourcen</h3></section><div class="table-wrap"><table class="table"><thead><tr>' +
            "<th>Ressource</th><th>Wert</th><th>Soll</th><th>Ist</th><th>Ergebnis</th></tr></thead><tbody>";
          SI.forEach(function (x) {
            html += "<tr><td>" + ui.esc(x.titel) + "</td><td>" + x.art.toUpperCase() + "</td><td>" + x.soll + " Std.</td><td>" + wert(x.ist) + "</td><td>" +
              (x.loesung === "ok" ? "erfüllt" : "<strong>" + SI_LABEL[x.loesung] + "</strong>") + "</td></tr>";
          });
          html += "</tbody></table></div>" +
            '<div class="callout ok">Die Geschäftsführung nimmt die zeitkritischen Prozesse und Ressourcen, die unzureichend abgesicherten Ressourcen (ERP-System, CNC-Bearbeitungszentren, Lohndienstleister) ' +
            "und die möglichen Risiken daraus zur Kenntnis und bestätigt sie. Die Lücken gehen in die BCM-Risikoanalyse und die BC-Strategien ein.</div>";
          el.innerHTML = html;
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M5), prog: "quiz" }
      ], tab);
    }
  };

  /* ---------- Station 6: BCM-Risikoanalyse ---------- */
  var RA = B.risiko, M6 = "bcmRisiko";
  var OPTION = { vermeidung: "Vermeidung", reduktion: "Reduktion", transfer: "Transfer", akzeptanz: "Akzeptanz" };
  GS.module[M6] = {
    teilziele: ["gefaehrdungen", "behandlung", "quiz"],
    render: function (root, tab) {
      ui.station(root, M6, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          ui.grundlagen(el, GS.inhalte[M6], "", { tab: "gefaehrdungen", text: "Weiter zur Übung" });
        } },
        { id: "gefaehrdungen", titel: "Übung 1: Gefährdungen", prog: "gefaehrdungen", render: function (el) {
          ui.einordnen(el, {
            key: "risiko.gefaehrdungen", modul: M6, teilziel: "gefaehrdungen",
            hilfsmittel: ["Ist ein ISMS etabliert, sind für die BCM-Risikoanalyse nur Gefährdungen relevant, die die Verfügbarkeit betreffen (Kap. 9.3).", "Die hauptsächlich betroffenen Grundwerte jeder Gefährdung stehen beim Eintrag (V = Vertraulichkeit, I = Integrität, A = Verfügbarkeit, nach BSI-Standard 200-3)."],
            intro: "<h3>Übung 1: Gehört die Gefährdung in die BCM-Risikoanalyse?</h3><p>Brandtwerk hat ein ISMS nach IT-Grundschutz. Wähle aus den elementaren Gefährdungen die für das BCM relevanten aus.</p>",
            optionen: [{ k: "ja", label: "relevant" }, { k: "nein", label: "nicht relevant" }],
            items: RA.gefaehrdungen.map(function (x) {
              var g = (GS.gefaehrdungen || []).filter(function (y) { return y.id === x.id; })[0];
              var gw = g ? g.gw.map(function (k) { return { v: "V", i: "I", a: "A" }[k]; }).join(", ") : "";
              return { id: x.id.replace(/\W/g, ""), kennung: x.id, titel: g ? g.titel : x.id, meta: "hauptsächlich betroffene Grundwerte: " + gw, loesung: x.loesung, begruendung: x.begruendung };
            })
          });
        } },
        { id: "behandlung", titel: "Übung 2: Behandlung", prog: "behandlung", render: function (el) {
          ui.einordnen(el, {
            key: "risiko.behandlung", modul: M6, teilziel: "behandlung",
            hilfsmittel: ["Vermeidung: risikobehaftete Tätigkeit nicht aufnehmen oder einstellen.", "Reduktion: Wahrscheinlichkeit oder Auswirkung senken, im BCM über BC-Strategien.", "Transfer: Folgen auf Dritte verlagern – im BCM nur bedingt geeignet, weil er den Geschäftsbetrieb nicht sichert und Pflichten bestehen bleiben.", "Akzeptanz: genau prüfen; vertretbar bei geringem Risiko mit vorhandener BC-Lösung (Kap. 9.6)."],
            intro: "<h3>Übung 2: Welche Risikobehandlung?</h3><p>Die Risiken sind eingeschätzt und bewertet. Akzeptabel sind geringe Risiken, für die eine BC-Lösung vorliegt.</p>",
            optionen: [{ k: "vermeidung", label: "Vermeidung" }, { k: "reduktion", label: "Reduktion" }, { k: "transfer", label: "Transfer" }, { k: "akzeptanz", label: "Akzeptanz" }],
            items: RA.risiken.map(function (x) { return { id: x.id, kennung: x.id, titel: x.titel, meta: "Zielobjekt: " + x.objekt, text: x.text, loesung: x.loesung, begruendung: x.begruendung }; })
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          var html = '<section class="card"><h3>Risikoübersicht</h3></section><div class="table-wrap"><table class="table"><thead><tr><th>Risiko</th><th>Zielobjekt</th><th>Behandlung</th></tr></thead><tbody>';
          RA.risiken.forEach(function (x) {
            html += '<tr><td><span class="id">' + x.id + "</span> " + ui.esc(x.titel) + "</td><td>" + ui.esc(x.objekt) + "</td><td>" + OPTION[x.loesung] + "</td></tr>";
          });
          html += "</tbody></table></div>" +
            '<div class="callout ok">Der Bericht an die Geschäftsführung fasst die Ergebnisse zusammen und weist Restrisiken ausdrücklich aus. Alle zu behandelnden Risiken gehen in die BC-Strategien ein (Station 7).</div>';
          el.innerHTML = html;
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M6), prog: "quiz" }
      ], tab);
    }
  };

  /* ---------- Station 7: BC-Strategien ---------- */
  var ST = B.strategien, M7 = "bcmStrategien";
  function zeit(h) { return h < 1 ? Math.round(h * 60) + " Min." : String(h).replace(".", ",") + " Std."; }
  function kandMeta(x) {
    var t = [];
    if (x.rto !== undefined) t.push("RTO " + zeit(x.rto) + " · RTA " + zeit(x.rta));
    if (x.rpo !== undefined) t.push("RPO " + zeit(x.rpo) + " · RPA " + zeit(x.rpa));
    if (x.kapazitaet !== undefined) t.push("Kapazität " + x.kapazitaet + " % · Notbetriebsniveau " + x.niveau + " %");
    return "Schließt Lücke " + x.luecken.join(", ") + (x.risiko ? " · Risiko " + x.risiko : "") + " · " + t.join(" · ");
  }
  GS.module[M7] = {
    teilziele: ["bewertung", "bausteine", "quiz"],
    render: function (root, tab) {
      ui.station(root, M7, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          ui.grundlagen(el, GS.inhalte[M7], '<section class="card hinweis"><h3>Offene Lücken aus Station 5</h3>' + ui.liste(B.sollist.filter(function (v) { return v.loesung !== "ok"; }).map(function (v) {
            return v.id + " " + v.titel + ": " + v.begruendung;
          })) + "</section>", { tab: "bewertung", text: "Weiter zur Übung" });
        } },
        { id: "bewertung", titel: "Übung 1: Bewertung", prog: "bewertung", render: function (el) {
          ui.einordnen(el, {
            key: "strategien.bewertung", modul: M7, teilziel: "bewertung",
            hilfsmittel: ["Geeignet nur, wenn alle Kriterien erfüllt sind (Kap. 10.2):", "– erreichbare RTA ≤ RTO und RPA ≤ RPO,", "– erreichbares Notbetriebsniveau mindestens wie in der BIA festgelegt (GP4: 60 %),", "– kein gemeinsames Restrisiko, etwa wenn Original und Ersatz denselben Bedrohungen ausgesetzt sind,", "– finanzieller Aufwand angemessen."],
            intro: "<h3>Übung 1: Taugt die Strategie?</h3><p>Die BC-Beauftragte bewertet Strategievorschläge für die Lücken nach den Kriterien aus Kap. 10.2.</p>",
            optionen: [{ k: "geeignet", label: "geeignet" }, { k: "verfehlt", label: "verfehlt RTO oder RPO" }, { k: "niveau", label: "verfehlt Notbetriebsniveau" }, { k: "restrisiko", label: "gemeinsames Restrisiko" }],
            items: ST.kandidaten.map(function (x) { return { id: x.id, kennung: x.id, titel: x.titel, meta: kandMeta(x), text: x.text, loesung: x.loesung, begruendung: x.begruendung }; })
          });
        } },
        { id: "bausteine", titel: "Übung 2: Bausteine", prog: "bausteine", render: function (el) {
          ui.einordnen(el, {
            key: "strategien.bausteine", modul: M7, teilziel: "bausteine",
            hilfsmittel: ["Vorsorgemaßnahme: senkt die Eintrittshäufigkeit eines Ausfalls (z. B. Brandschutz, Netzersatzanlage).", "BC-Lösung: ermöglicht einen Notbetrieb trotz Ausfall (z. B. Ersatzressource, Ausweichstandort, Vertrag mit Partner).", "Notfallmaßnahme: beschreibt, wie im Notfall mit der BC-Lösung gearbeitet wird; dokumentiert in GFP oder WAP (Kap. 10.1)."],
            intro: "<h3>Übung 2: Woraus besteht die Strategie?</h3><p>Ordne die Bestandteile zu.</p>",
            optionen: [{ k: "vorsorge", label: "Vorsorgemaßnahme" }, { k: "loesung", label: "BC-Lösung" }, { k: "notfall", label: "Notfallmaßnahme" }],
            items: items(ST.bausteine)
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          var html = '<section class="card"><h3>Von der Geschäftsführung ausgewählte BC-Strategien</h3>' + ui.liste(ST.auswahl) + "</section>";
          html += '<section class="card"><h3>Lücken nach Umsetzung</h3></section><div class="table-wrap"><table class="table"><thead><tr><th>Lücke</th><th>Soll</th><th>Ist bisher</th><th>Ist mit Strategie</th></tr></thead><tbody>';
          B.sollist.filter(function (v) { return v.loesung !== "ok"; }).forEach(function (v) {
            var k = ST.kandidaten.filter(function (x) { return x.loesung === "geeignet" && x.luecken.indexOf(v.id) >= 0; })[0];
            var neu = k ? (v.art === "rpo" ? k.rpa : k.rta) : null;
            html += '<tr><td><span class="id">' + v.id + "</span> " + ui.esc(v.titel) + "</td><td>" + zeit(v.soll) + "</td><td>" + (v.ist === null ? "unbekannt" : zeit(v.ist)) +
              "</td><td>" + (k ? zeit(neu) + " (" + k.id + ")" : "–") + "</td></tr>";
          });
          html += "</tbody></table></div>" + '<div class="callout ok">Die dokumentierte Auswahl ist der Auftrag an die BC-Beauftragte, die Umsetzung zu planen. Die Notfallmaßnahmen gehen in GFP und WAP ein (Station 8).</div>';
          el.innerHTML = html;
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M7), prog: "quiz" }
      ], tab);
    }
  };

  /* ---------- Station 8: Geschäftsfortführungs- und Wiederanlaufpläne ---------- */
  var PL = B.plaene, M8 = "bcmPlaene";
  GS.module[M8] = {
    teilziele: ["zuordnung", "inhalte", "quiz"],
    render: function (root, tab) {
      ui.station(root, M8, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          ui.grundlagen(el, GS.inhalte[M8], '<section class="card"><h3>Drei Plantypen</h3>' + ui.liste([
            "Geschäftsfortführungsplan (GFP): Prozessebene – wie arbeitet die Organisationseinheit im Notbetrieb weiter?",
            "Wiederanlaufplan (WAP): Ressourcenebene – wie wird die Ressource innerhalb der RTO auf Notbetriebsniveau gebracht?",
            "Wiederherstellung: zurück zum Normalbetrieb, gegebenenfalls in verbessertem Zustand; vorab nicht zwingend zu planen."
          ]) + "</section>", { tab: "zuordnung", text: "Weiter zur Übung" });
        } },
        { id: "zuordnung", titel: "Übung 1: Plantyp", prog: "zuordnung", render: function (el) {
          ui.einordnen(el, {
            key: "plaene.zuordnung", modul: M8, teilziel: "zuordnung",
            hilfsmittel: ["Geschäftsfortführungsplan (GFP): Prozessebene – wie die Organisationseinheit im Notbetrieb weiterarbeitet.", "Wiederanlaufplan (WAP): Ressourcenebene – wie die Ressource innerhalb der RTO auf Notbetriebsniveau gebracht wird.", "Wiederherstellung: Rückkehr zum Normalbetrieb, ggf. in verbessertem Zustand (Kap. 11, 12)."],
            intro: "<h3>Übung 1: In welchen Plan gehört die Maßnahme?</h3>",
            optionen: [{ k: "gfp", label: "Geschäftsfortführungsplan" }, { k: "wap", label: "Wiederanlaufplan" }, { k: "wiederherstellung", label: "Wiederherstellung" }],
            items: items(PL.zuordnung)
          });
        } },
        { id: "inhalte", titel: "Übung 2: Inhalt eines GFP", prog: "inhalte", render: function (el) {
          ui.einordnen(el, {
            key: "plaene.inhalte", modul: M8, teilziel: "inhalte",
            hilfsmittel: ["Pflichtaspekte der GFP-Vorlage (Kap. 11.1.2): Geltungsbereich und Zielstellung; Aktivierung, Rechte und Pflichten, Melde- und Berichtspflichten; zeitkritische Prozesse mit MTPD und RTO; Abhängigkeiten zwischen zeitkritischen Prozessen; zeitkritische Ressourcen mit RTO, RTA, RPO und RPA; Notfallmaßnahmen je möglichem Ressourcenausfall; interne und externe Kontakte.", "Vorhandene Dokumente werden referenziert (Abschnitt, Ablageort), nicht kopiert."],
            intro: "<h3>Übung 2: Gehört das in den GFP „Fertigung und Versand“?</h3><p>Die BC-Beauftragte prüft den Entwurf gegen die Vorlage nach Kap. 11.1.2.</p>",
            optionen: [{ k: "ja", label: "gehört hinein" }, { k: "nein", label: "gehört nicht hinein" }],
            items: items(PL.inhalte)
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          var html = '<section class="card"><h3>Planlandkarte von Brandtwerk</h3></section><div class="table-wrap"><table class="table"><thead><tr><th>Plan</th><th>Gegenstand</th><th>Bezug</th><th>Freigabe</th></tr></thead><tbody>';
          PL.landkarte.forEach(function (x) {
            html += "<tr><td>" + x.art + "</td><td>" + ui.esc(x.name) + "</td><td>" + ui.esc(x.bezug) + "</td><td>" + ui.esc(x.freigabe) + "</td></tr>";
          });
          html += "</tbody></table></div>" +
            '<div class="callout ok">Die BC-Beauftragte sichert alle Pläne formal (Vollständigkeit, Plausibilität, Aktualität), legt sie zentral und auch ohne IT erreichbar ab und informiert die Geschäftsführung. Ob die Maßnahmen wirken, zeigen erst die Übungen (Station 9).</div>';
          el.innerHTML = html;
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M8), prog: "quiz" }
      ], tab);
    }
  };

  /* ---------- Station 9: Üben und Testen ---------- */
  var UE = B.ueben, M9 = "bcmUeben";
  GS.module[M9] = {
    teilziele: ["uebungsart", "quiz"],
    render: function (root, tab) {
      ui.station(root, M9, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          ui.grundlagen(el, GS.inhalte[M9], '<section class="card"><h3>Übungsarten</h3>' + ui.liste([
            "Planbesprechung: Pläne mit den Anwendenden theoretisch anhand eines Szenarios durchspielen.",
            "Stabsübung: Zusammenarbeit und Methoden der Stabsarbeit im geschützten Raum üben.",
            "Stabsrahmenübung: Stabsübung plus weitere Teams; die Außenwelt wird simuliert.",
            "Alarmierungsübung: Alarmierungswege und Erreichbarkeit prüfen, möglichst unangekündigt.",
            "Funktionstest: einzelne Ressourcen oder BC-Lösungen mit messbarem Ergebnis prüfen."
          ]) + "</section>", { tab: "uebungsart", text: "Weiter zur Übung" });
        } },
        { id: "uebungsart", titel: "Übung: Übungsart", prog: "uebungsart", render: function (el) {
          ui.einordnen(el, {
            key: "ueben.uebungsart", modul: M9, teilziel: "uebungsart",
            hilfsmittel: ["Planbesprechung: Pläne mit den Anwendenden theoretisch anhand eines Szenarios durchspielen.", "Stabsübung: Stabsarbeit im geschützten Raum, ohne Externe.", "Stabsrahmenübung: Stabsübung plus weitere Teams; die Außenwelt wird simuliert.", "Alarmierungsübung: Alarmierungswege und Erreichbarkeit prüfen, möglichst unangekündigt.", "Funktionstest: einzelne Ressource oder BC-Lösung mit messbarem Ergebnis prüfen (Kap. 13)."],
            intro: "<h3>Übung: Welche Übungsart passt zum Ziel?</h3><p>Die BC-Beauftragte plant das erste Übungsjahr nach dem Aufbau des BCMS.</p>",
            optionen: [{ k: "planbesprechung", label: "Planbesprechung" }, { k: "stabsuebung", label: "Stabsübung" }, { k: "stabsrahmen", label: "Stabsrahmenübung" },
              { k: "alarmierung", label: "Alarmierungsübung" }, { k: "funktionstest", label: "Funktionstest" }],
            items: items(UE.ziele)
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          var html = '<section class="card"><h3>Jahresübungsplan von Brandtwerk</h3></section><div class="table-wrap"><table class="table"><thead><tr><th>Quartal</th><th>Übungsart</th><th>Gegenstand</th><th>Nachweis</th></tr></thead><tbody>';
          UE.jahresplan.forEach(function (x) { html += "<tr><td>" + x.quartal + "</td><td>" + ui.esc(x.art) + "</td><td>" + ui.esc(x.gegenstand) + "</td><td>" + ui.esc(x.nachweis) + "</td></tr>"; });
          html += "</tbody></table></div>" + '<div class="callout ok">Jede Übung wird ausgewertet; Korrekturbedarfe und Verbesserungsmöglichkeiten gehen in den BCM-Maßnahmenplan (Station 10). Gemessene RTA ersetzen die Schätzungen im Soll-Ist-Vergleich.</div>';
          el.innerHTML = html;
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M9), prog: "quiz" }
      ], tab);
    }
  };

  /* ---------- Station 10: Leistungsüberprüfung und Verbesserung ---------- */
  var VB = B.verbesserung, M10 = "bcmVerbesserung";
  GS.module[M10] = {
    teilziele: ["bericht", "befunde", "quiz"],
    render: function (root, tab) {
      ui.station(root, M10, [
        { id: "grundlagen", titel: "Grundlagen", render: function (el) {
          var gesamt = B.sollist.length, vorher = B.sollist.filter(function (v) { return v.loesung === "ok"; }).length;
          var nachher = B.sollist.filter(function (v) { return v.loesung === "ok" || B.strategien.kandidaten.some(function (k) { return k.loesung === "geeignet" && k.luecken.indexOf(v.id) >= 0; }); }).length;
          ui.grundlagen(el, GS.inhalte[M10], '<section class="card hinweis"><h3>Kennzahl im Fallbeispiel</h3><p>Abdeckungsgrad der Soll-Ist-Werte mit Ist ≤ Soll: vor den BC-Strategien ' + vorher + " von " + gesamt +
            ", nach ihrer Umsetzung " + nachher + " von " + gesamt + ". Funktionstests müssen die neuen Werte noch belegen.</p></section>", { tab: "bericht", text: "Weiter zur Übung" });
        } },
        { id: "bericht", titel: "Übung 1: Managementbewertung", prog: "bericht", render: function (el) {
          ui.einordnen(el, {
            key: "verbesserung.bericht", modul: M10, teilziel: "bericht",
            hilfsmittel: ["Zu berücksichtigen sind u. a. (Kap. 14.4): Status von Maßnahmen und Leitungsentscheidungen; Veränderungen des Umfelds; Abweichungen, Trends und Erkenntnisse aus Leistungsüberprüfungen; Rückmeldungen von Interessengruppen; Angemessenheit von Leitlinie und Zielen; Verfahren und Ressourcen; Ergebnisse von BIA und BCM-Risikoanalyse; Ergebnisse der Dokumentenüberprüfung; unzureichend abgesicherte Risiken; Erkenntnisse aus Störungen und Notfällen; Chancen zur Verbesserung.", "Der Bericht ist zielgruppengerecht aufbereitet – Arbeitsunterlagen und Detailprotokolle gehören nicht hinein."],
            intro: "<h3>Übung 1: Was gehört in den Bericht zur Managementbewertung?</h3><p>Nach dem ersten Jahr berichtet die BC-Beauftragte der Geschäftsführung.</p>",
            optionen: [{ k: "ja", label: "gehört hinein" }, { k: "nein", label: "gehört nicht hinein" }],
            items: items(VB.bericht)
          });
        } },
        { id: "befunde", titel: "Übung 2: Korrektur oder Verbesserung", prog: "befunde", render: function (el) {
          ui.einordnen(el, {
            key: "verbesserung.befunde", modul: M10, teilziel: "befunde",
            hilfsmittel: ["Korrekturbedarf: Mangel oder Abweichung von einer Vorgabe, die behoben werden muss; Ursache untersuchen, ähnliche Fälle prüfen.", "Verbesserungsmöglichkeit: keine Abweichung, sondern eine Chance, das BCMS wirksamer oder effizienter zu machen (Kap. 14.3, 15.2)."],
            intro: "<h3>Übung 2: Korrekturbedarf oder Verbesserungsmöglichkeit?</h3><p>Aus Übungen, Revision und Rückmeldungen liegen Befunde vor.</p>",
            optionen: [{ k: "korrektur", label: "Korrekturbedarf" }, { k: "verbesserung", label: "Verbesserungsmöglichkeit" }],
            items: items(VB.befunde)
          });
        } },
        { id: "ergebnis", titel: "Ergebnis", render: function (el) {
          var html = '<section class="card"><h3>BCM-Maßnahmenplan</h3></section><div class="table-wrap"><table class="table"><thead><tr><th>Kennung</th><th>Bedarf</th><th>Ursache</th><th>Maßnahme</th><th>Zuständig</th><th>Termin</th><th>Priorität</th></tr></thead><tbody>';
          VB.massnahmen.forEach(function (m) {
            html += '<tr><td class="id">' + m.id + "</td><td>" + ui.esc(m.bedarf) + "</td><td>" + ui.esc(m.ursache) + "</td><td>" + ui.esc(m.massnahme) + "</td><td>" + ui.esc(m.zustaendig) + "</td><td>" + m.termin + "</td><td>" + m.prio + "</td></tr>";
          });
          html += "</tbody></table></div>" +
            '<div class="callout ok">Der nächste Zyklus beginnt: Die Leitung prüft Ziele und Geltungsbereich, die BIA wird mit der neuen BAO-Reaktionszeit aktualisiert, und Funktionstests belegen die RTA der umgesetzten Strategien.</div>';
          el.innerHTML = html;
        } },
        { id: "quiz", titel: "Quiz", render: ui.quizTab(M10), prog: "quiz" }
      ], tab);
    }
  };
})();
