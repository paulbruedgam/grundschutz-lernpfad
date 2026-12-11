#!/usr/bin/env node
/*
 * Konsistenzprüfung der Datendateien (ohne Abhängigkeiten).
 * Aufruf: node tools/check-data.js
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const ctx = { window: {} };
ctx.window.GS = {};
ctx.GS = ctx.window.GS;
vm.createContext(ctx);
for (const f of ["data/fallbeispiel.js", "data/fall_modellierung_check.js", "data/fall_risiko.js", "data/bausteine_auszug.js", "data/gefaehrdungen_g0.js", "data/stationen.js", "data/rahmen.js", "data/basis.js", "data/basis_rahmen.js", "data/kern.js", "data/kern_rahmen.js", "data/gspp.js", "data/bcm.js", "data/methoden.js", "data/vergleich.js", "data/animationen.js", "js/animation.js", "data/glossar.js", "data/lernziele.js", "data/pfad.js", "data/audit.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
}

const GS = ctx.window.GS;

// Version: js/version.js, package.json und oberster Changelog-Eintrag müssen übereinstimmen
{
  const vctx = {};
  vctx.window = vctx; // wie im Browser: window ist das globale Objekt
  vm.createContext(vctx);
  vm.runInContext(fs.readFileSync(path.join(root, "js/version.js"), "utf8"), vctx);
  const v = vctx.window.GS && vctx.window.GS.version;
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8")).version;
  const m = fs.readFileSync(path.join(root, "CHANGELOG.md"), "utf8").match(/^## \[([^\]]+)\]/m);
  const log = m && m[1];
  const fehlerV = [];
  if (!/^\d+\.\d+\.\d+$/.test(v || "")) fehlerV.push(`js/version.js: keine gültige Version (${v})`);
  if (pkg !== v) fehlerV.push(`package.json (${pkg}) weicht von js/version.js (${v}) ab`);
  if (log !== v) fehlerV.push(`oberster Changelog-Eintrag (${log}) weicht von js/version.js (${v}) ab`);
  if (fehlerV.length) { console.error("Versionsprüfung fehlgeschlagen:\n- " + fehlerV.join("\n- ")); process.exit(1); }
  console.log(`Version ${v} konsistent.`);
  // data/changelog.js muss zu CHANGELOG.md passen (erzeugt mit tools/changelog.js)
  if (!require("./changelog.js").aktuell()) { console.error("data/changelog.js ist veraltet: node tools/changelog.js ausführen."); process.exit(1); }
}
const fb = GS.fallbeispiel;
const fehler = [];
const ids = new Set();

function reg(liste, art) {
  for (const o of liste) {
    if (ids.has(o.id)) fehler.push(`Doppelte ID ${o.id} (${art})`);
    ids.add(o.id);
  }
}
reg(fb.prozesse, "Prozess");
reg(fb.anwendungen, "Anwendung");
reg(fb.systeme, "IT-System");
reg(fb.raeume, "Raum");
reg(fb.verbindungen, "Verbindung");
if (fb.informationsverbund) reg([fb.informationsverbund], "Informationsverbund");

const sys = new Set(fb.systeme.map((s) => s.id));
const anw = new Set(fb.anwendungen.map((a) => a.id));
const rae = new Set(fb.raeume.map((r) => r.id));

for (const p of fb.prozesse)
  for (const a of p.anwendungen) if (!anw.has(a)) fehler.push(`${p.id}: unbekannte Anwendung ${a}`);

for (const s of fb.systeme) {
  if (s.raum && !rae.has(s.raum)) fehler.push(`${s.id}: unbekannter Raum ${s.raum}`);
  if (s.laeuftAuf && !sys.has(s.laeuftAuf)) fehler.push(`${s.id}: unbekannter Host ${s.laeuftAuf}`);
  if (!s.raum && !s.laeuftAuf) fehler.push(`${s.id}: weder Raum noch Host angegeben`);
}

// Fallbeispiel: Gesamtbild und Umfänge je Vorgehensweise passen zu den Daten der Vorgehensweisen
{
  const g = fb.gesamt, gp = new Map(g.prozesse.map((p) => [p.id, p])), ga = new Map(g.anwendungen.map((a) => [a.id, a]));
  for (const p of fb.prozesse) {
    const q = gp.get(p.id);
    if (!q) fehler.push(`Gesamtbild: ${p.id} fehlt`);
    else if (q.name !== p.name || q.anwendungen.join() !== p.anwendungen.join()) fehler.push(`Gesamtbild: ${p.id} weicht von prozesse ab`);
  }
  for (const a of fb.anwendungen) {
    const b = ga.get(a.id);
    if (!b || b.name !== a.name) fehler.push(`Gesamtbild: Anwendung ${a.id} fehlt oder weicht ab`);
  }
  for (const p of g.prozesse) for (const a of p.anwendungen) if (!ga.has(a)) fehler.push(`Gesamtbild: ${p.id} nutzt unbekannte Anwendung ${a}`);
  for (const m of GS.methoden) {
    const u = fb.umfaenge[m.id];
    if (!u) { fehler.push(`Umfang für Vorgehensweise ${m.id} fehlt`); continue; }
    for (const id of u.prozesse) if (!gp.has(id)) fehler.push(`Umfang ${m.id}: unbekannter Prozess ${id}`);
  }
  // Standortgrafik: jeder Prozess liegt in genau einem Gebäude, externe Partner gehören zu den Ressourcen ihres Prozesses
  const lage = new Map();
  for (const geb of g.gebaeude || []) for (const id of geb.prozesse) {
    if (!gp.has(id)) fehler.push(`Gebäude ${geb.id}: unbekannter Prozess ${id}`);
    if (lage.has(id)) fehler.push(`Prozess ${id} liegt in ${lage.get(id)} und ${geb.id}`);
    lage.set(id, geb.id);
  }
  for (const id of gp.keys()) if (!lage.has(id)) fehler.push(`Prozess ${id} ist keinem Gebäude zugeordnet`);
  for (const x of g.extern || []) {
    const q = gp.get(x.prozess);
    if (!q) fehler.push(`Externer Partner ${x.name}: unbekannter Prozess ${x.prozess}`);
    else if (!(q.ressourcen || []).some((r) => r.toLowerCase().includes(x.name.toLowerCase()))) fehler.push(`Externer Partner ${x.name} fehlt in den Ressourcen von ${x.prozess}`);
  }
  // BCM nennt alle vier Prozesse mit denselben Namen
  for (const p of (GS.bcm && GS.bcm.prozesse) || []) {
    const q = gp.get(p.id);
    if (!q || q.name !== p.name) fehler.push(`BCM-Prozess ${p.id} „${p.name}“ weicht vom Gesamtbild ab`);
  }
  if (fb.umfaenge.bcm && GS.bcm && GS.bcm.prozesse && fb.umfaenge.bcm.prozesse.join() !== GS.bcm.prozesse.map((p) => p.id).join()) fehler.push("Umfang BCM passt nicht zu GS.bcm.prozesse");
}
for (const r of fb.raeume) {
  for (const s of r.genutzt || []) if (!sys.has(s)) fehler.push(`Raum ${r.id}: unbekanntes genutztes System ${s}`);
}

for (const a of fb.anwendungen)
  if (!fb.anwendungSysteme[a.id]) fehler.push(`Matrix-Lösung fehlt für ${a.id}`);
for (const [a, liste] of Object.entries(fb.anwendungSysteme)) {
  if (!anw.has(a)) fehler.push(`Matrix: unbekannte Anwendung ${a}`);
  for (const s of liste) if (!fb.matrixSpalten.includes(s)) fehler.push(`Matrix ${a}: ${s} ist keine Matrixspalte`);
}
for (const s of fb.matrixSpalten) if (!sys.has(s)) fehler.push(`Matrixspalte ${s} unbekannt`);

for (const i of fb.rohinventar) if (!sys.has(i.loesung)) fehler.push(`Rohinventar ${i.id}: unbekanntes Zielobjekt ${i.loesung}`);
for (const s of fb.systeme)
  if (!fb.rohinventar.some((i) => i.loesung === s.id)) fehler.push(`Zielobjekt ${s.id} kommt im Rohinventar nicht vor`);

for (const st of GS.stationen)
  if (st.status === "verfuegbar" && !(GS.inhalte && GS.inhalte[st.modul]))
    fehler.push(`Station ${st.id}: Inhalte fehlen`);

for (const [mod, inh] of Object.entries(GS.inhalte || {}))
  (inh.quiz || []).forEach((q, n) => {
    if (q.richtig < 0 || q.richtig >= q.optionen.length) fehler.push(`Quiz ${mod} #${n + 1}: Index der richtigen Antwort ungültig`);
  });

/* Station 5: Schutzbedarf */
const SB = fb.schutzbedarf;
if (SB) {
  const R = { n: 1, h: 2, sh: 3 };
  const max = (ws) => ["v", "i", "a"].reduce((o, k) => {
    o[k] = ws.map((w) => w[k]).reduce((m, x) => (R[x] > R[m] ? x : m), "n");
    return o;
  }, {});
  const pa = Object.fromEntries(SB.prozesseAnwendungen.map((x) => [x.id, x.loesung]));
  const sy = Object.fromEntries(SB.systeme.map((x) => [x.id, x]));
  for (const id of [...fb.prozesse, ...fb.anwendungen].map((o) => o.id))
    if (!pa[id]) fehler.push(`Schutzbedarf: Lösung für ${id} fehlt`);
  for (const s of fb.systeme) {
    const x = sy[s.id];
    if (!x) { fehler.push(`Schutzbedarf: Lösung für System ${s.id} fehlt`); continue; }
    const vms = fb.systeme.filter((v) => v.laeuftAuf === s.id).map((v) => sy[v.id].loesung);
    const apps = Object.keys(fb.anwendungSysteme).filter((a) => fb.anwendungSysteme[a].includes(s.id)).map((a) => pa[a]);
    const m = max(vms.length ? vms : apps);
    const gleich = ["v", "i", "a"].every((k) => m[k] === x.loesung[k]);
    if (x.effekt === "keiner" && !gleich) fehler.push(`Schutzbedarf ${s.id}: weicht vom Maximumprinzip ab, aber kein Effekt angegeben`);
    if (x.effekt !== "keiner" && gleich) fehler.push(`Schutzbedarf ${s.id}: Effekt angegeben, aber Ergebnis entspricht dem Maximumprinzip`);
    if (x.effekt === "kumulation" && !["v", "i", "a"].some((k) => R[x.loesung[k]] > R[m[k]])) fehler.push(`Schutzbedarf ${s.id}: Kumulation muss erhöhen`);
    if (x.effekt === "verteilung" && !["v", "i", "a"].some((k) => R[x.loesung[k]] < R[m[k]])) fehler.push(`Schutzbedarf ${s.id}: Verteilung muss senken`);
  }
  for (const r of SB.raeume) {
    const raum = fb.raeume.find((x) => x.id === r.id) || {};
    const m = max(fb.systeme.filter((s) => s.raum === r.id || (raum.genutzt || []).includes(s.id)).map((s) => sy[s.id].loesung));
    if (!["v", "i", "a"].every((k) => m[k] === r.loesung[k])) fehler.push(`Schutzbedarf Raum ${r.id}: entspricht nicht dem Maximum der Systeme`);
  }
  const krit = new Set(SB.kriterien.map((k) => k.id));
  for (const v of SB.verbindungen) {
    if (!fb.verbindungen.some((k) => k.id === v.id)) fehler.push(`Schutzbedarf: unbekannte Verbindung ${v.id}`);
    for (const k of v.loesung) if (!krit.has(k)) fehler.push(`Verbindung ${v.id}: unbekanntes Kriterium ${k}`);
  }
}

