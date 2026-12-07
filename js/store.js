/* Persistenter Lernstand im localStorage (fehlertolerant) */
window.GS = window.GS || {};

GS.store = (function () {
  var KEY = "gs-lernapp-v1";
  var mem = {};

  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      mem = raw ? JSON.parse(raw) : {};
    } catch (e) {
      mem = {};
    }
  }

  function save() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(mem));
    } catch (e) {
      /* z. B. privater Modus – Zustand bleibt nur im Speicher */
    }
  }

  load();

  return {
    get: function (key, fallback) {
      return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : fallback;
    },
    set: function (key, value) {
      mem[key] = value;
      save();
    },
    reset: function () {
      mem = {};
      save();
    },
    exportJSON: function () {
      return JSON.stringify(mem, null, 2);
    }
  };
})();
