/* Rahmenschritte der Standard-Absicherung: Stationen 1–3 (Kap. 3–5) sowie 9–10 (Kap. 9–10) */
window.GS = window.GS || {};
GS.module = GS.module || {};

(function () {
  var ui = GS.ui, R = GS.rahmen;

  function station(M, tabs, teilziele) {
    GS.module[M] = { render: function (root, tab) { ui.station(root, M, tabs, tab); }, teilziele: teilziele };
  }
  function items(arr) {
    return arr.map(function (x) { return { id: x.id, kennung: x.kennung || x.id, titel: x.titel, meta: x.meta, text: x.text, loesung: x.loesung, begruendung: x.begruendung }; });
  }
  function tabelle(kopf, zeilen) {
    return '<div class="table-wrap"><table class="table"><thead><tr>' + kopf.map(function (k) { return "<th>" + ui.esc(k) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      zeilen.map(function (z) { return "<tr>" + z.map(function (c) { return "<td>" + ui.esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
  }

  /* ---------- Station 1: Initiierung ---------- */
  station("initiierung", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.initiierung, null, { tab: "leitlinie", text: "Weiter zur Übung" });
    } },
    { id: "leitlinie", titel: "Übung 1: Leitlinie", prog: "leitlinie", render: function (el) {
      ui.einordnen(el, {
        key: "init.leitlinie", modul: "initiierung", teilziel: "leitlinie",
        hilfsmittel: ["Mindestinhalte der Leitlinie nach BSI-Standard 200-2: Stellenwert der Informationssicherheit und Bedeutung der wesentlichen Informationen, Prozesse und IT; Bezug der Sicherheitsziele zu den Geschäftszielen; Sicherheitsziele und Kernelemente der Sicherheitsstrategie; Zusage der Leitung zur Durchsetzung und Aussagen zur Erfolgskontrolle; Organisationsstruktur für den Sicherheitsprozess.", "Empfohlene Ergänzungen: Motivation durch wichtige Gefährdungen und gesetzliche Regelungen, Hinweise auf Schulung und Sensibilisierung.", "Die Leitlinie ist ein kurzes Strategiepapier – technische Einzelheiten und Regeln für einzelne Themen gehören in Richtlinien oder die Betriebsdokumentation."],
        intro: "<h3>Übung 1: Was gehört in die Leitlinie?</h3><p>Die Geschäftsführung von Brandtwerk lässt einen Entwurf der Leitlinie erstellen. Ordne die Inhalte zu: Mindestinhalt, sinnvolle Ergänzung oder gehört nicht in die Leitlinie.</p>",
        optionen: [{ k: "muss", label: "Mindestinhalt" }, { k: "kann", label: "sinnvolle Ergänzung" }, { k: "nicht", label: "gehört nicht hinein" }],
        items: items(R.leitlinie)
      });
    } },
    { id: "aufgaben", titel: "Übung 2: Wer macht was?", prog: "aufgaben", render: function (el) {
      ui.einordnen(el, {
        key: "init.aufgaben", modul: "initiierung", teilziel: "aufgaben",
        hilfsmittel: ["Leitungsebene: trägt die Gesamtverantwortung, gibt Ziele und Sicherheitsniveau vor, entscheidet über Vorgehensweise und Geltungsbereich, stellt Ressourcen bereit, setzt die Leitlinie in Kraft.", "Verantwortlicher für Informationssicherheit bzw. ISB: bereitet vor und setzt operativ um – Rahmenbedingungen ermitteln, Ersterfassung erstellen, Entscheidungsvorlagen erarbeiten."],
        intro: "<h3>Übung 2: Leitung oder Verantwortlicher für Informationssicherheit?</h3><p>Zu Beginn gibt es noch keine Sicherheitsorganisation, aber einen benannten Verantwortlichen. Wer übernimmt welche Aufgabe?</p>",
        optionen: [{ k: "leitung", label: "Leitungsebene" }, { k: "isb", label: "Verantwortlicher / ISB" }],
        items: items(R.initiierungAufgaben)
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      var u = GS.fallbeispiel.unternehmen;
      el.innerHTML = '<section class="card"><h3>Leitlinie zur Informationssicherheit der Brandtwerk Hydraulik GmbH (Kurzfassung)</h3>' +
        tabelle(["Abschnitt", "Inhalt"], [
          ["Stellenwert", "Kundendaten, Konstruktionsunterlagen und eine verlässliche Auftragsabwicklung sind die Grundlage des Geschäfts."],
          ["Geltungsbereich", u.geltungsbereich],
          ["Sicherheitsziele", "Vertraulichkeit von Konstruktions- und Personaldaten, korrekte Auftrags- und Abrechnungsdaten, Auftragsannahme auch bei IT-Störungen."],
          ["Strategie", "Aufbau eines ISMS nach IT-Grundschutz; Einstieg mit der Basis-Absicherung, Kern-Absicherung für die Kronjuwelen, Ziel Standard-Absicherung."],
          ["Organisation", "ISB als Stabsstelle der Geschäftsführung mit direktem Vortragsrecht; IS-Management-Team aus ISB, IT-Leitung, Datenschutz und Personalleitung."],
          ["Zusage und Erfolgskontrolle", "Die Geschäftsführung setzt die Leitlinie durch und bewertet den Sicherheitsprozess jährlich."]
        ]) + '<p class="muted small">Verabschiedet von der Geschäftsführung, allen Beschäftigten bekannt gegeben; Überprüfung alle zwei Jahre oder bei wesentlichen Änderungen.</p></section>';
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("initiierung"), prog: "quiz" }
  ], ["leitlinie", "aufgaben", "quiz"]);

  /* ---------- Station 2: Organisation ---------- */
  station("organisation", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.organisation, null, { tab: "isb", text: "Weiter zur Übung" });
    } },
    { id: "isb", titel: "Übung 1: ISB besetzen", prog: "isb", render: function (el) {
      ui.einordnen(el, {
        key: "org.isb", modul: "organisation", teilziel: "isb",
        hilfsmittel: ["Der ISB sollte direkt der Leitungsebene zugeordnet sein (Stabsstelle) und ein direktes Vortragsrecht haben.", "Interessenkonflikte vermeiden: Wer selbst administriert oder die IT leitet, kontrolliert sich selbst; eine Verortung in der IT-Abteilung wird nicht empfohlen.", "Ausreichende zeitliche Ressourcen und Qualifikation (Weiterbildung) sind sicherzustellen.", "Personalunion mit dem Datenschutz ist möglich, wenn Schnittstellen, Berichtswege und Ressourcen geregelt sind."],
        intro: "<h3>Übung 1: Wer eignet sich als ISB?</h3><p>Die Geschäftsführung prüft mehrere Besetzungsvarianten. Achte auf Unabhängigkeit, Interessenkonflikte, Ressourcen und Qualifikation.</p>",
        optionen: [{ k: "geeignet", label: "geeignet" }, { k: "ungeeignet", label: "ungeeignet" }],
        items: items(R.isbKandidaten)
      });
    } },
    { id: "rollen", titel: "Übung 2: Rollen", prog: "rollen", render: function (el) {
      ui.einordnen(el, {
        key: "org.rollen", modul: "organisation", teilziel: "rollen",
        hilfsmittel: ["Leitungsebene: Gesamtverantwortung, Entscheidungen über Ressourcen, Restrisiken und Freigaben.", "ISB: steuert den Sicherheitsprozess, erstellt Konzepte, untersucht Sicherheitsvorfälle, stößt Maßnahmen an und prüft sie, berichtet an die Leitung.", "Datenschutzbeauftragte: überwacht die Einhaltung des Datenschutzrechts."],
        intro: "<h3>Übung 2: Welche Rolle ist zuständig?</h3>",
        optionen: [{ k: "leitung", label: "Leitungsebene" }, { k: "isb", label: "ISB" }, { k: "dsb", label: "Datenschutzbeauftragte" }],
        items: items(R.rollenAufgaben)
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      el.innerHTML = '<section class="card"><h3>Sicherheitsorganisation bei Brandtwerk</h3>' +
        tabelle(["Rolle", "Besetzung", "Aufgaben"], [
          ["Geschäftsführung", "Geschäftsführer", "Gesamtverantwortung, Ressourcen, Freigaben, Risikoübernahme"],
          ["ISB", "Mitarbeiter aus dem Qualitätsmanagement, Stabsstelle, ein Fünftel der Arbeitszeit", "Sicherheitsprozess steuern, Konzepte koordinieren, berichten, Vorfälle untersuchen"],
          ["Vertretung des ISB", "Datenschutzbeauftragte", "Vertretung bei Abwesenheit, Schnittstelle Datenschutz"],
          ["IS-Management-Team", "ISB, IT-Leitung, Datenschutzbeauftragte, Personalleitung", "Abstimmung und Umsetzung, Treffen einmal im Quartal"]
        ]) + "</section>" +
        '<div class="callout ok">Für ein Unternehmen mit 180 Beschäftigten genügt ein kleines Team. Ein IS-Koordinierungsausschuss ist ohnehin keine Dauereinrichtung, sondern wird bei Bedarf einberufen, etwa für größere Projekte wie die Kern-Absicherung.</div>';
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("organisation"), prog: "quiz" }
  ], ["isb", "rollen", "quiz"]);

  /* ---------- Station 3: Dokumentation ---------- */
  station("dokumentation", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.dokumentation, null, { tab: "klassifikation", text: "Weiter zur Übung" });
    } },
    { id: "klassifikation", titel: "Übung 1: Klassifizieren", prog: "klassifikation", render: function (el) {
      ui.einordnen(el, {
        key: "dok.klassifikation", modul: "dokumentation", teilziel: "klassifikation",
        hilfsmittel: ["offen: zur Veröffentlichung bestimmt.", "intern: für alle Beschäftigten; ein Bekanntwerden außerhalb richtet kaum Schaden an.", "vertraulich: nur für einen festgelegten Personenkreis oder bestimmte Empfänger; ein Bekanntwerden schadet erheblich.", "streng vertraulich: nur für namentlich Berechtigte; ein Bekanntwerden kann die Existenz gefährden (etwa die Kronjuwelen).", "(Stufenschema des Fallbeispiels; jede Institution legt ihr eigenes fest.)"],
        intro: "<h3>Übung 1: Vertraulichkeit einstufen</h3><p>Brandtwerk nutzt vier Stufen. Ordne die Informationen ein.</p>",
        optionen: [{ k: "offen", label: "offen" }, { k: "intern", label: "intern" }, { k: "vertraulich", label: "vertraulich" }, { k: "streng", label: "streng vertraulich" }],
        items: items(R.klassifikation)
      });
    } },
    { id: "bericht", titel: "Übung 2: Managementbericht", prog: "bericht", render: function (el) {
      ui.einordnen(el, {
        key: "dok.bericht", modul: "dokumentation", teilziel: "bericht",
        hilfsmittel: ["Der Managementbericht ist kurz und entscheidungsorientiert: Status und Umsetzungsgrad, wesentliche Risiken mit Entscheidungsbedarf, Sicherheitsvorfälle, Ergebnisse von Audits, Fortschritt beim Abbau von Defiziten.", "Technische Einzelheiten und Rohdaten gehören in die technische Dokumentation; im Bericht erscheinen sie höchstens verdichtet, etwa als Kennzahl."],
        intro: "<h3>Übung 2: Was gehört in den Bericht an die Geschäftsführung?</h3><p>Der ISB bereitet den Quartalsbericht vor.</p>",
        optionen: [{ k: "bericht", label: "Managementbericht" }, { k: "technik", label: "technische Dokumentation" }],
        items: items(R.bericht)
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      el.innerHTML = '<section class="card"><h3>Klassifikationsschema (Vertraulichkeit)</h3>' +
        tabelle(["Stufe", "Bedeutung", "Beispiel"], [
          ["offen", "zur Veröffentlichung bestimmt", "Produktkatalog"],
          ["intern", "nur für Beschäftigte", "Telefonverzeichnis"],
          ["vertraulich", "nur für einen festgelegten Personenkreis", "Gehaltsdaten, Kundenangebote"],
          ["streng vertraulich", "Kronjuwelen, nur namentlich Berechtigte", "Konstruktionsbestand, Kalkulationsgrundlagen"]
        ]) + "</section>" +
        '<section class="card"><h3>Gliederung des Managementberichts</h3>' + ui.liste([
          "Umsetzungsgrad und Trend",
          "Sicherheitsvorfälle und Konsequenzen",
          "Ergebnisse von Audits und Prüfungen",
          "Abbau von Defiziten und Risiken (Risikobehandlungsplan)",
          "Entscheidungsbedarf mit Optionen und Kosten"
        ]) + "</section>";
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("dokumentation"), prog: "quiz" }
  ], ["klassifikation", "bericht", "quiz"]);

  /* ---------- Station 9: Umsetzung ---------- */
  station("umsetzung", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.umsetzung, null, { tab: "reihenfolge", text: "Weiter zur Übung" });
    } },
    { id: "reihenfolge", titel: "Übung: Reihenfolge", prog: "reihenfolge", render: function (el) {
      ui.einordnen(el, {
        key: "ums.reihenfolge", modul: "umsetzung", teilziel: "reihenfolge",
        hilfsmittel: ["1. Maßnahmen aus Basis-Anforderungen werden zuerst umgesetzt.", "2. Danach folgen Maßnahmen aus Standard-Anforderungen.", "3. Zusätzliche Maßnahmen für erhöhten Schutzbedarf (etwa aus der Risikoanalyse) werden anschließend angepasst und realisiert."],
        intro: "<h3>Übung: In welcher Welle wird umgesetzt?</h3><p>Ordne Defizite und Maßnahmen aus den Stationen 7 und 8 der Umsetzungswelle zu, die BSI-Standard 200-2 grundsätzlich vorsieht.</p>",
        optionen: [{ k: "basis", label: "1. Basis" }, { k: "standard", label: "2. Standard" }, { k: "zusaetzlich", label: "3. zusätzliche Maßnahmen" }],
        items: R.umsetzung.map(function (x) { return { id: x.id, kennung: x.id, titel: x.titel, meta: x.meta, loesung: x.loesung, begruendung: R.umsetzungHinweis[x.loesung] }; })
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      el.innerHTML = '<section class="card"><h3>Realisierungsplan (Auszug)</h3><p>Die Geschäftsführung hat das Budget freigegeben. Die elektronische Zutrittskontrolle folgt im dritten Quartal; ' +
        "für die Zeit bis dahin trägt sie das Restrisiko schriftlich.</p></section>" +
        tabelle(["Maßnahme", "Anforderungen", "Verantwortlich", "Termin", "Aufwand"], R.plan.map(function (p) { return [p.massnahme, p.anforderungen, p.verantwortlich, p.termin, p.aufwand]; })) +
        '<div class="callout ok">Realisierungsbegleitend: Die Vorfallrichtlinie wird allen Beschäftigten in einer kurzen Schulung vorgestellt, bevor sie in Kraft tritt.</div>';
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("umsetzung"), prog: "quiz" }
  ], ["reihenfolge", "quiz"]);

  /* ---------- Station 10: Aufrechterhaltung ---------- */
  station("aufrechterhaltung", [
    { id: "grundlagen", titel: "Grundlagen", render: function (el) {
      ui.grundlagen(el, GS.inhalte.aufrechterhaltung, null, { tab: "pruefung", text: "Weiter zur Übung" });
    } },
    { id: "pruefung", titel: "Übung: Kennzahlen und Prüfungen", prog: "pruefung", render: function (el) {
      ui.einordnen(el, {
        key: "auf.pruefung", modul: "aufrechterhaltung", teilziel: "pruefung",
        hilfsmittel: ["Gute Kennzahlen sind messbar, aussagekräftig für die Zielerreichung und möglichst automatisiert erhebbar.", "Prüfmethoden sind z. B. Tests und Übungen, interne und externe Audits, Revisionen.", "Prüfungen sollen nicht von denen durchgeführt werden, die die Vorgaben selbst entwickelt haben."],
        intro: "<h3>Übung: Taugt das als Kennzahl oder Prüfmethode?</h3><p>Der ISB stellt die Messung für die jährliche Managementbewertung zusammen.</p>",
        optionen: [{ k: "geeignet", label: "geeignet" }, { k: "ungeeignet", label: "ungeeignet" }],
        items: items(R.pruefung)
      });
    } },
    { id: "ergebnis", titel: "Ergebnis", render: function (el) {
      el.innerHTML = '<section class="card"><h3>Messplan für die Managementbewertung</h3>' +
        tabelle(["Was", "Wer", "Wann"], [
          ["Anteil der Clients mit aktuellem Virenschutz", "Administration", "monatlich, automatisch"],
          ["Zeit bis zur Installation kritischer Patches", "IT-Leitung", "monatlich"],
          ["Ergebnis der Wiederherstellungstests", "Administration", "halbjährlich"],
          ["Sicherheitsvorfälle nach Art und Auswirkung", "ISB", "quartalsweise"],
          ["Internes Audit eines Themas pro Jahr, durch eine nicht beteiligte Person", "Qualitätsmanagement", "jährlich"],
          ["Reifegrad des ISMS", "ISB", "jährlich, vor der Managementbewertung"]
        ]) + "</section>" +
        '<div class="callout ok">Die Ergebnisse fließen in die Managementbewertung; Beschlüsse werden dokumentiert und als Verbesserungen in Konzept und Realisierungsplan übernommen – der Kreislauf beginnt von vorn.</div>';
    } },
    { id: "quiz", titel: "Quiz", render: ui.quizTab("aufrechterhaltung"), prog: "quiz" }
  ], ["pruefung", "quiz"]);
})();
