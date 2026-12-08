/*
 * Definitionen der schrittweisen Animationen (siehe js/animation.js).
 * Jede Animation ist eine Funktion, die erst beim Anzeigen ausgewertet wird und ihre Werte aus den Daten
 * des Fallbeispiels liest – was die Datenprüfung absichert, stimmt damit auch in der Animation.
 */
window.GS = window.GS || {};
GS.animationen = GS.animationen || {};

/* Standard-Absicherung, Station 5: Vererbung des Schutzbedarfs (Maximumprinzip, Kumulation, Verteilung) */
GS.animationen.vererbung = function () {
  var A = GS.anim, fb = GS.fallbeispiel, sb = fb.schutzbedarf;
  var R = { n: 1, h: 2, sh: 3 };
  function los(liste, id) { return liste.filter(function (x) { return x.id === id; })[0].loesung; }
  function max(ws) {
    var r = {};
    ["v", "i", "a"].forEach(function (g) { r[g] = ws.map(function (w) { return w[g]; }).reduce(function (m, x) { return R[x] > R[m] ? x : m; }, "n"); });
    return r;
  }
  var pa = sb.prozesseAnwendungen, sy = sb.systeme;
  var W = { GP1: los(pa, "GP1"), GP2: los(pa, "GP2"), A1: los(pa, "A1"), A3: los(pa, "A3"), A4: los(pa, "A4") };
  var S2max = max([W.A1, W.A3]), C1max = max([W.A1, W.A4]);
  W.S2 = los(sy, "S2"); W.S4 = los(sy, "S4"); W.C1 = los(sy, "C1"); W.S1 = los(sy, "S1");
  W.R1 = los(sb.raeume, "R1"); W.R2 = los(sb.raeume, "R2");

  var X = { P: 10, A: 190, S: 370, H: 550, R: 730 };
  var P = {
    GP1: [X.P, 40, "Auftragsabwicklung"], GP2: [X.P, 230, "Personalabrechnung"],
    A1: [X.A, 20, "ERP-System"], A4: [X.A, 150, "Verzeichnisdienst"], A3: [X.A, 280, "Lohnbuchhaltung"],
    S2: [X.S, 20, "Datenbankserver"], S4: [X.S, 150, "Domänencontroller"], C1: [X.S, 280, "Clients Verwaltung"],
    S1: [X.H, 85, "Virtualisierungshost"], R1: [X.R, 85, "Serverraum"], R2: [X.R, 280, "Büros Verwaltung"]
  };
  function kante(von, nach) {
    var a = P[von], b = P[nach];
    return A.kante("e-" + von + "-" + nach, a[0] + 150, a[1] + 35, b[0] - 2, b[1] + 35);
  }
  var kanten = [["GP1", "A1"], ["GP1", "A4"], ["GP2", "A3"], ["GP2", "A4"], ["A1", "S2"], ["A3", "S2"], ["A4", "S4"], ["A1", "C1"], ["A4", "C1"], ["S2", "S1"], ["S4", "S1"], ["S1", "R1"], ["C1", "R2"]];
  var svg = A.pfeilMarker() +
    ["Prozesse", "Anwendungen", "IT-Systeme", "Host", "Räume"].map(function (t, i) {
      return '<text class="a-spalte" x="' + (10 + i * 180 + 75) + '" y="12" text-anchor="middle">' + t + "</text>";
    }).join("") +
    kanten.map(function (k) { return kante(k[0], k[1]); }).join("") +
    Object.keys(P).map(function (k) { return A.knoten(k, P[k][0], P[k][1] + 8, P[k][2]); }).join("");
  /* Spaltenköpfe über den Knoten: Knoten um 8 px nach unten versetzt; Kanten entsprechend */
  svg = svg.replace(/(<line[^>]*y1=")(\d+)("[^>]*y2=")(\d+)/g, function (m, a, y1, b, y2) { return a + (+y1 + 8) + b + (+y2 + 8); });

  function e(liste) { return liste.map(function (k) { return "e-" + k[0] + "-" + k[1]; }); }
  function gw(k, w) { return A.gw({ werte: {}, klassen: {} }, k, w); }
  function vereint() {
    var z = { werte: {}, klassen: {} };
    for (var i = 0; i < arguments.length; i += 2) A.gw(z, arguments[i], arguments[i + 1]);
    return z;
  }
  var st = A.stufe;
  function txt(w) { return "V " + st[w.v] + ", I " + st[w.i] + ", A " + st[w.a]; }

  var s1 = vereint("GP1", W.GP1, "GP2", W.GP2);
  var s2 = vereint("A1", W.A1, "A3", W.A3, "A4", W.A4);
  var s3 = gw("S4", W.S4);
  var s4 = gw("S2", S2max);
  var s5 = gw("S2", W.S2);
  var s6 = gw("C1", C1max);
  var s7 = gw("C1", W.C1);
  var s8 = gw("S1", W.S1);
  var s9 = vereint("R1", W.R1, "R2", W.R2);

  return {
    id: "vererbung", breite: 890, hoehe: 370, minBreite: 640,
    titel: "Animation: Wie der Schutzbedarf vererbt wird",
    einleitung: "Ausschnitt aus dem Fallbeispiel Brandtwerk: vom Geschäftsprozess über Anwendungen und IT-Systeme bis zu den Räumen. Gehe Schritt für Schritt durch.",
    quelle: "Nach BSI-Standard 200-2, Kap. 8.2; Werte aus dem Fallbeispiel (Übungen 1–3 dieser Station).",
    svg: svg,
    schritte: [
      { titel: "Ausgangspunkt: Geschäftsprozesse", hervor: ["GP1", "GP2"], werte: s1.werte, klassen: s1.klassen,
        text: "Die Fachverantwortlichen bewerten die Prozesse: Auftragsabwicklung " + txt(W.GP1) + "; Personalabrechnung " + txt(W.GP2) + "." },
      { titel: "Anwendungen übernehmen den Schutzbedarf", an: e(kanten.slice(0, 4)), hervor: ["A1", "A3", "A4"], werte: s2.werte, klassen: s2.klassen,
        text: "ERP-System und Lohnbuchhaltung erben den Schutzbedarf ihres Prozesses. Der Verzeichnisdienst unterstützt beide Prozesse; ohne Domänenanmeldung kann niemand arbeiten, daher Verfügbarkeit hoch: " + txt(W.A4) + "." },
      { titel: "Maximumprinzip", an: e([["A4", "S4"]]), hervor: ["S4"], werte: s3.werte, klassen: s3.klassen,
        text: "Ein IT-System übernimmt je Grundwert den höchsten Schutzbedarf der Anwendungen, die es unterstützt. Der Domänencontroller trägt nur den Verzeichnisdienst: " + txt(W.S4) + "." },
      { titel: "Kumulationseffekt (1/2): erst das Maximum", an: e([["A1", "S2"], ["A3", "S2"]]), hervor: ["S2"], werte: s4.werte, klassen: s4.klassen,
        text: "Auf dem Datenbankserver liegen ERP und Lohnbuchhaltung. Nach dem Maximumprinzip ergäbe sich " + txt(S2max) + "." },
      { titel: "Kumulationseffekt (2/2): der gemeinsame Ausfall", hervor: ["S2-a"], werte: s5.werte, klassen: s5.klassen,
        text: "Fällt der Server aus, stehen beide Prozesse gleichzeitig still – das toleriert die Geschäftsführung höchstens einen Arbeitstag. Der gemeinsame Schaden ist größer: Verfügbarkeit steigt auf " + st[W.S2.a] + "." },
      { titel: "Verteilungseffekt (1/2): erst das Maximum", an: e([["A1", "C1"], ["A4", "C1"]]), hervor: ["C1"], werte: s6.werte, klassen: s6.klassen,
        text: "Die 38 gleichartigen Clients nutzen ERP und Verzeichnisdienst. Nach dem Maximumprinzip ergäbe sich " + txt(C1max) + "." },
      { titel: "Verteilungseffekt (2/2): ein einzelner Client", hervor: ["C1-a"], werte: s7.werte, klassen: s7.klassen,
        text: "Fällt ein einzelner Client aus, wechselt die Person an einen freien Platz oder erhält ein Ersatzgerät. Die Verfügbarkeit eines einzelnen Clients sinkt deshalb auf " + st[W.C1.a] + "." },
      { titel: "Virtualisierung: der Host erbt von seinen VMs", an: e([["S2", "S1"], ["S4", "S1"]]), hervor: ["S1"], werte: s8.werte, klassen: s8.klassen,
        text: "Der Virtualisierungshost betreibt Datenbankserver, Mailserver und Domänencontroller und übernimmt deren höchsten Schutzbedarf: " + txt(W.S1) + "." },
      { titel: "Räume erben von den Systemen", an: e([["S1", "R1"], ["C1", "R2"]]), hervor: ["R1", "R2"], werte: s9.werte, klassen: s9.klassen,
        text: "Der Serverraum beherbergt Host und Firewall: " + txt(W.R1) + ". Die Büros erben von den Clients: " + txt(W.R2) + "." },
      { titel: "Ergebnis", hervor: ["S2-a", "C1-a"],
        text: "Der Schutzbedarf fließt entlang der Abhängigkeiten. Maximumprinzip ist der Normalfall; Kumulation hebt ihn an, Verteilung senkt ihn – beides muss begründet und dokumentiert werden." }
    ]
  };
};