/* Vorgehensweisen */
{
  const mids = new Set();
  for (const m of GS.methoden || []) {
    if (!/^[a-z]+$/.test(m.id)) fehler.push(`Methode ${m.id}: ID nur aus Kleinbuchstaben (wird Teil der URL)`);
    if (m.id === "station") fehler.push("Methode: ID „station“ ist für alte Links reserviert");
    if (mids.has(m.id)) fehler.push(`Methode ${m.id}: doppelt`);
    mids.add(m.id);
    if (!["verfuegbar", "geplant"].includes(m.status)) fehler.push(`Methode ${m.id}: ungültiger Status`);
    if (m.status === "verfuegbar" && !(m.stationen || []).length) fehler.push(`Methode ${m.id}: verfügbar, aber ohne Stationen`);
    const sids = new Set();
    for (const st of m.stationen || []) {
      if (sids.has(st.id)) fehler.push(`Methode ${m.id}: Station ${st.id} doppelt`);
      sids.add(st.id);
    }
  }
  if (!mids.has("standard")) fehler.push("Methode „standard“ fehlt (Ziel der Migration alter Lernstände)");
}

/* Station 6: Modellierung */
const bst = new Set(GS.bausteine.map((b) => b.id));
const modell = {};
for (const m of fb.modellierung || []) {
  if (!ids.has(m.id)) fehler.push(`Modellierung: unbekanntes Zielobjekt ${m.id}`);
  for (const b of m.kandidaten) if (!bst.has(b)) fehler.push(`Modellierung ${m.id}: unbekannter Baustein ${b}`);
  for (const b of m.loesung) if (!m.kandidaten.includes(b)) fehler.push(`Modellierung ${m.id}: Lösung ${b} fehlt in den Kandidaten`);
  modell[m.id] = m.loesung;
}
for (const o of [...fb.anwendungen, ...fb.systeme, ...fb.raeume])
  if (fb.modellierung && !modell[o.id]) fehler.push(`Modellierung: Zielobjekt ${o.id} fehlt`);

/* Station 7: Check */
const checkIds = new Set();
for (const c of fb.check || []) { if (checkIds.has(c.id)) fehler.push(`Check ${c.id}: doppelt`); checkIds.add(c.id); }
const stat = ["ja", "teilweise", "nein", "entbehrlich"];
for (const c of fb.check || []) {
  if (!stat.includes(c.status)) fehler.push(`Check ${c.id}: ungültiger Status`);
  if (!(modell[c.ziel] || []).includes(c.baustein)) fehler.push(`Check ${c.id}: ${c.baustein} ist für ${c.ziel} nicht modelliert`);
  if (!c.id.startsWith(c.baustein + ".A") || !/\.A\d+$/.test(c.id)) fehler.push(`Check ${c.id}: Kennung passt nicht zum Baustein ${c.baustein}`);
  if (!["Basis", "Standard", "Hoch"].includes(c.typ)) fehler.push(`Check ${c.id}: ungültiger Typ ${c.typ}`);
  if (!c.titel || !c.aspekt) fehler.push(`Check ${c.id}: Titel oder Prüfaspekt fehlt`);
}

/* Bausteine: Umsetzungsreihenfolge */
for (const b of GS.bausteine) if (!["R1", "R2", "R3"].includes(b.r)) fehler.push(`Baustein ${b.id}: Reihenfolge fehlt oder ungültig (${b.r})`);

