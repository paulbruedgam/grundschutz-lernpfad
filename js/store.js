/*
 * Persistenter Lernstand im localStorage (fehlertolerant).
 * Jede Vorgehensweise hat einen eigenen Bereich: Schlüssel werden intern als "<methode>/<schluessel>"
 * abgelegt. get/set arbeiten im Bereich der aktiven Methode (setMethode, vom Router gesetzt).
 * Schema 1 (bis 0.4.x) kannte nur die Standard-Absicherung; dessen Schlüssel wandern nach "standard/".
 */
window.GS = window.GS || {};

GS.store = (function () {
  var KEY = "gs-lernapp-v1";
  var SCHEMA = 2;
  var mem = {};
  var methode = "standard";
  /* Im Vortragsmodus arbeitet die App mit einem leeren, flüchtigen Stand; der Lernstand bleibt unberührt */
  var fluechtig = false;

  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      mem = raw ? JSON.parse(raw) : {};
    } catch (e) {
      mem = {};
    }
    if (!mem || typeof mem !== "object") mem = {};
    migrieren();
  }

  function migrieren() {
    if (mem._schema === SCHEMA) return;
    var neu = { _schema: SCHEMA };
    Object.keys(mem).forEach(function (k) {
      if (k === "_schema") return;
      neu[k.indexOf("/") > 0 ? k : "standard/" + k] = mem[k];
    });
    mem = neu;
    save();
  }

  function save() {
    if (fluechtig) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(mem));
    } catch (e) {
      /* z. B. privater Modus – Zustand bleibt nur im Speicher */
    }
  }

  function hat(k) { return Object.prototype.hasOwnProperty.call(mem, k); }

  load();

  return {
    setMethode: function (id) { methode = id; },
    /* Vortragsmodus: true = leerer Stand nur im Speicher, false = gespeicherten Lernstand wieder laden */
    fluechtig: function (an) {
      if (an === fluechtig) return;
      fluechtig = an;
      if (an) mem = { _schema: SCHEMA }; else load();
    },
    istFluechtig: function () { return fluechtig; },
    methode: function () { return methode; },
    get: function (key, fallback) {
      var k = methode + "/" + key;
      return hat(k) ? mem[k] : fallback;
    },
    set: function (key, value) {
      mem[methode + "/" + key] = value;
      save();
    },
    /* Lesen im Bereich einer anderen Methode (z. B. Fortschritt auf der Startseite) */
    getIn: function (m, key, fallback) {
      var k = m + "/" + key;
      return hat(k) ? mem[k] : fallback;
    },
    /* Bereichsübergreifende Werte (z. B. Lernbegleiter): Schlüssel "<bereich>/<schluessel>" */
    getGlobal: function (bereich, key, fallback) {
      var k = bereich + "/" + key;
      return hat(k) ? mem[k] : fallback;
    },
    setGlobal: function (bereich, key, value) {
      mem[bereich + "/" + key] = value;
      save();
    },
    resetMethode: function (m) {
      Object.keys(mem).forEach(function (k) { if (k.indexOf(m + "/") === 0) delete mem[k]; });
      save();
    },
    reset: function () {
      mem = { _schema: SCHEMA };
      save();
    },
    exportJSON: function () {
      return JSON.stringify(mem, null, 2);
    },
    /* Import eines exportierten Lernstands; ersetzt den aktuellen Stand. Gibt false zurück, wenn die Datei ungültig ist. */
    importJSON: function (text) {
      var daten;
      try { daten = JSON.parse(text); } catch (e) { return false; }
      if (!daten || typeof daten !== "object" || Array.isArray(daten)) return false;
      var gueltig = Object.keys(daten).every(function (k) { return k === "_schema" || /^[a-z]+\//.test(k); });
      if (!gueltig) return false;
      mem = daten;
      migrieren();
      save();
      return true;
    }
  };
})();
