#!/usr/bin/env node
/*
 * Barrierefreiheitsprüfung mit axe-core
 *
 * Lädt jede Seite und jeden Reiter der App (aus der Navigation ermittelt) und prüft sie
 * gegen die axe-Regeln für WCAG 2.0/2.1/2.2 A und AA sowie die Best Practices von axe. Zusätzlich wird jede Übung einmal mit
 * angezeigter Lösung und geprüftem Ergebnis untersucht, damit auch die Rückmeldungen erfasst sind.
 * Außerdem wird je Station die Reiterleiste per Tastatur bedient (Pfeil rechts, Enter). Animationen werden per Tastatur
 * (Enter auf „Weiter“) bis zum letzten Schritt durchlaufen und dort erneut geprüft.
 *
 * Aufruf: node tests/a11y-check.mjs
 * Optional: CHROME_PATH=/pfad/zu/chrome
 */
import { chromium } from "playwright";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const axePfad = require.resolve("axe-core/axe.min.js");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = pathToFileURL(path.join(root, "index.html")).href;
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const befunde = new Map();
let geprueft = 0;

async function pruefe(ort) {
  await page.addScriptTag({ path: axePfad });
  const r = await page.evaluate(async (tags) => {
    const res = await window.axe.run(document, { runOnly: { type: "tag", values: tags }, resultTypes: ["violations"] });
    return res.violations.map((v) => ({ id: v.id, impact: v.impact, hilfe: v.help, ziele: v.nodes.slice(0, 3).map((n) => n.target.join(" ")) }));
  }, TAGS);
  geprueft++;
  for (const v of r) {
    const k = v.id;
    if (!befunde.has(k)) befunde.set(k, { ...v, orte: [] });
    befunde.get(k).orte.push(ort);
  }
}