/* Rahmenschritte */
{
  const RA = GS.rahmen;
  const pruefe = (arr, erlaubt, was) => {
    const ids = new Set();
    for (const x of arr) {
      if (ids.has(x.id)) fehler.push(`Rahmen ${was} ${x.id}: doppelt`);
      ids.add(x.id);
      if (!erlaubt.includes(x.loesung)) fehler.push(`Rahmen ${was} ${x.id}: ungültige Lösung ${x.loesung}`);
    }
  };
  pruefe(RA.leitlinie, ["muss", "kann", "nicht"], "Leitlinie");
  pruefe(RA.initiierungAufgaben, ["leitung", "isb"], "Initiierung");
  pruefe(RA.isbKandidaten, ["geeignet", "ungeeignet"], "ISB");
  pruefe(RA.rollenAufgaben, ["leitung", "isb", "dsb"], "Rollen");
  pruefe(RA.klassifikation, ["offen", "intern", "vertraulich", "streng"], "Klassifikation");
  pruefe(RA.bericht, ["bericht", "technik"], "Bericht");
  pruefe(RA.umsetzung, ["basis", "standard", "zusaetzlich"], "Umsetzung");
  pruefe(RA.pruefung, ["geeignet", "ungeeignet"], "Prüfung");
  const eIds = new Set(fb.risiko.entscheidungen.map((e) => e.id));
  for (const u of RA.umsetzung) if (/^E\d$/.test(u.id) && eIds.size && !eIds.has(u.id)) fehler.push(`Rahmen Umsetzung: unbekannte Maßnahme ${u.id}`);
}
for (const m of GS.methoden)
  for (const st of m.stationen) {
    if (st.status === "verfuegbar" && !(GS.inhalte[st.modul] && GS.inhalte[st.modul].quiz)) fehler.push(`${m.id}/${st.id}: Inhalte oder Quiz fehlen`);
    if (st.status === "geplant" && !st.meilenstein) fehler.push(`${m.id}/${st.id}: geplante Station ohne Meilenstein`);
  }

/* Basis-Absicherung */
{
  const BA = GS.basis;
  const nur = (arr, erlaubt, was) => { for (const x of arr) if (!erlaubt.includes(x.loesung)) fehler.push(`Basis ${was} ${x.id}: ungültige Lösung ${x.loesung}`); };
  nur(BA.geltungVorschlaege, ["geeignet", "ungeeignet"], "Geltungsbereich");
  nur(BA.geltungObjekte, ["dazu", "schnittstelle", "nicht"], "Bestandteil");
  nur(BA.folgeAussagen, ["kern", "standard"], "Folge");
  for (const id of BA.reihenfolgeBausteine) if (!bst.has(id)) fehler.push(`Basis Reihenfolge: unbekannter Baustein ${id}`);
  for (const x of BA.basisFilter) {
    if (!x.id.startsWith(x.baustein + ".A")) fehler.push(`Basis Filter ${x.id}: Kennung passt nicht zu ${x.baustein}`);
    if (!["Basis", "Standard", "Hoch"].includes(x.typ)) fehler.push(`Basis Filter ${x.id}: ungültiger Typ`);
  }
  const bc = new Set();
  for (const c of BA.check) {
    if (bc.has(c.id)) fehler.push(`Basis-Check ${c.id}: doppelt`);
    bc.add(c.id);
    if (c.typ !== "Basis") fehler.push(`Basis-Check ${c.id}: nur Basis-Anforderungen erlaubt`);
    if (!stat.includes(c.status)) fehler.push(`Basis-Check ${c.id}: ungültiger Status`);
    if (!c.id.startsWith(c.baustein + ".A")) fehler.push(`Basis-Check ${c.id}: Kennung passt nicht zu ${c.baustein}`);
    if (!(modell[c.ziel] || []).includes(c.baustein)) fehler.push(`Basis-Check ${c.id}: ${c.baustein} ist für ${c.ziel} nicht modelliert`);
    if (["teilweise", "nein"].includes(c.status) && !(c.verantwortlich && c.termin && c.bemerkung)) fehler.push(`Basis-Check ${c.id}: Defizit ohne Verantwortliche, Termin oder Bemerkung`);
  }
  const defizite = BA.check.filter((c) => ["teilweise", "nein"].includes(c.status)).map((c) => c.id).sort();
  const konsolidiert = BA.konsolidierung.map((k) => k.id).sort();
  if (defizite.join() !== konsolidiert.join()) fehler.push(`Basis Realisierung: Konsolidierung deckt die Defizite nicht genau ab (${defizite} / ${konsolidiert})`);
  const pk = new Set(BA.pakete.map((p) => p.id));
  for (const k of BA.konsolidierung) if (!pk.has(k.loesung)) fehler.push(`Basis Realisierung ${k.id}: unbekanntes Paket ${k.loesung}`);
  const pos = BA.realisierungsSchritte.map((s) => s.loesung).sort().join();
  if (pos !== "1,2,3,4,5,6") fehler.push("Basis Realisierung: Schrittpositionen müssen 1–6 genau einmal belegen");
}

/* Auditübung */
{
  const A = GS.audit;
  for (const [m, k] of Object.entries(A.methoden)) { if (!GS.methoden.some((x) => x.id === m)) fehler.push(`Audit: unbekannte Vorgehensweise ${m}`); if (!A.saetze[k]) fehler.push(`Audit: Satz ${k} fehlt`); }
  for (const [k, s] of Object.entries(A.saetze)) {
    const ids = new Set();
    for (const e of s.eintraege) {
      if (ids.has(e.id)) fehler.push(`Audit ${k}: ${e.id} doppelt`); ids.add(e.id);
      if (!["ok", "fehler"].includes(e.loesung)) fehler.push(`Audit ${k}: ${e.id} ungültige Lösung`);
      if (!e.dokument || !e.eintrag || !e.begruendung) fehler.push(`Audit ${k}: ${e.id} unvollständig`);
      if (!/\((BSI-Standard |Kap\. |Anhang )[^)]*\)\.?$/.test(e.begruendung)) fehler.push(`Audit ${k}: ${e.id} ohne Fundstelle am Ende der Begründung`);
    }
    const ok = s.eintraege.filter((e) => e.loesung === "ok").length;
    if (ok < 2 || ok > s.eintraege.length - 4) fehler.push(`Audit ${k}: Verhältnis in Ordnung/fehlerhaft unausgewogen (${ok} in Ordnung)`);
  }
}

/* Gesamtpfad */
{
  const P = GS.pfad, ids = GS.methoden.map((m) => m.id);
  if (P.phasen.map((p) => p.methode).join() !== "basis,kern,standard") fehler.push("Gesamtpfad: Reihenfolge Basis, Kern, Standard erwartet");
  for (const p of P.phasen) if (!ids.includes(p.methode) || !p.ziel || !p.uebergabe) fehler.push(`Gesamtpfad: Phase ${p.methode} unvollständig`);
  for (const u of P.uebergaben) {
    for (const p of P.phasen) if (!["neu", "nutzt", "erweitert", ""].includes(u[p.methode] ?? "x")) fehler.push(`Gesamtpfad: ${u.was} hat ungültigen Wert für ${p.methode}`);
    const werte = P.phasen.map((p) => u[p.methode]).filter(Boolean);
    if (werte[0] !== "neu") fehler.push(`Gesamtpfad: ${u.was} muss zuerst entstehen („neu“)`);
    if (werte.filter((w) => w === "neu").length !== 1) fehler.push(`Gesamtpfad: ${u.was} entsteht mehr als einmal`);
    if (!u.text) fehler.push(`Gesamtpfad: ${u.was} ohne Erläuterung`);
  }
}

