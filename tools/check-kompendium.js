#!/usr/bin/env node
/*
 * Abgleich der Fachdaten mit dem Volltext des IT-Grundschutz-Kompendiums.
 * Der Volltext liegt nicht im Repository (Urheberrecht BSI); er wird als Textdatei übergeben,
 * z. B. per pdftotext aus dem PDF des BSI erzeugt.
 * Aufruf: node tools/check-kompendium.js <pfad/zum/kompendium.txt>
 * Prüft: Bausteinkennungen und -titel (data/bausteine_auszug.js) sowie Kennung, Titel und Typ
 * der Anforderungen im IT-Grundschutz-Check (data/fall_modellierung_check.js).
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const datei = process.argv[2];
if (!datei) { console.error("Aufruf: node tools/check-kompendium.js <kompendium.txt>"); process.exit(2); }
const K = fs.readFileSync(datei, "utf8");
const root = path.join(__dirname, "..");
const ctx = {};
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ["data/fallbeispiel.js", "data/fall_modellierung_check.js", "data/bausteine_auszug.js", "data/rahmen.js", "data/basis.js", "data/kern.js"])
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const GS = ctx.GS;
const re = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const fehler = [];

for (const b of GS.bausteine) {
  if (!new RegExp("^\\s*" + re(b.id) + "\\s+" + re(b.titel) + "\\s*$", "m").test(K))
    fehler.push(`Baustein ${b.id} „${b.titel}“ nicht im Kompendium gefunden`);
}
/* Umsetzungsreihenfolge aus der Modellierungstabelle des Kompendiums */
const tabStart = K.indexOf("Anzuwenden auf Zielobjekttyp");
const tabelle = tabStart >= 0 ? K.slice(tabStart, tabStart + 60000) : "";
for (const b of GS.bausteine) {
  const m = tabelle.match(new RegExp("^" + re(b.id) + " [^\\n]*?(?:\\n[^\\n]*?){0,3}?\\b(R[123])\\b", "m"));
  if (!m) fehler.push(`Baustein ${b.id}: Reihenfolge nicht in der Modellierungstabelle gefunden`);
  else if (m[1] !== b.r) fehler.push(`Baustein ${b.id}: Reihenfolge ${b.r}, Kompendium ${m[1]}`);
}
const TYP = { B: "Basis", S: "Standard", H: "Hoch" };
const ALLE = [...GS.fallbeispiel.check, ...GS.basis.check, ...GS.basis.basisFilter, ...GS.kern.check, ...GS.kern.typFilter];
for (const c of ALLE) {
  const m = K.match(new RegExp("^" + re(c.id) + " (.+?) \\((B|S|H)\\)", "m"));
  if (!m) fehler.push(`Anforderung ${c.id} nicht gefunden`);
  else {
    if (m[1] !== c.titel) fehler.push(`Anforderung ${c.id}: Titel „${c.titel}“, Kompendium „${m[1]}“`);
    if (TYP[m[2]] !== c.typ) fehler.push(`Anforderung ${c.id}: Typ ${c.typ}, Kompendium ${TYP[m[2]]}`);
  }
}
/* Umsetzungswellen der Standard-Absicherung: Typ der Anforderung muss zur Welle passen */
const WELLE = { B: "basis", S: "standard" };
for (const u of GS.rahmen.umsetzung.filter((x) => /\.A\d+$/.test(x.id))) {
  const m = K.match(new RegExp("^" + re(u.id) + " .+? \\((B|S|H)\\)", "m"));
  if (!m) fehler.push(`Umsetzung ${u.id}: Anforderung nicht gefunden`);
  else if (WELLE[m[1]] !== u.loesung) fehler.push(`Umsetzung ${u.id}: Welle ${u.loesung}, Kompendium-Typ ${m[1]}`);
}
if (fehler.length) { console.error("Abgleich fehlgeschlagen:\n- " + fehler.join("\n- ")); process.exit(1); }
console.log(`Abgleich ok: ${GS.bausteine.length} Bausteine mit Reihenfolge, ${new Set(ALLE.map((c) => c.id)).size} Anforderungen.`);