await page.goto(base);
const seiten = (await page.$$eval("#nav a[href]", (as) => [...new Set(as.map((a) => a.getAttribute("href")))])).concat(["#/aenderungen"]);
for (const hash of seiten) {
  await page.goto(base + hash);
  await page.waitForTimeout(60);
  const tabs = await page.$$eval("[role=tab][data-tab]", (ts) => ts.map((t) => t.getAttribute("data-tab")));
  const ziele = tabs.length ? tabs.map((t) => `${hash.replace(/\/$/, "")}/${t}`) : [hash];
  /* Tastaturbedienung der Reiter: Pfeil rechts, Enter → zweiter Reiter derselben Station */
  if (tabs.length > 1) {
    await page.focus("[role=tab][aria-selected=true]");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Enter");
    await page.waitForTimeout(60);
    const ist = await page.evaluate(() => location.hash);
    const soll = `${hash.replace(/\/$/, "")}/${tabs[1]}`;
    if (ist !== soll) {
      const k = "reiter-tastatur";
      if (!befunde.has(k)) befunde.set(k, { id: k, impact: "serious", hilfe: "Reiter sind per Tastatur nicht korrekt bedienbar", ziele: [`erwartet ${soll}, erhalten ${ist}`], orte: [] });
      befunde.get(k).orte.push(hash);
    }
  }
  for (const ziel of ziele) {
    await page.goto(base + ziel);
    await page.waitForTimeout(60);
    await pruefe(ziel);
    const anzahl = await page.$$eval("[data-anim]", (l) => l.length);
    for (let a = 0; a < anzahl; a++) {
      const box = `[data-anim]:nth-of-type(n) >> nth=${a}`;
      const n = await page.locator(box).locator(".anim-alle li").count();
      for (let i = 1; i < n; i++) {
        await page.locator(box).locator('[data-anim-act="weiter"]').focus();
        await page.keyboard.press("Enter");
      }
      await page.waitForTimeout(900);
      const zaehler = await page.locator(box).locator(".anim-zaehler").textContent();
      if (zaehler !== `Schritt ${n} von ${n}`) {
        const k = "animation-tastatur";
        if (!befunde.has(k)) befunde.set(k, { id: k, impact: "serious", hilfe: "Animation ist per Tastatur nicht bis zum Ende bedienbar", ziele: [zaehler], orte: [] });
        befunde.get(k).orte.push(ziel);
      }
      await pruefe(ziel + " (Animation, letzter Schritt)");
    }
    if (await page.$('[data-act="loesung"]')) {
      await page.click('[data-act="loesung"]');
      await page.waitForTimeout(40);
      if (await page.$('[data-act="pruefen"]')) await page.click('[data-act="pruefen"]');
      /* Nach dem Neuzeichnen bleibt die Scrollposition erhalten; Elemente unter der festen Kopfzeile wertet axe sonst als verdeckt */
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(40);
      await pruefe(ziel + " (gelöst)");
    }
  }
}
/* Lernkontrolle (Abschlusstest offen und ausgewertet, Wiederholungsmodus) und Dokumentenmappe */
for (const h of seiten.filter((x) => /^#\/[a-z]+$/.test(x) && !["#/vergleich", "#/glossar", "#/pfad", "#/fallbeispiel", "#/mappen", "#/aenderungen"].includes(x))) {
  await page.goto(base + h + "/abschlusstest");
  await page.waitForTimeout(60);
  await pruefe(h + "/abschlusstest");
  const n = await page.$$eval("form.test fieldset", (l) => l.length);
  for (let i = 0; i < n; i++) await page.check(`input[name="t${i}"][value="0"]`);
  await page.click('[data-test="auswerten"]');
  await page.waitForTimeout(40);
  await pruefe(h + "/abschlusstest (ausgewertet)");
  await page.goto(base + h + "/wiederholen");
  await page.waitForTimeout(60);
  await pruefe(h + "/wiederholen");
  await page.goto(base + h + "/mappe");
  await page.waitForTimeout(100);
  await pruefe(h + "/mappe");
  await page.goto(base + h + "/audit");
  await page.waitForTimeout(80);
  await pruefe(h + "/audit");
  if (await page.$('[data-act="loesung"]')) {
    await page.click('[data-act="loesung"]');
    await page.waitForTimeout(60);
    await pruefe(h + "/audit (gelöst)");
  }
}
/* Gemeinsame Mappe des Gesamtpfads */
await page.goto(base + "#/pfad/mappe");
await page.waitForTimeout(150);
await pruefe("#/pfad/mappe");

/* Glossar: geöffnete Erklärung prüfen, Schließen mit Escape gibt den Fokus an den Begriff zurück */
await page.goto(base + "#/standard/station/schutzbedarf/grundlagen");
await page.waitForTimeout(60);
await page.focus("button.gl");
await page.keyboard.press("Enter");
await pruefe("Glossar-Erklärung geöffnet");
await page.keyboard.press("Escape");
const glOk = await page.evaluate(() => document.activeElement.classList.contains("gl") && !document.querySelector(".gl-pop:not([hidden])"));
if (!glOk) befunde.set("glossar-tastatur", { id: "glossar-tastatur", impact: "serious", hilfe: "Glossar-Erklärung lässt sich nicht per Tastatur schließen", ziele: [], orte: ["#/standard/station/schutzbedarf/grundlagen"] });
/* Vortragsmodus (zuletzt, weil er für die Sitzung gemerkt wird): Animation und Übung mit eingeblendeter Lösung */
await page.goto(base + "#/standard/station/schutzbedarf/grundlagen");
await page.waitForTimeout(60);
await page.click(".vortrag-knopf");
await page.waitForTimeout(150);
await pruefe("Vortragsmodus: Grundlagen mit Animation");
await page.goto(base + "#/standard/station/struktur/gruppen");
await page.waitForTimeout(80);
await page.keyboard.press("l");
await page.waitForTimeout(80);
await pruefe("Vortragsmodus: Übung mit eingeblendeter Lösung");
await browser.close();

if (befunde.size) {
  for (const v of befunde.values()) {
    console.error(`✗ ${v.id} (${v.impact}): ${v.hilfe}\n    z. B. ${v.ziele.join(" | ")}\n    auf ${v.orte.length} Ansicht(en), u. a. ${v.orte.slice(0, 3).join(", ")}`);
  }
  console.error(`Barrierefreiheit: ${befunde.size} Regelverstöße in ${geprueft} Ansichten.`);
  process.exit(1);
}
console.log(`Barrierefreiheit ok: ${geprueft} Ansichten ohne Verstoß gegen WCAG 2.2 AA und axe-Best-Practices.`);