/* Lernziele und Wegempfehlung */
{
  const LZ = GS.lernziele || {};
  for (const m of GS.methoden) {
    const lz = LZ[m.id] || {};
    for (const st of m.stationen) {
      if (st.status !== "verfuegbar") continue;
      const e = lz[st.id];
      if (!e || !Array.isArray(e.ziele) || !e.ziele.length) fehler.push(`Lernziele: ${m.id}/${st.id} fehlt`);
      else {
        if (e.ziele.length > 3) fehler.push(`Lernziele: ${m.id}/${st.id} hat mehr als drei Lernziele`);
        for (const z of e.ziele) if (!/^Du kannst /.test(z) || !z.endsWith(".")) fehler.push(`Lernziele: ${m.id}/${st.id} „${z.slice(0, 40)}…“ ist kein prüfbares Lernziel („Du kannst … .“)`);
        if (e.minuten !== undefined && !(e.minuten >= 10 && e.minuten <= 120)) fehler.push(`Lernziele: ${m.id}/${st.id} Minuten unplausibel`);
      }
    }
    for (const id of Object.keys(lz)) if (!m.stationen.some((s) => s.id === id)) fehler.push(`Lernziele: ${m.id}/${id} gehört zu keiner Station`);
  }
  const E = GS.einstieg, ids = GS.methoden.map((m) => m.id);
  const kombis = E.fragen.reduce((acc, f) => acc.flatMap((a) => f.optionen.map((o) => Object.assign({}, a, { [f.id]: o.k }))), [{}]);
  for (const w of kombis) {
    const r = E.regeln.find((r) => Object.keys(r.wenn).every((k) => r.wenn[k] === "*" || r.wenn[k] === w[k]));
    if (!r) fehler.push(`Wegempfehlung: keine Regel für ${JSON.stringify(w)}`);
  }
  for (const r of E.regeln) {
    for (const id of r.weg) if (!ids.includes(id)) fehler.push(`Wegempfehlung: unbekannte Vorgehensweise ${id}`);
    for (const k of Object.keys(r.wenn)) { const f = E.fragen.find((x) => x.id === k); if (!f || (r.wenn[k] !== "*" && !f.optionen.some((o) => o.k === r.wenn[k]))) fehler.push(`Wegempfehlung: Bedingung ${k}=${r.wenn[k]} ungültig`); }
    if (!r.grund) fehler.push("Wegempfehlung: Begründung fehlt");
  }
}

/* Basis-Absicherung: Rahmenschritte */
{
  const BR = GS.basisRahmen;
  const nur = (arr, erlaubt, was) => { const ids = new Set(); for (const x of arr) { if (!erlaubt.includes(x.loesung)) fehler.push(`Basis-Rahmen ${was} ${x.id}: ungültige Lösung ${x.loesung}`); if (ids.has(x.id)) fehler.push(`Basis-Rahmen ${was} ${x.id}: doppelt`); ids.add(x.id); if (!x.begruendung) fehler.push(`Basis-Rahmen ${was} ${x.id}: Begründung fehlt`); } };
  nur(BR.ersterfassung, ["dazu", "nicht"], "Ersterfassung");
  nur(BR.kriterien, ["fuer", "gegen"], "Kriterium");
  nur(BR.organisation, ["jetzt", "spaeter", "nicht"], "Organisation");
  nur(BR.aufgaben, ["leitung", "isb", "fach", "it"], "Aufgabe");
  nur(BR.dokumente, ["basis", "spaeter"], "Dokument");
  nur(BR.bericht, ["bericht", "technik"], "Bericht");
  nur(BR.pruefung, ["geeignet", "ungeeignet"], "Prüfung");
  if (!BR.kriterien.some((x) => x.loesung === "gegen")) fehler.push("Basis-Rahmen: Die Kronjuwelen sprechen gegen die Basis-Absicherung (Fallbeispiel)");
  const defizite = GS.basis.check.filter((c) => ["teilweise", "nein"].includes(c.status)).length;
  if (!BR.bericht.some((x) => x.titel.startsWith(["Null", "Ein", "Zwei", "Drei", "Vier", "Fünf", "Sechs", "Sieben"][defizite] + " Defizite"))) fehler.push(`Basis-Rahmen Bericht: Anzahl der Defizite passt nicht zum Check (${defizite})`);
  const nrs = GS.basis.stationen.map((s) => s.nr).join();
  if (nrs !== "1,2,3,4,5,6,7,8,9") fehler.push(`Basis: Stationsnummern ${nrs}`);
}

/* Kern-Absicherung */
{
  const KE = GS.kern;
  const nur = (arr, erlaubt, was) => { for (const x of arr) if (!erlaubt.includes(x.loesung)) fehler.push(`Kern ${was} ${x.id}: ungültige Lösung ${x.loesung}`); };
  nur(KE.geltungVorschlaege, ["geeignet", "ungeeignet"], "Geltungsbereich");
  nur(KE.kandidaten, ["kronjuwel", "wichtig", "objekt"], "Kronjuwel");
  nur(KE.objekte, ["dazu", "schnittstelle", "nicht"], "Objekt");
  nur(KE.schutzbedarf, ["n", "h", "sh"], "Schutzbedarf");
  nur(KE.massnahmen, ["abgedeckt", "zusaetzlich"], "Maßnahme");
  if (KE.geltungVorschlaege.filter((v) => v.loesung === "geeignet").length !== 1) fehler.push("Kern Geltungsbereich: genau ein Vorschlag muss geeignet sein");
  if (!KE.kandidaten.some((k) => k.loesung === "kronjuwel")) fehler.push("Kern: keine Kronjuwelen festgelegt");
  const kmod = {};
  const kobj = new Set(["IV", ...KE.objekte.filter((o) => o.loesung === "dazu").map((o) => o.id)]);
  for (const m of KE.modellierung) {
    if (!kobj.has(m.id)) fehler.push(`Kern Modellierung: ${m.id} gehört nicht zum Kern-Verbund`);
    for (const b of m.bausteine) if (!bst.has(b)) fehler.push(`Kern Modellierung ${m.id}: unbekannter Baustein ${b}`);
    kmod[m.id] = m.bausteine;
  }
  for (const x of KE.typFilter) {
    if (!x.id.startsWith(x.baustein + ".A")) fehler.push(`Kern Filter ${x.id}: Kennung passt nicht zu ${x.baustein}`);
    if (!["Basis", "Standard", "Hoch"].includes(x.typ)) fehler.push(`Kern Filter ${x.id}: ungültiger Typ`);
  }
  for (const c of KE.check) {
    if (!["Basis", "Standard"].includes(c.typ)) fehler.push(`Kern-Check ${c.id}: nur Basis- und Standard-Anforderungen`);
    if (!stat.includes(c.status)) fehler.push(`Kern-Check ${c.id}: ungültiger Status`);
    if (!c.id.startsWith(c.baustein + ".A")) fehler.push(`Kern-Check ${c.id}: Kennung passt nicht zu ${c.baustein}`);
    if (!(kmod[c.ziel] || []).includes(c.baustein)) fehler.push(`Kern-Check ${c.id}: ${c.baustein} ist für ${c.ziel} nicht modelliert`);
  }
  /* Stationen 4–11 folgen Kap. 7.2–7.9; davor und danach die Rahmenschritte */
  const kap7 = KE.stationen.filter((st) => /Kap\. 7\.[2-9]$/.test(st.quelle));
  if (kap7.length !== 8) fehler.push("Kern: 8 Stationen nach Kap. 7.2–7.9 erwartet");
  kap7.forEach((st, i) => {
    if (!st.quelle.endsWith(`Kap. 7.${i + 2}`)) fehler.push(`Kern-Station ${st.id}: Quelle muss Kap. 7.${i + 2} sein`);
  });
  KE.stationen.forEach((st, i) => { if (st.nr !== i + 1) fehler.push(`Kern-Station ${st.id}: Nummer ${st.nr} statt ${i + 1}`); });
  for (const x of KE.modellierungUebung) {
    if (!bst.has(x.id)) fehler.push(`Kern Modellierungsübung: unbekannter Baustein ${x.id}`);
    if (x.loesung === "nicht") { if (Object.values(kmod).some((l) => l.includes(x.id))) fehler.push(`Kern Modellierungsübung ${x.id}: ist modelliert, Lösung „nicht“ falsch`); }
    else if (!(kmod[x.loesung] || []).includes(x.id)) fehler.push(`Kern Modellierungsübung ${x.id}: nicht für ${x.loesung} modelliert`);
  }
  if (!KE.modellierung.every((m) => KE.modellierungUebung.some((x) => x.loesung === m.id))) fehler.push("Kern Modellierungsübung: jedes Zielobjekt braucht mindestens einen Baustein");
  const wtyp = KE.wellen.map((w) => w.typ).join();
  if (wtyp !== "Basis,Standard,zusaetzlich") fehler.push("Kern Umsetzung: Wellen müssen Basis, Standard, zusätzlich in dieser Reihenfolge sein (Kap. 9)");
  nur(KE.weitereSchritte, ["aufrechterhalten", "ausweiten", "zertifizieren"], "Weiterer Schritt");
  for (const r of KE.risiken) if (!gids_kern(r.g)) fehler.push(`Kern Risiko: unbekannte Gefährdung ${r.g}`);
  function gids_kern(id) { return GS.gefaehrdungen.some((g) => g.id === id); }
}

