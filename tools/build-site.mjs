#!/usr/bin/env node
/*
 * Stellt die App für ein Release in einem Zielordner zusammen (Standard: _site)
 * und versieht alle eigenen statischen Dateien mit der Versionsnummer (?v=<Version>):
 *   - index.html: Stylesheet, Skripte, Favicon, Logo
 *   - css/app.css: Schriften und Bilder in url(...)
 * Zusätzlich entsteht version.json; js/aktualisierung.js vergleicht sie beim Start
 * mit der geladenen Version und lädt bei einem neuen Release einmal neu.
 * So kommt nach einem Update auf einem Webserver keine alte Datei aus dem Browser-Cache.
 * Der Release-Workflow (.github/workflows/release.yml) packt den Ordner als ZIP.
 *
 * Aufruf: node tools/build-site.mjs [zielordner]
 */
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ziel = process.argv[2] || "_site";
const INHALT = ["index.html", "css", "js", "data", "fonts", "img", "LICENSE", "LICENSE-CONTENT"];

const version = (readFileSync("js/version.js", "utf8").match(/GS\.version\s*=\s*"([^"]+)"/) || [])[1];
if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
  console.error("Versionsnummer in js/version.js nicht gefunden.");
  process.exit(1);
}

rmSync(ziel, { recursive: true, force: true });
mkdirSync(ziel, { recursive: true });
for (const e of INHALT) cpSync(e, join(ziel, e), { recursive: true });

const v = encodeURIComponent(version);
const lokal = /^(css|js|data|img|fonts)\//;

/* index.html: src/href auf eigene Dateien */
const htmlPfad = join(ziel, "index.html");
let html = readFileSync(htmlPfad, "utf8");
let anzahl = 0;
html = html.replace(/\b(src|href)="([^"#?]+)"/g, (m, attr, pfad) => {
  if (!lokal.test(pfad)) return m;
  anzahl++;
  return `${attr}="${pfad}?v=${v}"`;
});
writeFileSync(htmlPfad, html);

/* css/app.css: url(...) auf Schriften und Bilder */
const cssPfad = join(ziel, "css", "app.css");
let css = readFileSync(cssPfad, "utf8");
let urls = 0;
css = css.replace(/url\(\s*(["']?)(\.\.\/(?:fonts|img)\/[^"')?#]+)\1\s*\)/g, (m, q, pfad) => {
  urls++;
  return `url(${q}${pfad}?v=${v}${q})`;
});
writeFileSync(cssPfad, css);

/* Kontrolle: keine eigene Datei ohne Versionsangabe, jede Datei vorhanden */
const ohne = [...html.matchAll(/\b(?:src|href)="((?:css|js|data|img|fonts)\/[^"]*)"/g)].map((m) => m[1]).filter((p) => !p.includes("?v="));
const fehlend = [...html.matchAll(/\b(?:src|href)="((?:css|js|data|img|fonts)\/[^"?]+)/g)].map((m) => m[1]).filter((p) => !existsSync(join(ziel, p)));
if (ohne.length || fehlend.length) {
  if (ohne.length) console.error("Ohne Versionsangabe: " + ohne.join(", "));
  if (fehlend.length) console.error("Datei fehlt: " + fehlend.join(", "));
  process.exit(1);
}

writeFileSync(join(ziel, "version.json"), JSON.stringify({ version }) + "\n");
console.log(`Seite in ${ziel}/ zusammengestellt: Version ${version}, ${anzahl} Verweise in index.html und ${urls} in css/app.css versioniert, version.json geschrieben.`);
