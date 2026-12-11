#!/usr/bin/env node
/*
 * Umbruchprüfung für schmale Bildschirme
 *
 * Lädt jede Seite und jeden Reiter in Handybreiten, auch mit vergrößerter Schrift (wie bei
 * vergrößerter Systemschrift auf Android), und meldet zusammengehörige Angaben, die über zwei
 * Zeilen laufen – etwa „BSI-Standard 200-|4“, „Kap. |3“, „24 |Std.“ oder „z. |B.“.
 * Die Muster sind bewusst unabhängig von js/typografie.js formuliert, damit der Test auch
 * Lücken in dessen Mustern findet.
 *
 * Aufruf: node tests/umbruch-check.mjs
 * Optional: CHROME_PATH=/pfad/zu/chrome (sonst der von Playwright installierte Chromium)
 */
import { chromium } from "playwright";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = pathToFileURL(path.join(root, "index.html")).href;
const ANSICHTEN = [
  { breite: 360, schrift: "100%" },
  { breite: 412, schrift: "125%" }
];

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const funde = new Map();
let geprueft = 0;

for (const a of ANSICHTEN) {
  const page = await browser.newPage({ viewport: { width: a.breite, height: 800 }, isMobile: true, hasTouch: true });
  await page.goto(base);
  await page.waitForTimeout(100);
  const nav = await page.$$eval("#nav a[href]", (as) => [...new Set(as.map((x) => x.getAttribute("href")))]);
  const methoden = nav.filter((h) => /^#\/[a-z]+$/.test(h) && !["#/vergleich", "#/glossar", "#/pfad", "#/fallbeispiel", "#/mappen", "#/aenderungen"].includes(h));
  const seiten = nav.concat(methoden.flatMap((h) => [h + "/abschlusstest", h + "/wiederholen", h + "/mappe", h + "/audit"]), ["#/pfad/mappe", "#/aenderungen"]);
  const ziele = [];
  for (const h of seiten) {
    await page.goto(base + h);
    await page.waitForTimeout(40);
    const tabs = await page.$$eval("[role=tab][data-tab]", (l) => l.map((t) => t.getAttribute("data-tab")));
    if (tabs.length) tabs.forEach((t) => ziele.push(`${h.replace(/\/$/, "")}/${t}`));
    else ziele.push(h);
  }
  for (const h of ziele) {
    await page.goto(base + h);
    await page.waitForTimeout(50);
    await page.addStyleTag({ content: `html{font-size:${a.schrift}}` });
    await page.waitForTimeout(20);
    geprueft++;
    const r = await page.evaluate(() => {
      const einheit = "%|Std\\.|Stunden?|h|Tagen?|Tage|Wochen?|Monaten?|Monate|Mio\\.|€|Clients?|Geräte|Fragen|Mitarbeitende";
      const muster = [
        /(?:BSI-Standard|Standard|Kap\.|Kapitel|Station|Stationen|Schritt|Welle|ISO|Nr\.|Abs\.|Anhang|Tabelle|Version)\s\d[\d.,]*(?:[-–]\d+(?:\.\d+)*)?/g,
        new RegExp("\\d[\\d.,]*\\s(?:" + einheit + ")(?![\\p{L}\\p{N}])", "gu"),
        /\b\d+ von \d+\b/g,
        /\b\d+(?:\.\d+)*[-–]\d+(?:\.\d+)*\b/g,
        /\bG \d\.\d+\b/g,
        /\b(?:z|u|d|o|s|v)\. (?:B|a|h|Ä|g|u)\./g
      ];
      const out = [];
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const n = w.currentNode, el = n.parentElement;
        if (!el || el.closest("svg, script, style, [hidden], .sr-only, details:not([open]) > :not(summary)")) continue;
        if (!el.getClientRects().length) continue;
        for (const re of muster) {
          re.lastIndex = 0;
          let m;
          while ((m = re.exec(n.nodeValue))) {
            const rg = document.createRange();
            rg.setStart(n, m.index);
            rg.setEnd(n, m.index + m[0].length);
            const zeilen = new Set([...rg.getClientRects()].filter((x) => x.width > 0).map((x) => Math.round(x.top)));
            if (zeilen.size > 1) out.push(m[0]);
          }
        }
      }
      return out;
    });
    for (const x of r) {
      const k = `„${x}“`;
      if (!funde.has(k)) funde.set(k, new Set());
      funde.get(k).add(`${a.breite} px/${a.schrift} ${h}`);
    }
  }
  await page.close();
}
await browser.close();

if (funde.size) {
  console.error(`Umbruchprüfung: ${funde.size} Angaben laufen über zwei Zeilen:`);
  for (const [k, v] of funde) console.error(`- ${k} ← ${[...v].slice(0, 3).join(" | ")}${v.size > 3 ? ` (+${v.size - 3})` : ""}`);
  console.error("Abhilfe: Muster in js/typografie.js ergänzen oder den Text umstellen.");
  process.exit(1);
}
console.log(`Umbruchprüfung ok: ${geprueft} Ansichten in ${ANSICHTEN.length} Einstellungen ohne getrennte Angaben.`);
