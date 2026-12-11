#!/usr/bin/env node
/*
 * Erzeugt data/changelog.js aus CHANGELOG.md, damit die App die Änderungen
 * ohne fetch() (auch über file://) unter #/aenderungen anzeigen kann.
 *
 * Aufruf:  node tools/changelog.js            schreibt data/changelog.js
 *          node tools/changelog.js --pruefen  bricht ab, wenn data/changelog.js veraltet ist
 * Die Datenprüfung (tools/check-data.js) führt die Prüfung ebenfalls aus.
 *
 * Unterstützt: "## [x.y.z] – Datum", "### Abschnitt", "- Punkt", "  - Unterpunkt",
 * Fortsetzungszeilen. Inline-Formatierung (`Code`, **fett**, [Text](Link)) bleibt als
 * Markdown im Text und wird erst beim Anzeigen sicher umgesetzt.
 */
"use strict";
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const ZIEL = path.join(root, "data", "changelog.js");

function parse(md) {
  const versionen = [];
  let v = null, abschnitt = null, punkt = null;
  for (const roh of md.split(/\r?\n/)) {
    const zeile = roh.replace(/\s+$/, "");
    let m;
    if ((m = zeile.match(/^## \[([^\]]+)\]\s*[–-]?\s*(.*)$/))) {
      v = { version: m[1], datum: m[2].trim(), abschnitte: [] };
      versionen.push(v);
      abschnitt = punkt = null;
    } else if (!v) {
      continue;
    } else if ((m = zeile.match(/^### (.+)$/))) {
      abschnitt = { titel: m[1].trim(), punkte: [] };
      v.abschnitte.push(abschnitt);
      punkt = null;
    } else if ((m = zeile.match(/^- (.+)$/))) {
      if (!abschnitt) { abschnitt = { titel: "", punkte: [] }; v.abschnitte.push(abschnitt); }
      punkt = { text: m[1].trim(), unter: [] };
      abschnitt.punkte.push(punkt);
    } else if ((m = zeile.match(/^\s{2,}- (.+)$/)) && punkt) {
      punkt.unter.push(m[1].trim());
    } else if (zeile.trim() && punkt) {
      if (punkt.unter.length) punkt.unter[punkt.unter.length - 1] += " " + zeile.trim();
      else punkt.text += " " + zeile.trim();
    }
  }
  versionen.forEach((x) => x.abschnitte.forEach((a) => a.punkte.forEach((p) => { if (!p.unter.length) delete p.unter; })));
  return versionen;
}

function erzeugen() {
  const daten = parse(fs.readFileSync(path.join(root, "CHANGELOG.md"), "utf8"));
  return "/* Erzeugt aus CHANGELOG.md mit `node tools/changelog.js` – nicht von Hand bearbeiten. */\n" +
    "window.GS = window.GS || {};\nGS.changelog = " + JSON.stringify(daten, null, 1) + ";\n";
}

function aktuell() {
  return fs.existsSync(ZIEL) && fs.readFileSync(ZIEL, "utf8") === erzeugen();
}

module.exports = { parse, erzeugen, aktuell, ZIEL };

if (require.main === module) {
  if (process.argv.includes("--pruefen")) {
    if (!aktuell()) { console.error("data/changelog.js ist veraltet: node tools/changelog.js ausführen."); process.exit(1); }
    console.log("data/changelog.js ist aktuell.");
  } else {
    fs.writeFileSync(ZIEL, erzeugen());
    console.log("data/changelog.js geschrieben: " + parse(fs.readFileSync(path.join(root, "CHANGELOG.md"), "utf8")).length + " Versionen.");
  }
}