/* Kern-Absicherung: Rahmenschritte */
{
  const KR = GS.kernRahmen;
  const nur = (arr, erlaubt, was) => { const ids = new Set(); for (const x of arr) { if (!erlaubt.includes(x.loesung)) fehler.push(`Kern-Rahmen ${was} ${x.id}: ungültige Lösung ${x.loesung}`); if (ids.has(x.id)) fehler.push(`Kern-Rahmen ${was} ${x.id}: doppelt`); ids.add(x.id); if (!x.begruendung) fehler.push(`Kern-Rahmen ${was} ${x.id}: Begründung fehlt`); } };
  nur(KR.vorhanden, ["uebernehmen", "anpassen", "neu"], "Bestand");
  nur(KR.aussagen, ["richtig", "falsch"], "Aussage");
  nur(KR.organisation, ["sinnvoll", "nicht"], "Organisation");
  nur(KR.aufgaben, ["leitung", "isb", "fach", "it", "extern"], "Aufgabe");
  nur(KR.dokumente, ["neu", "uebernommen", "standard"], "Dokument");
  nur(KR.bericht, ["bericht", "technik"], "Bericht");
  nur(KR.pruefung, ["geeignet", "ungeeignet"], "Prüfung");
  nur(KR.anlaesse, ["ja", "nein"], "Anlass");
  const mids = new Set(GS.kern.massnahmen.map((m) => m.id));
  for (const m of ["M1", "M2", "M3", "M5", "M7"]) if (!mids.has(m)) fehler.push(`Kern-Rahmen: Maßnahme ${m} fehlt in der Kern-Absicherung`);
  const nrs = GS.kern.stationen.map((s) => s.nr).join();
  if (nrs !== "1,2,3,4,5,6,7,8,9,10,11,12") fehler.push(`Kern: Stationsnummern ${nrs}`);
}

/* Grundschutz++ PS1 */
{
  const G = GS.gspp.ps1;
  const pruefe = (arr, erlaubt, was) => { for (const x of arr) if (!erlaubt.includes(x.loesung)) fehler.push(`GS++ ${was} ${x.id}: ungültige Lösung ${x.loesung}`); };
  pruefe(G.kontext, ["extern", "intern"], "Kontext");
  pruefe(G.parteien, ["pflicht", "erwartung"], "Parteien");
  pruefe(G.prozesskandidaten, ["ja", "nein"], "Prozess");
  pruefe(G.schutzbedarf, ["normal", "hoch"], "Schutzbedarf");
  pruefe(G.risikoAusloeser, ["ja", "nein"], "Risiko");
  const gp = new Set(G.prozesskandidaten.filter((x) => x.loesung === "ja").map((x) => x.id));
  for (const s of G.schutzbedarf) if (!gp.has(s.id)) fehler.push(`GS++ Schutzbedarf ${s.id}: kein identifizierter Geschäftsprozess`);
  if (!G.schutzbedarf.some((s) => s.loesung === "hoch")) fehler.push("GS++: kein Geschäftsprozess mit hohem Schutzbedarf – Beispiel für die Risikobetrachtung fehlt");
}

/* Grundschutz++ PS2 */
{
  const Z = new Map(GS.gspp.zok.map((z) => [z.name, z.eltern]));
  for (const [name, el] of Z) if (el && !Z.has(el)) fehler.push(`GS++ ZOK ${name}: unbekannter Elternknoten ${el}`);
  const kette = (n) => { const k = [n]; while (Z.get(n)) { n = Z.get(n); k.push(n); } return k; };
  const Q = GS.gspp.ps2;
  for (const a of Q.assets) if (!Z.has(a.loesung)) fehler.push(`GS++ Asset ${a.id}: unbekannte Kategorie ${a.loesung}`);
  const r1 = Q.assets.find((a) => a.id === Q.vererbungAsset);
  const pfad = new Set(kette(r1.loesung));
  for (const v of Q.vererbung) {
    if (!Z.has(v.titel)) fehler.push(`GS++ Vererbung: unbekannte Kategorie ${v.titel}`);
    if ((v.loesung === "ja") !== pfad.has(v.titel)) fehler.push(`GS++ Vererbung ${v.titel}: Lösung passt nicht zur Hierarchie`);
  }
  for (const d of Q.abhaengigkeiten) if (!["immer", "hoch"].includes(d.loesung)) fehler.push(`GS++ Abhängigkeit ${d.id}: ungültige Lösung`);
  const zugeordnet = new Set(Q.assets.flatMap((a) => kette(a.loesung)));
  for (const a of Q.anforderungen) {
    if (!["MUSS", "SOLLTE", "KANN"].includes(a.modal)) fehler.push(`GS++ ${a.id}: ungültiges Modalverb`);
    if ((a.modal === "KANN") !== (a.loesung === "kann")) fehler.push(`GS++ ${a.id}: KANN-Anforderungen sind genau die optionalen`);
    if (a.loesung === "zok" && !zugeordnet.has(a.zok)) fehler.push(`GS++ ${a.id}: Kategorie ${a.zok} ist keinem Asset zugeordnet`);
    if (a.loesung === "nicht" && zugeordnet.has(a.zok)) fehler.push(`GS++ ${a.id}: Kategorie ${a.zok} ist zugeordnet, Anforderung gehört ins Paket`);
    if (["methodik", "ohne"].includes(a.loesung) && a.zok !== "–") fehler.push(`GS++ ${a.id}: verpflichtende Anforderung ohne Kategorie erwartet`);
  }
}

