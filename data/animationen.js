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

/* BCM, Station 4: Von der Business-Impact-Analyse zu MTPD, RTO und Notbetrieb (Prozess GP4) */
GS.animationen.bia = function () {
  var B = GS.bcm, D = B.bia, e = GS.anim.esc;
  var gp = D.prozesse.filter(function (p) { return p.id === "GP4"; })[0];
  var mtpd = +gp.loesung;
  var rz = B.bao.reaktionszeit.reduce(function (a, x) { return a + x.stunden; }, 0);
  var rto = +D.rto.filter(function (t) { return t.id === "T1"; })[0].loesung;
  var nb = D.notbetrieb.GP4, nbProzent = +(/(\d+)\s*%/.exec(nb) || [0, 60])[1];
  var v1 = B.sollist.filter(function (v) { return v.id === "V1"; })[0];
  var hz = D.horizonte, mi = hz.map(function (h) { return h.stunden; }).indexOf(mtpd);

  /* Oberes Feld: Schadenspotenzial je Zeithorizont */
  var ox = 150, ob = 60, oy = 190, kh = 36;
  var svg = '<text class="a-spalte" x="10" y="16">Schadenspotenzial von ' + e(gp.id + " " + gp.titel) + "</text>";
  D.kategorien.forEach(function (k, i) {
    svg += '<text class="a-name" x="' + (ox - 12) + '" y="' + (oy - (i + 1) * kh + 22) + '" text-anchor="end">' + (i + 1) + " " + e(k) + "</text>";
  });
  svg += '<line class="a-achse" x1="' + ox + '" y1="' + oy + '" x2="880" y2="' + oy + '"/><line class="a-achse" x1="' + ox + '" y1="' + (oy - 4 * kh - 6) + '" x2="' + ox + '" y2="' + oy + '"/>';
  hz.forEach(function (h, i) {
    var x = ox + 20 + i * 120, w = gp.profil[i];
    svg += '<rect data-a="bar-' + i + '" class="a-aus a-balken ' + (w >= D.untragbar ? "k-sh" : w === 2 ? "k-h" : "k-n") + '" x="' + x + '" y="' + (oy - w * kh) + '" width="' + ob + '" height="' + (w * kh) + '" rx="3"/>' +
      '<text class="a-name" x="' + (x + ob / 2) + '" y="' + (oy + 16) + '" text-anchor="middle">bis ' + e(h.label) + "</text>";
  });
  var uy = oy - (D.untragbar - 1) * kh;
  svg += '<g data-a="untragbar" class="a-aus"><line class="a-grenze" x1="' + ox + '" y1="' + uy + '" x2="880" y2="' + uy + '"/>' +
    '<text class="a-grenztext" x="876" y="' + (uy - 6) + '" text-anchor="end">Untragbarkeitsniveau (' + e(D.kategorien[D.untragbar - 1]) + ")</text></g>";
  var mx = ox + 20 + mi * 120 + ob / 2;
  svg += '<g data-a="mtpd-oben" class="a-aus"><line class="a-marke" x1="' + mx + '" y1="24" x2="' + mx + '" y2="' + oy + '"/>' +
    '<text class="a-marketext" x="' + (mx + 6) + '" y="36">MTPD ' + mtpd + " Std.</text></g>";

  /* Unteres Feld: lineare Zeitachse 0–48 Std. mit Leistungsniveau */
  var tx = 150, px = 14.5, ty = 425, th = 110, T = function (h) { return tx + h * px; }, L = function (p) { return ty - p / 100 * th; };
  svg += '<g data-a="zeitachse" class="a-aus"><text class="a-spalte" x="10" y="' + (ty - th - 62) + '">Leistungsniveau nach dem Ausfall (schematisch)</text>' +
    '<line class="a-achse" x1="' + (tx - 40) + '" y1="' + ty + '" x2="880" y2="' + ty + '"/>' +
    '<text class="a-name" x="' + (tx - 48) + '" y="' + (L(100) + 4) + '" text-anchor="end">100 %</text>' +
    '<text class="a-name" x="' + (tx - 48) + '" y="' + (ty + 4) + '" text-anchor="end">0 %</text>';
  [0, 6, 12, 18, 24, 30, 36, 42, 48].forEach(function (h) {
    svg += '<line class="a-achse" x1="' + T(h) + '" y1="' + ty + '" x2="' + T(h) + '" y2="' + (ty + 4) + '"/><text class="a-name" x="' + T(h) + '" y="' + (ty + 17) + '" text-anchor="middle">' + h + " h</text>";
  });
  svg += '<path class="a-kurve" d="M' + (tx - 40) + "," + L(100) + " L" + T(0) + "," + L(100) + " L" + T(0) + "," + L(0) + '"/></g>';
  function band(k, von, bis, y, klasse, text) {
    return '<g data-a="' + k + '" class="a-aus"><rect class="a-band ' + klasse + '" x="' + T(von) + '" y="' + y + '" width="' + (T(bis) - T(von)) + '" height="20" rx="3"/>' +
      '<text class="a-bandtext" x="' + (T(von) + 6) + '" y="' + (y + 14) + '">' + e(text) + "</text></g>";
  }
  svg += band("reaktion", 0, rz, ty - th - 52, "b-bao", "BAO " + rz + " Std.");
  svg += band("rto", rz, rz + rto, ty - th - 52, "b-rto", "RTO " + rto + " Std.");
  svg += '<g data-a="mtpd-unten" class="a-aus"><line class="a-marke" x1="' + T(mtpd) + '" y1="' + (ty - th - 56) + '" x2="' + T(mtpd) + '" y2="' + ty + '"/>' +
    '<text class="a-marketext" x="' + (T(mtpd) + 6) + '" y="' + (ty - th + 14) + '">MTPD ' + mtpd + " Std.</text></g>";
  svg += '<g data-a="notbetrieb" class="a-aus"><path class="a-kurve" d="M' + T(0) + "," + L(0) + " L" + T(rz) + "," + L(0) + " L" + T(rz + rto) + "," + L(nbProzent) + " L" + T(40) + "," + L(nbProzent) + '"/>' +
    '<line class="a-grenze nb" x1="' + T(0) + '" y1="' + L(nbProzent) + '" x2="880" y2="' + L(nbProzent) + '"/>' +
    '<text class="a-grenztext nb" x="876" y="' + (L(nbProzent) + 18) + '" text-anchor="end">Notbetriebsniveau ' + nbProzent + " %</text></g>";
  svg += '<g data-a="normal" class="a-aus"><path class="a-kurve" d="M' + T(40) + "," + L(nbProzent) + " L" + T(46) + "," + L(100) + " L880," + L(100) + '"/>' +
    '<text class="a-name" x="876" y="' + (L(100) + 18) + '" text-anchor="end">Normalbetrieb</text></g>';
  svg += band("rta", rz, rz + v1.ist, ty - th - 28, "b-rta", "RTA ERP " + v1.ist + " Std.");

  var bars = hz.map(function (h, i) { return "bar-" + i; });
  return {
    id: "bia", breite: 890, hoehe: 455, minBreite: 640,
    titel: "Animation: Von der BIA zu MTPD, RTO und Notbetrieb",
    einleitung: "Am Prozess " + gp.id + " " + gp.titel + " des Fallbeispiels: wie aus dem Schadensverlauf die maximal tolerierbare Ausfallzeit und die geforderte Wiederanlaufzeit entstehen.",
    quelle: "Nach BSI-Standard 200-4, Kap. 6 und 7; Werte aus dem Fallbeispiel (Stationen 3–5). Die Leistungskurve ist schematisch.",
    svg: svg,
    schritte: [
      { titel: "Ausfall", text: gp.titel + " fällt aus. " + gp.text },
      { titel: "Schadensverlauf über die Zeit", an: bars, hervor: bars,
        text: "Die Prozessverantwortlichen bewerten je Zeithorizont das höchste Schadenspotenzial über alle Szenarien: " +
          hz.map(function (h, i) { return h.label + " " + D.kategorien[gp.profil[i] - 1]; }).join(", ") + "." },
      { titel: "Untragbarkeitsniveau", an: ["untragbar"], hervor: ["untragbar"].concat(bars.filter(function (b, i) { return gp.profil[i] >= D.untragbar; })),
        text: "Ab der Kategorie „" + D.kategorien[D.untragbar - 1] + "“ ist der Schaden für Brandtwerk nicht mehr tragbar." },
      { titel: "MTPD", an: ["mtpd-oben"], hervor: ["mtpd-oben", "bar-" + mi],
        text: "Die maximal tolerierbare Ausfallzeit ist der erste Zeithorizont, in dem das Untragbarkeitsniveau erreicht wird: MTPD " + mtpd + " Stunden." },
      { titel: "Zeitachse der Bewältigung", an: ["zeitachse"],
        text: "Unten dieselbe Situation auf einer linearen Zeitachse: Zum Zeitpunkt 0 bricht die Leistung des Prozesses ein." },
      { titel: "Reaktionszeit der BAO", an: ["reaktion"], hervor: ["reaktion"],
        text: "Bis der Notfall erkannt, gemeldet, eingestuft und vom Stab ausgerufen ist, vergehen im Fallbeispiel " + rz + " Stunden einschließlich Puffer (Station 3)." },
      { titel: "RTO = MTPD − Reaktionszeit", an: ["rto", "mtpd-unten"], hervor: ["rto", "mtpd-unten"],
        text: "Für den Wiederanlauf bleiben " + mtpd + " − " + rz + " = " + rto + " Stunden. Die RTO muss kürzer sein als die MTPD, sonst wird der untragbare Schaden erreicht." },
      { titel: "Notbetriebsniveau", an: ["notbetrieb"], hervor: ["notbetrieb"],
        text: "Innerhalb der RTO muss der Notbetrieb laufen – nicht der Normalbetrieb: " + nb + "." },
      { titel: "Zurück zum Normalbetrieb", an: ["normal"],
        text: "Danach wird der Normalbetrieb wiederhergestellt. Dafür setzt die BIA keine Frist; der Ablauf steht im Wiederherstellungsplan." },
      { titel: "Ausblick: Soll-Ist-Vergleich", an: ["rta"], hervor: ["rta", "rto"],
        text: "Die IT-Leitung meldet für das ERP-System eine tatsächliche Wiederanlaufzeit (RTA) von " + v1.ist + " Stunden – mehr als die geforderten " + v1.soll + " Stunden. Diese Lücke deckt Station 5 auf." }
    ]
  };
};
