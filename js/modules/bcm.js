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
            ]) + "</section>", { tab: "stufen", text: "Weiter zur Übung" });
        } },
        { id: "stufen", titel: "Übung 1: BCMS-Stufe", prog: "stufen", render: function (el) {
          ui.einordnen(el, {
            key: "init.stufen", modul: M1, teilziel: "stufen",
            intro: "<h3>Übung 1: Welche Einstiegsstufe passt?</h3><p>Der Standard unterscheidet drei Stufen. Welche würdest du der jeweiligen Institution empfehlen?</p>" + ui.liste([
              "Reaktiv-BCMS: schnelle Fähigkeit zur Notfallbewältigung mit vorhandenen Mitteln, Lücken in der Absicherung",
              "Aufbau-BCMS: schrittweiser, ressourcenschonender Aufbau mit eingeschränktem GP-Umfang",
              "Standard-BCMS: vollständige Absicherung aller Geschäftsprozesse im Geltungsbereich, höherer Ressourcenbedarf"
            ]),
            optionen: [{ k: "reaktiv", label: "Reaktiv-BCMS" }, { k: "aufbau", label: "Aufbau-BCMS" }, { k: "standard", label: "Standard-BCMS" }],
            items: items(I.stufen)
          });
        } },
        { id: "vorlage", titel: "Übung 2: Entscheidungsvorlage", prog: "vorlage", render: function (el) {
          ui.einordnen(el, {
            key: "init.vorlage", modul: M1, teilziel: "vorlage",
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
            intro: "<h3>Übung 1: Störung, Notfall oder Krise?</h3><p>Die BC-Beauftragte testet die Begriffsdefinitionen an Ereignissen, die bei Brandtwerk denkbar sind.</p>",
            optionen: [{ k: "stoerung", label: "Störung" }, { k: "notfall", label: "Notfall" }, { k: "krise", label: "Krise" }],
            items: items(K.ereignisse)
          });
        } },
        { id: "rollen", titel: "Übung 2: Rollen", prog: "rollen", render: function (el) {
          ui.einordnen(el, {
            key: "konzeption.rollen", modul: M2, teilziel: "rollen",
            intro: "<h3>Übung 2: Wer ist zuständig?</h3><p>Ordne die Aufgaben den Rollen der BC-Aufbauorganisation zu.</p>",
            optionen: [{ k: "leitung", label: "Geschäftsführung" }, { k: "bcb", label: "BC-Beauftragte" }, { k: "bck", label: "BC-Koordinierende" }, { k: "bao", label: "BAO (Stab)" }],
            items: items(K.rollen)
          });
        } },
        { id: "leitlinie", titel: "Übung 3: Leitlinie", prog: "leitlinie", render: function (el) {
          ui.einordnen(el, {
            key: "konzeption.leitlinie", modul: M2, teilziel: "leitlinie",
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
})();