/* Grundschutz++ PS3 Teil 1 */
{
  const R3 = GS.gspp.ps3;
  for (const x of R3.status) if (!["erfuellt", "nicht", "na"].includes(x.loesung)) fehler.push(`GS++ PS3 Status ${x.id}: ungültig`);
  const erwartet = { MUSS: ["massnahme"], SOLLTE: ["temporaer", "dauerhaft"], KANN: ["optional"] };
  for (const b of R3.bewertung) {
    if (!(erwartet[b.modal] || []).includes(b.loesung)) fehler.push(`GS++ PS3 Bewertung ${b.id}: Folge ${b.loesung} passt nicht zu ${b.modal}`);
    const s = R3.status.find((x) => x.id === b.id);
    if (s && s.loesung !== "nicht") fehler.push(`GS++ PS3 Bewertung ${b.id}: nur nicht erfüllte Anforderungen werden bewertet`);
  }
  for (const s of R3.status.filter((x) => x.loesung === "nicht")) if (!R3.bewertung.some((b) => b.id === s.id)) fehler.push(`GS++ PS3 ${s.id}: nicht erfüllt, aber nicht bewertet`);
  /* Teil 2: Risikoregister und Umsetzungsplan */
  const planIds = new Set(R3.plan.map((m) => m.id));
  for (const r of R3.risiken) {
    for (const f of ["id", "objekt", "titel", "schutzziele", "niveau"]) if (!r[f]) fehler.push(`GS++ PS3 Risiko ${r.id}: Mindestangabe ${f} fehlt (MK 15)`);
    if (!["reduktion", "vermeidung", "transfer", "akzeptanz"].includes(r.loesung)) fehler.push(`GS++ PS3 Risiko ${r.id}: Option ungültig`);
    if (r.loesung === "akzeptanz" && !["niedrig", "mittel"].includes(r.niveau)) fehler.push(`GS++ PS3 Risiko ${r.id}: Akzeptanz über den Akzeptanzkriterien`);
    if (r.loesung !== "akzeptanz" && !r.massnahmen.length) fehler.push(`GS++ PS3 Risiko ${r.id}: zu behandelndes Risiko ohne Maßnahme (MK 15)`);
    for (const m of r.massnahmen) if (!planIds.has(m)) fehler.push(`GS++ PS3 Risiko ${r.id}: Maßnahme ${m} unbekannt`);
  }
  for (const m of R3.plan) {
    if (!["ok", "termin", "konflikt", "verknuepfung"].includes(m.loesung)) fehler.push(`GS++ PS3 Plan ${m.id}: Lösung ungültig`);
    const konflikt = m.zustaendig === m.pruefer, ohneDatum = !/\d/.test(m.termin), ohneBezug = m.anforderungen === "–" && m.risiko === "–";
    const erwartet = konflikt ? "konflikt" : ohneDatum ? "termin" : ohneBezug ? "verknuepfung" : "ok";
    if (m.loesung !== erwartet) fehler.push(`GS++ PS3 Plan ${m.id}: erwartet ${erwartet}, hinterlegt ${m.loesung}`);
  }
}

/* Grundschutz++ PS4 und PS5 */
{
  const U4 = GS.gspp.ps4, V5 = GS.gspp.ps5, R3 = GS.gspp.ps3;
  for (const x of U4.instrumente) if (!["leistung", "audit", "management", "monitoring", "validierung"].includes(x.loesung)) fehler.push(`GS++ PS4 ${x.id}: ungültig`);
  if (U4.monitoring.length !== 3) fehler.push("GS++ PS4: Kap. 5.4 nennt drei Monitoring-Verfahren");
  for (const b of U4.bericht) {
    if (b.loesung === "pflicht" && !U4.berichtAspekte.includes(b.aspekt)) fehler.push(`GS++ PS4 ${b.id}: Aspekt nicht aus Kap. 5.3`);
    if (b.loesung === "nein" && b.aspekt) fehler.push(`GS++ PS4 ${b.id}: kein Pflichtinhalt, aber Aspekt gesetzt`);
  }
  for (const x of V5.ursachen) if (!["feststellung", "unmittelbar", "grund"].includes(x.loesung)) fehler.push(`GS++ PS5 ${x.id}: ungültig`);
  for (const x of V5.schritte) if (!["nk", "potenzial", "plan", "evaluation"].includes(x.loesung)) fehler.push(`GS++ PS5 ${x.id}: ungültig`);
  const bekannt = new Set([...R3.plan.map((m) => m.id), ...R3.risiken.map((r) => r.id), ...V5.schritte.map((v) => v.id)]);
  for (const k of V5.plan) {
    for (const ref of k.bezug.split(/,\s*/)) if (/^(M|RI|V)-?\d/.test(ref) && !bekannt.has(ref)) fehler.push(`GS++ PS5 ${k.id}: Bezug ${ref} unbekannt`);
    if (k.ursache && !V5.ursachen.some((u) => u.id === k.ursache && u.loesung === "grund")) fehler.push(`GS++ PS5 ${k.id}: Korrektur muss an einer zugrunde liegenden Ursache ansetzen`);
    if (k.zustaendig === k.pruefer) fehler.push(`GS++ PS5 ${k.id}: Rollenkonflikt`);
  }
}

/* Vergleich 200-2 ↔ 300-1 */
{
  const V = GS.vergleich;
  const zIds = new Set();
  for (const z of V.zeilen) {
    if (zIds.has(z.id)) fehler.push(`Vergleich: Zeile ${z.id} doppelt`);
    zIds.add(z.id);
    for (const f of ["aspekt", "a200", "a300", "q200", "q300", "fall"]) if (!z[f]) fehler.push(`Vergleich ${z.id}: ${f} fehlt`);
    if (!/^(200-[1-4]|Kompendium)/.test(z.q200)) fehler.push(`Vergleich ${z.id}: Quelle 200er-Reihe ungültig`);
    if (!/^300-1/.test(z.q300)) fehler.push(`Vergleich ${z.id}: Quelle 300-1 ungültig`);
  }
  for (const x of V.uebung) if (!["s200", "s300", "beide"].includes(x.loesung)) fehler.push(`Vergleich Übung ${x.id}: ungültig`);
  for (const z of (V.bcm || {}).zeilen || []) {
    for (const f of ["aspekt", "isms", "bcm", "qIsms", "qBcm", "fall"]) if (!z[f]) fehler.push(`Vergleich ISMS/BCM ${z.id}: ${f} fehlt`);
    if (!/^(200-[1-3]|Kompendium)/.test(z.qIsms)) fehler.push(`Vergleich ISMS/BCM ${z.id}: ISMS-Quelle ungültig`);
    if (!/^200-4/.test(z.qBcm)) fehler.push(`Vergleich ISMS/BCM ${z.id}: BCM-Quelle muss 200-4 sein`);
  }
  const sb = V.zeilen.find((z) => z.id === "schutzbedarf");
  if (!sb || !/sehr hoch/.test(sb.a200) || /sehr hoch/.test(sb.a300)) fehler.push("Vergleich: Schutzbedarfskategorien widersprechen 200-2 Kap. 8.2 bzw. 300-1 Kap. 2.6");
}

