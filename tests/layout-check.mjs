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
  { name: "desktop", width: 1440, height: 900 },
  { name: "breit", width: 1680, height: 1000 }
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
  const methoden = navSeiten.filter((h) => /^#\/[a-z]+$/.test(h) && !["#/vergleich", "#/glossar", "#/pfad", "#/fallbeispiel", "#/mappen", "#/aenderungen"].includes(h));
  const seiten = navSeiten.concat(methoden.flatMap((h) => [h + "/abschlusstest", h + "/wiederholen", h + "/mappe", h + "/audit"]), ["#/pfad/mappe", "#/aenderungen"]);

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
      /* Übergänge aus, damit keine Zwischenfarben gemessen werden */
      await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important}" });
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
        /* Antwortoptionen: Auswahlfeld und Text als genau zwei Rasterzellen, sonst zerfällt die Zeile */
        document.querySelectorAll("main .quiz-option").forEach((o) => {
          const lose = [...o.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
          if (lose || o.children.length !== 2) probleme.push(`Antwortoption „${o.textContent.trim().slice(0, 30)}“ ist nicht in Auswahlfeld und Text gegliedert`);
        });
        /* Eine Karte braucht Abstand zum sichtbaren Element direkt davor (Tabelle, Animation, Text) */
        document.querySelectorAll("main .card").forEach((k) => {
          if (!k.offsetParent) return;
          let v = k.previousElementSibling;
          while (v && (!v.offsetParent || getComputedStyle(v).position === "absolute")) v = v.previousElementSibling;
          if (!v) return;
          const luecke = k.getBoundingClientRect().top - v.getBoundingClientRect().bottom;
          if (luecke >= 0 && luecke < 8) {
            const titel = (k.querySelector("h2, h3, .kicker") || k).textContent.trim().slice(0, 40);
            probleme.push(`Karte „${titel}“ hat nur ${Math.round(luecke)} px Abstand zum Element davor (${v.tagName.toLowerCase()}.${v.className})`);
          }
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
        /* Design System „Resiliente Klarheit“: nur Farben aus den Tokens, keine Schatten, Terrakotta #D95338 nie als Schriftfarbe */
        const erlaubt = new Set(["edf2f7", "ffffff", "f7fafc", "e6edf5", "cbd5e1", "94a3b8", "64748b", "0f172a", "334155", "1e3a5f", "162c48", "e8eff7",
          "0d6c68", "095451", "e6f4f3", "d95338", "bd432a", "fdf0ed", "e89989", "a23822", "e2e8f0", "1e293b", "b83b22", "99d1ce",
          "8a5a00", "fbf0d6", "a3123a", "f9e1e5", "000000"]);
        const hex = (c) => {
          const m = c && c.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
          if (!m || (m[4] !== undefined && +m[4] === 0)) return null;
          return [m[1], m[2], m[3]].map((x) => (+x).toString(16).padStart(2, "0")).join("");
        };
        const fremd = new Map();
        const merke = (wert, el, eig) => { const h = hex(wert); if (h && !erlaubt.has(h) && !fremd.has(h)) fremd.set(h, `${eig} an ${el.tagName.toLowerCase()}.${[...el.classList].join(".")}`); };
        document.querySelectorAll("body *").forEach((el) => {
          if (!el.getClientRects().length) return;
          const cs = getComputedStyle(el);
          if (cs.visibility === "hidden") return;
          if (cs.boxShadow !== "none") probleme.push(`Schatten an ${el.tagName.toLowerCase()}.${el.className}`);
          if (el.classList.contains("nav-schleier")) return;
          merke(cs.color, el, "Textfarbe");
          merke(cs.backgroundColor, el, "Hintergrund");
          ["Top", "Right", "Bottom", "Left"].forEach((s) => { if (parseFloat(cs["border" + s + "Width"]) > 0) merke(cs["border" + s + "Color"], el, "Rahmen"); });
          if (el instanceof SVGElement) { merke(cs.fill, el, "Füllung"); merke(cs.stroke, el, "Kontur"); }
          if (hex(cs.color) === "d95338" && el.textContent.trim()) probleme.push(`Terrakotta #D95338 als Schriftfarbe (Kontrast unter 4,5 : 1): ${el.textContent.trim().slice(0, 30)}`);
        });
        const primaer = [...document.querySelectorAll("main .btn, main button, main a")].filter((b) => b.getClientRects().length && ["bd432a", "a23822"].includes(hex(getComputedStyle(b).backgroundColor)) && b.textContent.trim().length > 2 && !b.closest(".nr") && !b.classList.contains("ps"));
        if (primaer.length > 1) probleme.push(`${primaer.length} Primär-Buttons: ${primaer.map((b) => b.textContent.trim().slice(0, 25)).join(" | ")}`);
        fremd.forEach((wo, h) => probleme.push(`Farbe #${h} nicht im Design System (${wo})`));
        if (!getComputedStyle(document.body).fontFamily.startsWith('"IBM Plex Sans"')) probleme.push("Grundschrift ist nicht IBM Plex Sans");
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
