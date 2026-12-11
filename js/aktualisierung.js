/*
 * Neues Release erkennen: Die veröffentlichte Seite enthält version.json (tools/build-site.mjs).
 * Weicht sie von der geladenen Version ab, liegt eine alte index.html im Browser-Cache.
 * Dann wird die Seite einmal mit ?v=<neue Version> neu geladen; diese Adresse kennt der Cache nicht,
 * und alle Dateien kommen über ihre neuen ?v=-Verweise frisch vom Server.
 * Lokal (file://) und ohne version.json passiert nichts.
 */
(function () {
  if (!/^https?:$/.test(location.protocol) || !window.fetch || !window.GS || !GS.version) return;
  fetch("version.json?t=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.version || d.version === GS.version) return;
      var schon = null;
      try { schon = sessionStorage.getItem("gs-neu-geladen"); } catch (e) { /* ohne Speicher */ }
      if (schon === d.version) return;
      try { sessionStorage.setItem("gs-neu-geladen", d.version); } catch (e) { /* ohne Speicher */ }
      location.replace(location.pathname + "?v=" + encodeURIComponent(d.version) + location.hash);
    })
    .catch(function () { /* offline oder ohne version.json: nichts tun */ });
})();