/* BCM nach BSI-Standard 200-4 */
{
  const B = GS.bcm;
  const opt = (arr, erlaubt, name) => { for (const x of arr) if (!erlaubt.includes(x.loesung)) fehler.push(`BCM ${name} ${x.id}: Lösung ${x.loesung} ungültig`); };
  if (B.stationen.length !== 10) fehler.push("BCM: 10 Stationen erwartet");
  B.stationen.forEach((s, i) => { if (s.nr !== i + 1) fehler.push(`BCM: Station ${s.id} hat Nr. ${s.nr}`); if (!/^BSI-Standard 200-4/.test(s.quelle)) fehler.push(`BCM ${s.id}: Quelle`); });
  if (B.prozesse.map((p) => p.id).join() !== "GP1,GP2,GP3,GP4") fehler.push("BCM: Geschäftsprozesse GP1–GP4 erwartet");
  /* Station 1 */
  opt(B.init.stufen, ["reaktiv", "aufbau", "standard"], "Stufe");
  opt(B.init.vorlage, ["ok", "korrektur"], "Vorlage");
  /* Brandtwerk baut ein Standard-BCMS auf; die Übung braucht je Stufe mindestens einen eindeutigen Fall */
  if (!B.init.entscheidungen.some((x) => x.startsWith("Stufe: Standard-BCMS"))) fehler.push("BCM: Brandtwerk baut ein Standard-BCMS auf (Fallbeispiel)");
  for (const k of ["reaktiv", "aufbau", "standard"]) if (!B.init.stufen.some((x) => x.loesung === k)) fehler.push(`BCM-Stufenübung: kein Fall für ${k}`);
  const zeitraum = B.init.entscheidungen.find((e) => e.startsWith("Abzusichernder Zeitraum"));
  const tage = zeitraum && Number((zeitraum.match(/(\d+) Tage/) || [])[1]);
  if (!(tage >= 14 && tage <= 30)) fehler.push("BCM: abzusichernder Zeitraum außerhalb des üblichen Rahmens 14–30 Tage (Kap. 3.2.3)");
  /* Station 2 */
  opt(B.konzeption.ereignisse, ["stoerung", "notfall", "krise"], "Ereignis");
  opt(B.konzeption.rollen, ["leitung", "bcb", "bck", "bao"], "Rolle");
  opt(B.konzeption.leitlinie, ["ja", "nein"], "Leitlinie");
  for (const k of ["stoerung", "notfall", "krise"]) if (!B.konzeption.ereignisse.some((e) => e.loesung === k)) fehler.push(`BCM: Übung Eskalationsstufen ohne Beispiel für ${k}`);
  /* Station 3 */
  opt(B.bao.stab, ["kernteam", "erweiterung", "assistenz", "team"], "Stab");
  opt(B.bao.meldungen, ["info", "alarm", "sofort"], "Meldung");
  if (!B.bao.stab.some((r) => r.loesung === "assistenz" && /Protokoll/.test(r.titel))) fehler.push("BCM: Stabsassistenz ohne Protokollierung (Kap. 5.1.4)");
  if (!B.bao.stab.some((r) => r.loesung === "kernteam" && /Stabsleitung/.test(r.titel))) fehler.push("BCM: Kernteam ohne Stabsleitung (Kap. 5.1.2)");
  const rz = B.bao.reaktionszeit.reduce((a, x) => a + x.stunden, 0);
  if (!B.bao.reaktionszeit.some((x) => /Puffer/.test(x.phase))) fehler.push("BCM: BAO-Reaktionszeit ohne Puffer");
  if (rz !== 6) fehler.push(`BCM: BAO-Reaktionszeit ${rz} h – das Fallbeispiel rechnet in der BIA mit 6 h`);
  /* Station 4: BIA */
  const D = B.bia, H = D.horizonte;
  const zeitraumH = tage * 24;
  if (H[H.length - 1].stunden !== zeitraumH) fehler.push("BCM BIA: längster Zeithorizont entspricht nicht dem abzusichernden Zeitraum");
  if (D.szenarien.length < 5) fehler.push("BCM BIA: mindestens fünf Schadensszenarien (Kap. 7.1.2)");
  const mtpd = {};
  for (const p of D.prozesse) {
    if (p.profil.length !== H.length) fehler.push(`BCM BIA ${p.id}: Profil passt nicht zu den Zeithorizonten`);
    for (let i = 1; i < p.profil.length; i++) if (p.profil[i] < p.profil[i - 1]) fehler.push(`BCM BIA ${p.id}: Schadenspotenzial sinkt mit der Zeit`);
    const idx = p.profil.findIndex((w) => w >= D.untragbar);
    const erwartet = idx < 0 ? "nein" : String(H[idx].stunden);
    if (p.loesung !== erwartet) fehler.push(`BCM BIA ${p.id}: MTPD erwartet ${erwartet}, hinterlegt ${p.loesung}`);
    if (idx >= 0) mtpd[p.id] = H[idx].stunden;
  }
  const rtoProzess = {};
  for (const t of D.rto) {
    const gp = t.titel.slice(0, 3);
    if (mtpd[gp] !== t.mtpd) fehler.push(`BCM BIA ${t.id}: MTPD ${t.mtpd} weicht von Übung 1 ab`);
    const isoliert = t.mtpd - rz;
    const erw = t.abhaengig ? Math.min(isoliert, t.mtpd - rz, (mtpd[t.abhaengig] || Infinity) - rz) : isoliert;
    if (Number(t.loesung) !== erw) fehler.push(`BCM BIA ${t.id}: RTO erwartet ${erw}, hinterlegt ${t.loesung}`);
    if (!(Number(t.loesung) < t.mtpd)) fehler.push(`BCM BIA ${t.id}: RTO muss kleiner als MTPD sein`);
    rtoProzess[gp] = Math.min(rtoProzess[gp] || Infinity, Number(t.loesung));
  }
  for (const r of D.ressourcen) {
    const kritisch = r.prozesse.filter((g) => rtoProzess[g] !== undefined);
    const erw = kritisch.length ? String(Math.min(...kritisch.map((g) => rtoProzess[g]))) : "keine";
    if (r.loesung !== erw) fehler.push(`BCM BIA Ressource ${r.id}: RTO erwartet ${erw} (Minimalprinzip), hinterlegt ${r.loesung}`);
  }
  for (const g of Object.keys(mtpd)) if (!D.notbetrieb[g]) fehler.push(`BCM BIA: Notbetriebsniveau für ${g} fehlt`);
  /* Station 5: Soll-Ist-Vergleich */
  for (const v of B.sollist) {
    const r = D.ressourcen.find((x) => x.id === v.res);
    if (!r) { fehler.push(`BCM Soll-Ist ${v.id}: Ressource ${v.res} nicht in der BIA`); continue; }
    if (r.loesung === "keine") fehler.push(`BCM Soll-Ist ${v.id}: Ressource ist nicht zeitkritisch`);
    const soll = v.art === "rpo" ? parseFloat(r.rpo) : Number(r.loesung);
    if (v.soll !== soll) fehler.push(`BCM Soll-Ist ${v.id}: Soll ${v.soll} weicht von der BIA (${soll}) ab`);
    const erw = v.ist === null ? "unbekannt" : v.ist > v.soll ? v.art : "ok";
    if (v.loesung !== erw) fehler.push(`BCM Soll-Ist ${v.id}: erwartet ${erw}, hinterlegt ${v.loesung}`);
  }
  for (const r of D.ressourcen.filter((x) => x.loesung !== "keine")) if (!B.sollist.some((v) => v.res === r.id && v.art === "rto")) fehler.push(`BCM Soll-Ist: zeitkritische Ressource ${r.id} fehlt`);
  /* Station 6: BCM-Risikoanalyse */
  for (const g of B.risiko.gefaehrdungen) {
    const ref = GS.gefaehrdungen.find((x) => x.id === g.id);
    if (!ref) { fehler.push(`BCM Risiko: ${g.id} unbekannt`); continue; }
    const erw = ref.gw.includes("a") ? "ja" : "nein";
    if (g.loesung !== erw) fehler.push(`BCM Risiko ${g.id}: nur Gefährdungen mit Bezug zur Verfügbarkeit sind relevant (erwartet ${erw})`);
  }
  opt(B.risiko.risiken, ["vermeidung", "reduktion", "transfer", "akzeptanz"], "Risikobehandlung");
  /* Station 7: BC-Strategien */
  const lueckenIds = B.sollist.filter((v) => v.loesung !== "ok").map((v) => v.id);
  for (const k of B.strategien.kandidaten) {
    for (const l of k.luecken) if (!lueckenIds.includes(l)) fehler.push(`BCM Strategie ${k.id}: ${l} ist keine Lücke aus dem Soll-Ist-Vergleich`);
    if (k.risiko && !B.risiko.risiken.some((r) => r.id === k.risiko)) fehler.push(`BCM Strategie ${k.id}: Risiko ${k.risiko} unbekannt`);
    for (const l of k.luecken) {
      const v = B.sollist.find((x) => x.id === l);
      if (v && v.art === "rto" && k.rto !== undefined && k.rto !== v.soll) fehler.push(`BCM Strategie ${k.id}: RTO weicht von ${l} ab`);
      if (v && v.art === "rpo" && k.rpo !== undefined && k.rpo !== v.soll) fehler.push(`BCM Strategie ${k.id}: RPO weicht von ${l} ab`);
    }
    const erw = (k.rta !== undefined && k.rta > k.rto) || (k.rpa !== undefined && k.rpa > k.rpo) ? "verfehlt"
      : k.kapazitaet !== undefined && k.kapazitaet < k.niveau ? "niveau" : k.gemeinsam ? "restrisiko" : "geeignet";
    if (k.loesung !== erw) fehler.push(`BCM Strategie ${k.id}: erwartet ${erw}, hinterlegt ${k.loesung}`);
  }
  for (const l of lueckenIds) if (!B.strategien.kandidaten.some((k) => k.loesung === "geeignet" && k.luecken.includes(l))) fehler.push(`BCM Strategie: Lücke ${l} ohne geeignete Strategie`);
  opt(B.strategien.bausteine, ["vorsorge", "loesung", "notfall"], "Baustein");
  /* Station 8: Pläne */
  opt(B.plaene.zuordnung, ["gfp", "wap", "wiederherstellung"], "Plan");
  opt(B.plaene.inhalte, ["ja", "nein"], "GFP-Inhalt");
  for (const g of Object.keys(mtpd)) if (!B.plaene.landkarte.some((p) => p.art === "GFP" && p.bezug.includes(g))) fehler.push(`BCM Pläne: kein GFP für zeitkritischen Prozess ${g}`);
  /* Station 9 und 10 */
  opt(B.ueben.ziele, ["planbesprechung", "stabsuebung", "stabsrahmen", "alarmierung", "funktionstest"], "Übungsziel");
  for (const k of ["planbesprechung", "stabsuebung", "stabsrahmen", "alarmierung", "funktionstest"]) if (!B.ueben.ziele.some((z) => z.loesung === k)) fehler.push(`BCM Üben: keine Übung zur Übungsart ${k}`);
  const planArten = new Set(B.ueben.jahresplan.map((j) => j.art));
  for (const a of ["Alarmierungsübung", "Funktionstest", "Stabsübung"]) if (!planArten.has(a)) fehler.push(`BCM Üben: Jahresübungsplan ohne ${a}`);
  opt(B.verbesserung.bericht, ["ja", "nein"], "Managementbericht");
  opt(B.verbesserung.befunde, ["korrektur", "verbesserung"], "Befund");
  for (const m of B.verbesserung.massnahmen) for (const f of ["id", "bedarf", "ursache", "massnahme", "zustaendig", "termin", "prio"]) if (!m[f]) fehler.push(`BCM Maßnahmenplan ${m.id}: ${f} fehlt (Kap. 15.2)`);
  const kKorr = B.verbesserung.befunde.filter((b) => b.loesung === "korrektur").length, kPlan = B.verbesserung.massnahmen.filter((m) => /-K-/.test(m.id)).length;
  if (kKorr !== kPlan) fehler.push(`BCM Maßnahmenplan: ${kKorr} Korrekturbedarfe, aber ${kPlan} Korrekturmaßnahmen`);
}

