#!/usr/bin/env node
/*
 * Layout-Regressionstest
 *
 * Lädt jede Seite und jeden Reiter der App in mehreren Breiten und prüft:
 *  - keine JavaScript-Fehler oder Konsolenfehler/-warnungen
 *  - keine zusammengefallenen Tabellen (schmaler als 60 % des Containers,
 *    Monospace-Schrift oder display ≠ table)
 *  - kein waagerechtes Überlaufen der Seite (Inhalte breiter als das Fenster)
 *
 * Die Seiten und Reiter werden aus der Navigation der App ermittelt, nicht fest verdrahtet.
 *
 * Aufruf: node tests/layout-check.mjs
 * Optional: CHROME_PATH=/pfad/zu/chrome (sonst der von Playwright installierte Chromium)
 * Optional: LAYOUT_FONT="DejaVu Sans" erzwingt eine Schrift, z. B. um die breitere
 *           Ersatzschrift des CI-Runners lokal nachzustellen
 */
import { chromium } from "playwright";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const base = pathToFileURL(path.join(root, "index.html")).href;
const BREITEN = [
  { name: "mobil", width: 390, height: 844 },
  { name: "tablet", width: 1040, height: 900 },
  { name: "desktop", width: 1440, height: 900 }
];
/* Tabellen, die bewusst schmal oder anders aufgebaut sind */
const AUSNAHMEN = ["rmatrix", "mini"];

const FONT = process.env.LAYOUT_FONT;
async function schrift(page) {
  if (FONT) await page.addStyleTag({ content: `*{font-family:${JSON.stringify(FONT)},sans-serif !important}` });
}
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const fehler = [];
let geprueft = 0;

for (const b of BREITEN) {
  const page = await browser.newPage({ viewport: { width: b.width, height: b.height } });
  let ort = "";
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") fehler.push(`[${b.name}] ${ort}: Konsole (${m.type()}): ${m.text()}`);
  });
  page.on("pageerror", (e) => fehler.push(`[${b.name}] ${ort}: JavaScript-Fehler: ${e.message}`));

  await page.goto(base);
  const navSeiten = await page.$$eval("#nav a[href]", (as) => [...new Set(as.map((a) => a.getAttribute("href")))]);
  /* Lernkontrolle je Vorgehensweise (nicht im Menü verlinkt) */
  const methoden = navSeiten.filter((h) => /^#\/[a-z]+$/.test(h) && !["#/vergleich", "#/glossar", "#/pfad"].includes(h));
  const seiten = navSeiten.concat(methoden.flatMap((h) => [h + "/abschlusstest", h + "/wiederholen", h + "/mappe", h + "/audit"]), ["#/pfad/mappe"]);

  for (const hash of seiten) {
    ort = hash;
    await page.goto(base + hash);
    await schrift(page);
    await page.waitForTimeout(80);
    const tabs = await page.$$eval(".tab[data-tab]", (ts) => ts.map((t) => t.getAttribute("data-tab")));
    const ziele = tabs.length ? tabs.map((t) => `${hash.replace(/\/$/, "")}/${t}`) : [hash];

    for (const ziel of ziele) {
      ort = ziel;
      await page.goto(base + ziel);
      await schrift(page);
      await page.waitForTimeout(80);
      geprueft++;
      const befund = await page.evaluate((ausnahmen) => {
        const probleme = [];
        document.querySelectorAll("main table").forEach((t) => {
          if (ausnahmen.some((a) => t.classList.contains(a))) return;
          const cs = getComputedStyle(t);
          const w = t.getBoundingClientRect().width;
          const par = t.parentElement.getBoundingClientRect().width;
          if (cs.display !== "table") probleme.push(`Tabelle .${t.className} hat display:${cs.display}`);
          else if (par > 0 && w < 0.6 * par) probleme.push(`Tabelle .${t.className} nur ${Math.round(w)} von ${Math.round(par)} px breit`);
          if (/mono/i.test(cs.fontFamily)) probleme.push(`Tabelle .${t.className} in Monospace-Schrift`);
        });
        /* Karten, die untereinander stehen, brauchen sichtbaren Abstand */
        const karten = [...document.querySelectorAll("main .card")].filter((k) => k.offsetParent && !k.closest(".card:not(:scope)") );
        karten.forEach((a) => {
          const ra = a.getBoundingClientRect();
          let naechste = null;
          karten.forEach((c) => {
            if (c === a || a.contains(c) || c.contains(a)) return;
            const rc = c.getBoundingClientRect();
            const ueberlapp = Math.min(ra.right, rc.right) - Math.max(ra.left, rc.left);
            if (ueberlapp < 20 || rc.top < ra.bottom - 1) return;
            if (!naechste || rc.top < naechste.top) naechste = rc;
          });
          if (naechste && naechste.top - ra.bottom < 8) {
            const titel = (a.querySelector("h2, h3, .kicker") || a).textContent.trim().slice(0, 40);
            probleme.push(`Karte „${titel}“ hat nur ${Math.round(naechste.top - ra.bottom)} px Abstand zur nächsten Karte`);
          }
        });
        const doc = document.documentElement;
        if (doc.scrollWidth > window.innerWidth + 1) probleme.push(`Seite läuft waagerecht über (${doc.scrollWidth} > ${window.innerWidth} px)`);
        return probleme;
      }, AUSNAHMEN);
      befund.forEach((p) => fehler.push(`[${b.name}] ${ziel}: ${p}`));
    }
  }
  await page.close();
}
await browser.close();

if (fehler.length) {
  console.error(`Layout-Prüfung fehlgeschlagen (${fehler.length} Befund(e) bei ${geprueft} Ansichten):\n- ` + fehler.join("\n- "));
  process.exit(1);
}
console.log(`Layout-Prüfung ok: ${geprueft} Ansichten in ${BREITEN.length} Breiten ohne Befund.`);