/* Station 8: Risiko */
const gids = new Set(GS.gefaehrdungen.map((g) => g.id));
if (GS.gefaehrdungen.length !== 47) fehler.push(`Es müssen 47 elementare Gefährdungen sein, gefunden: ${GS.gefaehrdungen.length}`);
const RI = fb.risiko;
if (RI) {
  for (const e of RI.uebersicht.eintraege) if (!gids.has(e.g)) fehler.push(`Gefährdungsübersicht: unbekannt ${e.g}`);
  const MX = GS.risikoMatrix;
  for (const r of RI.risiken) {
    if (!ids.has(r.ziel)) fehler.push(`Risiko ${r.id}: unbekanntes Zielobjekt`);
    if (!gids.has(r.g)) fehler.push(`Risiko ${r.id}: unbekannte Gefährdung ${r.g}`);
    if (!MX.haeufigkeit.includes(r.h) || !MX.schaden.includes(r.s)) fehler.push(`Risiko ${r.id}: ungültige Einstufung`);
  }
  for (const rg of RI.register) {
    if (!RI.risiken.some((r) => r.id === rg.id)) fehler.push(`Register: unbekanntes Risiko ${rg.id}`);
    if (!MX.haeufigkeit.includes(rg.nachher.h) || !MX.schaden.includes(rg.nachher.s)) fehler.push(`Register ${rg.id}: ungültige Nachher-Einstufung`);
  }
  for (const e of RI.entscheidungen) if (!["A", "B", "C", "D"].includes(e.option)) fehler.push(`Entscheidung ${e.id}: ungültige Option`);
}

/* Animationen: jede Definition baut sich aus den Daten auf, alle Schritte verweisen auf vorhandene Elemente */
for (const id of Object.keys(GS.animationen)) {
  try { fehler.push(...GS.animationPruefen(id)); } catch (e) { fehler.push(`Animation ${id}: ${e.message}`); }
}
{
  const animIds = new Set(Object.keys(GS.animationen));
  const dateien = fs.readdirSync(path.join(root, "js/modules")).map((f) => path.join("js/modules", f)).concat(["js/app.js"]);
  for (const f of dateien)
    for (const m of fs.readFileSync(path.join(root, f), "utf8").matchAll(/ui\.animation\("([^"]+)"\)/g))
      if (!animIds.has(m[1])) fehler.push(`${f}: unbekannte Animation ${m[1]}`);
}

/* Glossar: eindeutige Kennungen und Schreibweisen, vollständige Einträge */
{
  const ids = new Set(), formen = new Map();
  for (const g of GS.glossar) {
    if (ids.has(g.id)) fehler.push(`Glossar: doppelte Kennung ${g.id}`);
    ids.add(g.id);
    if (!g.begriff || !g.text || !g.quelle) fehler.push(`Glossar ${g.id}: Begriff, Text oder Quelle fehlt`);
    for (const f of [g.begriff, ...(g.varianten || [])]) {
      if (formen.has(f)) fehler.push(`Glossar: „${f}“ gehört zu ${formen.get(f)} und ${g.id}`);
      formen.set(f, g.id);
    }
  }
}

/* BCMS-Stufen: jede BCM-Station hat eine Geltungsangabe mit gültigen Codes (Abbildung 11 von BSI-Standard 200-4) */
for (const st of GS.bcm.stationen) {
  if (!st.stufen || !st.stufen.length) fehler.push(`BCM-Station ${st.id}: Angabe zu den BCMS-Stufen fehlt`);
  for (const t of st.stufen || []) {
    if (!/^(RAS|AS|RA|R)$/.test(t.gilt)) fehler.push(`BCM-Station ${st.id}: ungültige Stufenangabe ${t.gilt} bei „${t.teil}“`);
    if (t.gilt === "AS" && /risiko|strategien/.test(st.id) && !t.reaktiv) fehler.push(`BCM-Station ${st.id}: Hinweis, was das Reaktiv-BCMS stattdessen tut, fehlt`);
  }
}
{
  const S = GS.bcm.stufen;
  if (S.dimensionen.map((d) => d.stufe).join("") !== "RAS" || S.vergleich.length !== 3) fehler.push("BCMS-Stufen: Dimensionen oder Vergleich unvollständig");
  if (!S.pfade.every((p) => S.namen[p.von] && S.namen[p.nach])) fehler.push("BCMS-Stufen: Übergang mit unbekannter Stufe");
  if (S.kriterienTabelle.length !== 5 || !S.kriterienTabelle.every((k) => k.A || k.S)) fehler.push("BCMS-Stufen: Tabelle 3 unvollständig");
}

if (fehler.length) {
  console.error("Datenprüfung fehlgeschlagen:\n- " + fehler.join("\n- "));
  process.exit(1);
}
console.log(`Datenprüfung ok: ${ids.size} Objekte, ${GS.methoden.length} Vorgehensweisen, ${GS.stationen.length} Stationen der Standard-Absicherung, ${Object.keys(GS.animationen).length} Animationen, ${GS.glossar.length} Glossarbegriffe.`);
