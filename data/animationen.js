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
        text: "Danach wird der Normalbetrieb wiederhergestellt. Dafür setzt die BIA keine Frist; der Ablauf kann in einem Wiederherstellungsplan vorbereitet werden; zwingend ist das nicht." },
      { titel: "Ausblick: Soll-Ist-Vergleich", an: ["rta"], hervor: ["rta", "rto"],
        text: "Die IT-Leitung meldet für das ERP-System eine tatsächliche Wiederanlaufzeit (RTA) von " + v1.ist + " Stunden – mehr als die geforderten " + v1.soll + " Stunden. Diese Lücke deckt Station 5 auf." }
    ]
  };
};

/* Standard-Absicherung, Station 8: Risiken vor und nach der Behandlung in der Matrix nach BSI-Standard 200-3 */
GS.animationen.risikobehandlung = function () {
  var MX = GS.risikoMatrix, RI = GS.fallbeispiel.risiko, e = GS.anim.esc;
  var OPT = { A: "vermeiden", B: "reduzieren", C: "übertragen", D: "akzeptieren" };
  var x0 = 190, y0 = 34, cw = 165, ch = 78;
  var spalte = function (h) { return MX.haeufigkeit.indexOf(h); };
  var zeile = function (s) { return MX.schaden.length - 1 - MX.schaden.indexOf(s); };
  var svg = '<text class="a-spalte" x="' + (x0 + 2 * cw) + '" y="16" text-anchor="middle">Eintrittshäufigkeit →</text>';
  MX.schaden.forEach(function (s) {
    var r = zeile(s);
    svg += '<text class="a-name" x="' + (x0 - 10) + '" y="' + (y0 + r * ch + ch / 2 + 4) + '" text-anchor="end">' + e(MX.namen[s]) + "</text>";
    MX.haeufigkeit.forEach(function (h) {
      var k = GS.risikoKategorie(h, s), c = spalte(h);
      svg += '<rect class="a-zelle rk-' + k + '" x="' + (x0 + c * cw) + '" y="' + (y0 + r * ch) + '" width="' + cw + '" height="' + ch + '"/>' +
        '<text class="a-zelltext" x="' + (x0 + c * cw + cw - 6) + '" y="' + (y0 + r * ch + ch - 7) + '" text-anchor="end">' + e(MX.kategorien[k]) + "</text>";
    });
  });
  MX.haeufigkeit.forEach(function (h) {
    svg += '<text class="a-name" x="' + (x0 + spalte(h) * cw + cw / 2) + '" y="' + (y0 + 4 * ch + 18) + '" text-anchor="middle">' + e(MX.namen[h]) + "</text>";
  });
  svg += '<text class="a-spalte" x="14" y="' + (y0 + 2 * ch) + '" transform="rotate(-90 14 ' + (y0 + 2 * ch) + ')" text-anchor="middle">Schadenshöhe →</text>';
  /* Marken: am Ursprung gezeichnet, per Verschiebung in ihr Feld gesetzt; feste Position je Risiko innerhalb des Felds */
  var slots = [[34, 26], [80, 26], [34, 56], [80, 56]];
  function ort(i, h, s) { return [x0 + spalte(h) * cw + slots[i][0], y0 + zeile(s) * ch + slots[i][1]]; }
  RI.risiken.forEach(function (r) {
    svg += '<g data-a="m-' + r.id + '" class="a-aus a-marker"><circle cx="0" cy="0" r="18"/><text x="0" y="4" text-anchor="middle">' + e(r.id) + "</text></g>";
  });
  var vorher = { pos: {}, an: [] };
  RI.risiken.forEach(function (r, i) { vorher.pos["m-" + r.id] = ort(i, r.h, r.s); vorher.an.push("m-" + r.id); });
  function kat(h, s) { return MX.kategorien[GS.risikoKategorie(h, s)]; }
  /* Behandlung in absteigender Reihenfolge der Ausgangskategorie */
  var rang = { gering: 1, mittel: 2, hoch: 3, sehrhoch: 4 };
  var reihe = RI.register.slice().sort(function (a, b) {
    var ra = RI.risiken.filter(function (r) { return r.id === a.id; })[0], rb = RI.risiken.filter(function (r) { return r.id === b.id; })[0];
    return rang[GS.risikoKategorie(rb.h, rb.s)] - rang[GS.risikoKategorie(ra.h, ra.s)];
  });
  var schritte = [
    { titel: "Die Risikomatrix", text: "Jedes Risiko wird nach Eintrittshäufigkeit und Schadenshöhe eingestuft; die Matrix des Fallbeispiels (nach BSI-Standard 200-3) ergibt daraus die Risikokategorie." },
    { titel: "Risiken vor der Behandlung", an: vorher.an, pos: vorher.pos, hervor: vorher.an,
      text: RI.risiken.map(function (r) { return r.id + " " + r.szenario + ": " + kat(r.h, r.s); }).join("; ") + "." }
  ];
  reihe.forEach(function (rg) {
    var i = RI.risiken.map(function (r) { return r.id; }).indexOf(rg.id), r = RI.risiken[i], p = {};
    var bewegt = rg.nachher.h !== r.h || rg.nachher.s !== r.s;
    p["m-" + r.id] = ort(i, rg.nachher.h, rg.nachher.s);
    schritte.push({ titel: r.id + ": " + rg.optionen.map(function (o) { return OPT[o]; }).join(" und "), pos: p, hervor: ["m-" + r.id],
      text: rg.massnahme + " " + (bewegt ? "Neue Einstufung: " + MX.namen[rg.nachher.h] + " × " + MX.namen[rg.nachher.s] + " = " + kat(rg.nachher.h, rg.nachher.s) + ". " : "Die Einstufung bleibt. ") + rg.restrisiko });
  });
  schritte.push({ titel: "Ergebnis: Restrisiken", hervor: RI.register.filter(function (rg) { return GS.risikoKategorie(rg.nachher.h, rg.nachher.s) !== "gering"; }).map(function (rg) { return "m-" + rg.id; }),
    text: "Kein Risiko bleibt hoch oder sehr hoch. Die verbleibenden mittleren Restrisiken legt der ISB der Geschäftsführung zur Akzeptanz vor; das Risikoregister wird regelmäßig fortgeschrieben." });
  return {
    id: "risikobehandlung", breite: 870, hoehe: 400, minBreite: 620,
    titel: "Animation: Risiken vor und nach der Behandlung",
    einleitung: "Die vier Risiken des Fallbeispiels in der Risikomatrix – und wie sie sich durch die Behandlung verschieben.",
    quelle: "Nach BSI-Standard 200-3, Kap. 5 und 6; Einstufungen aus dem Risikoregister dieser Station.",
    svg: svg, schritte: schritte
  };
};

/* Kern-Absicherung, Station 1: Abschottung der Kronjuwelen in einen eingeschränkten Informationsverbund */
GS.animationen.abschottung = function () {
  var K = GS.kern, e = GS.anim.esc;
  var alle = +(/(\d+) Clients/.exec(K.ausgangslage) || [0, 53])[1];
  var c4 = K.objekte.filter(function (o) { return o.id === "C4"; })[0];
  var kern = +(/(\d+) Clients/.exec(c4.name) || [0, 6])[1];
  var kj = K.kandidaten.filter(function (k) { return k.loesung === "kronjuwel"; }).slice(0, 2);
  /* Büronetz links, Konstruktionssegment rechts */
  var svg = '<rect class="a-zone" x="10" y="10" width="500" height="380" rx="8"/><text class="a-spalte" x="24" y="32">Büronetz der Verwaltung</text>' +
    '<g data-a="segment" class="a-aus"><rect class="a-zone kern" x="560" y="10" width="320" height="380" rx="8"/><text class="a-spalte" x="574" y="32">Konstruktionssegment</text></g>' +
    '<g data-a="firewall" class="a-aus"><rect class="a-fw" x="526" y="60" width="18" height="280" rx="3"/><text class="a-name" x="535" y="54" text-anchor="middle">N1</text></g>' +
    GS.anim.knoten("A1", 40, 50, "ERP-System", { gw: false, kennung: "A1", breite: 170 }) +
    GS.anim.knoten("A5", 600, 50, "PDM-System", { gw: false, kennung: "A5 / S5", breite: 170, aus: true });
  kj.forEach(function (k, i) {
    svg += '<g data-a="kj-' + k.id + '" class="a-kj"><rect x="' + (225 + i * 70) + '" y="58" width="60" height="30" rx="4"/><text x="' + (255 + i * 70) + '" y="78" text-anchor="middle">' + e(k.id) + "</text></g>";
  });
  /* Clients als Raster; die ersten 'kern' Clients wandern ins Segment */
  var cols = 11, cs = 32, cx0 = 40, cy0 = 150, ziel = [620, 165];
  var anPos = {}, keys = [], kernKeys = [];
  for (var i = 0; i < alle; i++) {
    var x = cx0 + (i % cols) * cs, y = cy0 + Math.floor(i / cols) * cs, k = "c" + i;
    svg += '<rect data-a="' + k + '" class="a-client" x="' + x + '" y="' + y + '" width="24" height="20" rx="3"/>';
    keys.push(k);
    if (i < kern) { kernKeys.push(k); anPos[k] = [ziel[0] + (i % 3) * 44 - x, ziel[1] + Math.floor(i / 3) * 34 - y]; }
  }
  svg += '<text data-a="rest-label" class="a-name" x="40" y="' + (cy0 + Math.ceil(alle / cols) * cs + 14) + '">' + alle + " Clients mit Zugriff auf die Kronjuwelen</text>";
  svg += '<text data-a="kern-label" class="a-name a-aus" x="620" y="246">' + kern + " Konstruktionsarbeitsplätze (C4)</text>";
  svg += A_kante();
  function A_kante() {
    return '<g data-a="k3" class="a-aus">' + GS.anim.pfeilMarker().replace('id="a-pfeil"', 'id="a-pfeil2"') +
      '<line class="a-kante dick" x1="598" y1="73" x2="214" y2="73" marker-end="url(#a-pfeil2)"/><text class="a-marketext" x="405" y="64" text-anchor="middle">K3: nur freigegebene PDF</text></g>';
  }
  var kjPos = {}, kjKeys = kj.map(function (k) { return "kj-" + k.id; });
  kj.forEach(function (k) { kjPos["kj-" + k.id] = [385, 50]; });
  var rot = {}; keys.forEach(function (k) { rot[k] = "zugriff"; });
  var neutral = {}; keys.forEach(function (k) { neutral[k] = kernKeys.indexOf(k) >= 0 ? "zugriff" : "ohne"; });
  return {
    id: "abschottung", breite: 890, hoehe: 400, minBreite: 620,
    titel: "Animation: Die Kronjuwelen abschotten",
    einleitung: "Wie der gewählte Vorschlag V3 den Kern-Verbund klein und überschaubar macht.",
    quelle: "Nach BSI-Standard 200-2, Kap. 7.2; Zahlen aus dem Fallbeispiel der Kern-Absicherung.",
    svg: svg,
    schritte: [
      { titel: "Heute: Kronjuwelen im ERP", hervor: ["A1"].concat(kjKeys), klassen: rot,
        text: "Konstruktionszeichnungen (" + kj[0].id + ") und Kalkulationsgrundlagen (" + kj[1].id + ") liegen als Anhänge im ERP-System. Alle " + alle + " Clients der Verwaltung können darauf zugreifen – sie alle müssten auf das hohe Niveau gebracht werden." },
      { titel: "Ein eigenes Segment", an: ["segment", "firewall", "A5"], hervor: ["segment", "firewall", "A5"],
        text: "Ein eigenes PDM-System auf eigenem Server entsteht in einem eigenen Netzsegment; die Firewall N1 trennt es vom Büronetz." },
      { titel: "Die Kronjuwelen ziehen um", pos: kjPos, hervor: kjKeys,
        text: "Zeichnungen und Kalkulationsgrundlagen werden in das PDM-System verlagert und aus dem ERP entfernt." },
      { titel: "Nur noch " + kern + " Arbeitsplätze", pos: anPos, klassen: neutral, an: ["kern-label"], hervor: kernKeys,
        werte: { "rest-label": (alle - kern) + " Clients ohne Zugriff" },
        text: "Zugriff gibt es nur noch von " + kern + " Arbeitsplätzen im Konstruktionsbüro. Die übrigen " + (alle - kern) + " Clients haben keinen Zugang mehr und liegen außerhalb des Kern-Verbunds." },
      { titel: "Eine einzige Schnittstelle", an: ["k3"], hervor: ["k3"],
        text: "In das ERP gelangen nur freigegebene Zeichnungsstände als PDF. Diese Verbindung K3 ist beschrieben und kontrolliert." },
      { titel: "Ergebnis: ein kleiner Kern-Verbund", hervor: ["segment"],
        text: "Die Abschottung ist selbst eine Sicherheitsmaßnahme: Statt " + alle + " Clients müssen nur " + kern + " Arbeitsplätze, ein Server, die Firewall, die Sicherung und zwei Räume auf das hohe Niveau gebracht werden." }
    ]
  };
};

/* Grundschutz++, PS2: Anforderungen wandern über die Zielobjektkategorien zu den Assets */
GS.animationen.zokVererbung = function () {
  var G = GS.gspp, Q = G.ps2, e = GS.anim.esc;
  var eltern = {}; G.zok.forEach(function (z) { eltern[z.name] = z.eltern || null; });
  var KAT = { "IT-Systeme": [20, 40], "Hostsysteme": [60, 110], "Mobile Endgeräte": [60, 180], "Netze": [20, 260], "Interne Netzsegmente": [60, 330], "WLANs": [100, 400] };
  Object.keys(KAT).forEach(function (k) { if (!(k in eltern)) throw new Error("Zielobjektkategorie fehlt: " + k); });
  var asset = function (id) { return Q.assets.filter(function (a) { return a.id === id; })[0]; };
  var ASSETS = ["C4", "S5", "N1", "K4"];
  var AP = { C4: [560, 40], S5: [560, 110], N1: [560, 170], K4: [560, 330] };
  var anf = function (id) { return Q.anforderungen.filter(function (a) { return a.id === id; })[0]; };
  var kw = 210, kh = 38, aw = 200;
  var key = function (s) { return s.replace(/[^A-Za-z0-9]/g, ""); };
  var svg = '<text class="a-spalte" x="20" y="22">Zielobjektkategorien</text><text class="a-spalte" x="560" y="22">Assets der Konstruktionsumgebung</text>';
  Object.keys(KAT).forEach(function (k) {
    var p = eltern[k] && KAT[eltern[k]];
    if (p) svg += '<path class="a-baum" d="M' + (p[0] + 14) + "," + (p[1] + kh) + " V" + (KAT[k][1] + kh / 2) + " H" + KAT[k][0] + '"/>';
  });
  Object.keys(KAT).forEach(function (k) {
    svg += '<g data-a="z-' + key(k) + '" class="a-knoten"><rect x="' + KAT[k][0] + '" y="' + KAT[k][1] + '" width="' + kw + '" height="' + kh + '" rx="6"/><text class="a-id" x="' + (KAT[k][0] + 10) + '" y="' + (KAT[k][1] + 24) + '">' + e(k) + "</text></g>";
  });
  ASSETS.forEach(function (id) {
    var a = asset(id), z = KAT[a.loesung];
    if (!z) throw new Error("Kategorie für " + id + " fehlt in der Animation");
    svg += '<line data-a="l-' + id + '" class="a-aus a-zuordnung" x1="' + (z[0] + kw) + '" y1="' + (z[1] + kh / 2) + '" x2="' + AP[id][0] + '" y2="' + (AP[id][1] + kh / 2) + '"/>';
    var kurz = a.titel.replace(/\s*\(.*\)$/, "");
    svg += '<g data-a="a-' + id + '" class="a-knoten a-aus"><rect x="' + AP[id][0] + '" y="' + AP[id][1] + '" width="' + aw + '" height="' + kh + '" rx="6"/><text class="a-id" x="' + (AP[id][0] + 10) + '" y="' + (AP[id][1] + 24) + '">' + e(id) + '</text><text class="a-name" x="' + (AP[id][0] + 40) + '" y="' + (AP[id][1] + 24) + '">' + e(kurz.length > 22 ? kurz.slice(0, 21) + "…" : kurz) + "</text></g>";
  });
  /* Anforderungen: Marke an der Kategorie, Kopien wandern zu den Assets */
  var tw = 96, th = 17;
  function marke(k, x, y, text, aus) {
    return '<g data-a="' + k + '" class="a-anf' + (aus ? " a-aus" : "") + '"><rect x="' + x + '" y="' + y + '" width="' + tw + '" height="' + th + '" rx="8"/><text x="' + (x + tw / 2) + '" y="' + (y + 12.5) + '" text-anchor="middle">' + e(text) + "</text></g>";
  }
  var zeilen = { "KONF.2.3": 2, "GEB.6.2.1": 21, "ARCH.3.4": 11 };
  function basis(id) { var z = KAT[anf(id).zok]; return [z[0] + kw + 8, z[1] + zeilen[id] - (id === "ARCH.3.4" ? 0 : 0)]; }
  var anfIds = ["KONF.2.3", "GEB.6.2.1", "ARCH.3.4"];
  anfIds.forEach(function (id) { var b = basis(id); svg += marke("t-" + key(id), b[0], b[1], id, true); });
  /* Ziele je Anforderung: alle Assets, deren Kategorie die Anforderungskategorie ist oder von ihr erbt */
  function erbt(kat, von) { for (var k = kat; k; k = eltern[k]) if (k === von) return true; return false; }
  var kopien = {};
  anfIds.forEach(function (id) {
    kopien[id] = ASSETS.filter(function (a) { return erbt(asset(a).loesung, anf(id).zok); });
    var b = basis(id);
    kopien[id].forEach(function (a) { svg += marke("t-" + key(id) + "-" + a, b[0], b[1], id, true); });
  });
  function ziel(id, a) { var b = basis(id); return [AP[a][0] + aw + 8 - b[0], AP[a][1] + zeilen[id] - b[1]]; }
  function schritt(id, nurDirekt) {
    var z = { an: [], pos: {}, hervor: [] };
    kopien[id].filter(function (a) { return nurDirekt === undefined || (asset(a).loesung === anf(id).zok) === nurDirekt; }).forEach(function (a) {
      z.an.push("t-" + key(id) + "-" + a); z.pos["t-" + key(id) + "-" + a] = ziel(id, a); z.hervor.push("t-" + key(id) + "-" + a, "a-" + a);
    });
    return z;
  }
  var k1 = schritt("KONF.2.3", true), k2 = schritt("KONF.2.3", false), g1 = schritt("GEB.6.2.1");
  var hosts = ASSETS.filter(function (a) { return asset(a).loesung === "Hostsysteme"; });
  return {
    id: "zokVererbung", breite: 900, hoehe: 450, minBreite: 640,
    titel: "Animation: Wie Anforderungen über die Zielobjektkategorien zu den Assets kommen",
    einleitung: "Ausschnitt aus der Konstruktionsumgebung: Assets werden ihrer spezifischsten Zielobjektkategorie zugeordnet; Anforderungen gelten für die Kategorie und alle, die von ihr erben.",
    quelle: "Nach BSI-Standard 300-1, Kap. 3.4; Zuordnungen und Anforderungen aus PS2 des Fallbeispiels. Hierarchie als Ausschnitt.",
    svg: svg,
    schritte: [
      { titel: "Hierarchie der Zielobjektkategorien", hervor: ["z-Hostsysteme", "z-ITSysteme"],
        text: "Kategorien bilden eine Hierarchie: Hostsysteme und Mobile Endgeräte sind IT-Systeme, WLANs sind interne Netzsegmente und damit Netze." },
      { titel: "Assets zuordnen", an: ASSETS.map(function (a) { return "a-" + a; }).concat(ASSETS.map(function (a) { return "l-" + a; })),
        text: ASSETS.map(function (a) { return a + " → " + asset(a).loesung; }).join("; ") + ". Jedes Asset erhält die spezifischste passende Kategorie." },
      { titel: "Anforderung an IT-Systeme", an: ["t-" + key("KONF.2.3")].concat(k1.an), pos: k1.pos, hervor: ["t-" + key("KONF.2.3")].concat(k1.hervor),
        text: "KONF.2.3 („" + anf("KONF.2.3").text + "“) ist der Kategorie IT-Systeme zugeordnet und gilt damit für die Arbeitsplätze C4." },
      { titel: "Vererbung nach unten", an: k2.an, pos: k2.pos, hervor: k2.hervor.concat(["z-Hostsysteme"]),
        text: "Hostsysteme erben die Anforderungen der IT-Systeme. KONF.2.3 gilt deshalb auch für " + hosts.join(" und ") + "." },
      { titel: "Anforderung an Hostsysteme", an: ["t-" + key("GEB.6.2.1")].concat(g1.an), pos: g1.pos, hervor: ["t-" + key("GEB.6.2.1")].concat(g1.hervor),
        text: "GEB.6.2.1 („" + anf("GEB.6.2.1").text + "“) gilt nur für Hostsysteme – also für " + hosts.join(" und ") + ", nicht für die Arbeitsplätze. Vererbt wird nur nach unten." },
      { titel: "Kein Asset, keine Anforderung", an: ["t-" + key("ARCH.3.4")], hervor: ["t-" + key("ARCH.3.4"), "z-WLANs"],
        text: "ARCH.3.4 hängt an WLANs. Die Konstruktionsumgebung hat kein WLAN, kein Asset ist der Kategorie zugeordnet – die Anforderung kommt nicht ins Anforderungspaket." },
      { titel: "Ergebnis: das Anforderungspaket", hervor: hosts.map(function (a) { return "a-" + a; }),
        text: "Das Paket eines Assets besteht aus den Anforderungen seiner Kategorie und aller übergeordneten Kategorien – dazu die Anforderungen ohne Zielobjektkategorie, die für den ganzen Informationsverbund gelten." }
    ]
  };
};

/* Standard-Absicherung, Station 4: Vom Rohinventar zu Gruppen (Clients) */
GS.animationen.gruppenbildung = function () {
  var fb = GS.fallbeispiel, e = GS.anim.esc;
  var clients = fb.rohinventar.filter(function (i) { return /^C/.test(i.loesung); });
  var server = fb.rohinventar.filter(function (i) { return !/^C/.test(i.loesung); });
  function anzahl(t) { var m = /(\d+)\s+bis\s+\S*?(\d+)\b/.exec(t); return m ? +m[2] - +m[1] + 1 : 1; }
  var sys = function (id) { return fb.systeme.filter(function (s) { return s.id === id; })[0]; };
  var gruppen = []; clients.forEach(function (i) { if (gruppen.indexOf(i.loesung) < 0) gruppen.push(i.loesung); });
  gruppen.forEach(function (g) {
    var n = clients.filter(function (i) { return i.loesung === g; }).reduce(function (a, i) { return a + anzahl(i.text); }, 0);
    if (n !== sys(g).anzahl) throw new Error("Gruppe " + g + ": " + n + " Geräte im Rohinventar, " + sys(g).anzahl + " in der Strukturanalyse");
  });
  var q = 11, gap = 14, x0 = 30, svg = '<text class="a-spalte" x="30" y="22">Rohinventar</text><text class="a-spalte" x="560" y="22">Zielobjekte (Gruppen)</text>';
  /* Gruppenkästen rechts */
  var GB = {}, gy = 40;
  gruppen.forEach(function (g) {
    var n = sys(g).anzahl, rows = Math.ceil(n / 13), h = 44 + rows * gap;
    GB[g] = [560, gy, rows];
    svg += '<g data-a="g-' + g + '" class="a-knoten a-aus"><rect x="560" y="' + gy + '" width="320" height="' + h + '" rx="6"/><text class="a-id" x="570" y="' + (gy + 18) + '">' + e(g + " " + sys(g).name) + '</text><text class="a-name" x="870" y="' + (gy + 18) + '" text-anchor="end">' + n + " Geräte</text></g>";
    gy += h + 16;
  });
  var y = 40, keys = {}, ziele = {}, zaehler = {};
  gruppen.forEach(function (g) { zaehler[g] = 0; });
  clients.forEach(function (i) {
    var n = anzahl(i.text), rows = Math.ceil(n / 20);
    var name = i.text.split(" – ")[0];
    svg += '<text class="a-name" x="' + x0 + '" y="' + (y + 10) + '"><tspan class="a-gwk">' + e(i.id) + "</tspan> " + e(name) + "</text>";
    keys[i.id] = [];
    for (var j = 0; j < n; j++) {
      var x = x0 + (j % 20) * gap, yy = y + 18 + Math.floor(j / 20) * gap, k = "d-" + i.id + "-" + j;
      svg += '<rect data-a="' + k + '" class="a-geraet" x="' + x + '" y="' + yy + '" width="' + q + '" height="' + q + '" rx="2"/>';
      keys[i.id].push(k);
      var z = zaehler[i.loesung]++, b = GB[i.loesung];
      ziele[k] = [b[0] + 10 + (z % 13) * 23 - x, b[1] + 32 + Math.floor(z / 13) * gap - yy];
    }
    y += 26 + rows * gap;
  });
  svg += '<text class="a-name" x="' + x0 + '" y="' + (y + 12) + '"><tspan class="a-gwk">' + e(server.map(function (s) { return s.id; }).join(", ")) + "</tspan> Server und Firewall: je ein eigenes Zielobjekt</text>";
  var h = Math.max(y + 24, gy);
  function bewege(ids, g) {
    var z = { an: ["g-" + g], pos: {}, hervor: ["g-" + g] };
    ids.forEach(function (id) { keys[id].forEach(function (k) { z.pos[k] = ziele[k]; }); });
    return z;
  }
  var kr = GS.inhalte.struktur.gruppenkriterien;
  var schritte = [
    { titel: "Rohinventar", hervor: [].concat.apply([], clients.map(function (i) { return keys[i.id]; })),
      text: "Die IT liefert eine Geräteliste: " + clients.map(function (i) { return i.id + " " + anzahl(i.text) + " Geräte"; }).join(", ") + ". Jedes Gerät einzeln zu betrachten wäre aufwendig und kaum aussagekräftiger." },
    { titel: "Kriterien für Gruppen", text: "Zusammengefasst wird, was gleich ist: " + kr.join(", ") + "." }
  ];
  gruppen.forEach(function (g) {
    var ids = clients.filter(function (i) { return i.loesung === g; }).map(function (i) { return i.id; });
    var z = bewege(ids, g);
    schritte.push({ titel: ids.join(" und ") + " → " + g, an: z.an, pos: z.pos, hervor: z.hervor,
      text: clients.filter(function (i) { return i.loesung === g; }).map(function (i) { return i.begruendung; }).join(" ") });
  });
  schritte.push({ titel: "Ergebnis", hervor: gruppen.map(function (g) { return "g-" + g; }),
    text: "Aus " + clients.reduce(function (a, i) { return a + anzahl(i.text); }, 0) + " Clients werden " + gruppen.length + " Zielobjekte. Server und Firewall bleiben einzeln, weil sie unterschiedliche Aufgaben haben." });
  return {
    id: "gruppenbildung", breite: 900, hoehe: h, minBreite: 640,
    titel: "Animation: Vom Rohinventar zu Gruppen",
    einleitung: "Wie aus der Geräteliste der IT überschaubare Zielobjekte werden.",
    quelle: "Nach BSI-Standard 200-2, Kap. 8.1.1; Rohinventar und Gruppen aus dem Fallbeispiel.",
    svg: svg, schritte: schritte
  };
};

/* Vergleich: Basis-, Kern- und Standard-Absicherung – Breite gegen Tiefe */
GS.animationen.absicherungen = function () {
  var e = GS.anim.esc;
  var BER = ["Verwaltung", "Vertrieb", "Personal", "Konstruktion", "IT-Betrieb", "Gebäude"];
  var KJ = 3; /* Konstruktion: Bereich der Kronjuwelen */
  var EB = [{ k: "basis", t: "Basis-Anforderungen" }, { k: "standard", t: "Standard-Anforderungen" }, { k: "hoch", t: "erhöhter Schutzbedarf / Risikoanalyse" }];
  var x0 = 210, cw = 110, y0 = 60, ch = 60;
  var svg = '<text class="a-spalte" x="' + x0 + '" y="22">Bereiche der Institution (Breite) →</text>';
  BER.forEach(function (b, i) { svg += '<text class="a-name" x="' + (x0 + i * cw + cw / 2) + '" y="44" text-anchor="middle">' + e(b) + (i === KJ ? " ★" : "") + "</text>"; });
  EB.forEach(function (eb, r) {
    var y = y0 + (2 - r) * ch;
    svg += '<text class="a-name" x="' + (x0 - 10) + '" y="' + (y + ch / 2 + 4) + '" text-anchor="end">' + e(eb.t.split(" / ")[0]) + "</text>";
    BER.forEach(function (b, i) {
      svg += '<rect data-a="f-' + r + "-" + i + '" class="a-feld e-' + eb.k + '" x="' + (x0 + i * cw + 3) + '" y="' + (y + 3) + '" width="' + (cw - 6) + '" height="' + (ch - 6) + '" rx="4"/>';
    });
  });
  svg += '<text class="a-spalte" x="14" y="' + (y0 + 1.5 * ch) + '" transform="rotate(-90 14 ' + (y0 + 1.5 * ch) + ')" text-anchor="middle">Tiefe →</text>';
  svg += '<text data-a="label" class="a-marketext" x="' + x0 + '" y="' + (y0 + 3 * ch + 30) + '"> </text>';
  function felder(f) { var k = {}; for (var r = 0; r < 3; r++) for (var i = 0; i < BER.length; i++) k["f-" + r + "-" + i] = f(r, i) ? "voll" : "leer"; return k; }
  var basis = felder(function (r) { return r === 0; });
  var kern = felder(function (r, i) { return i === KJ; });
  var standard = felder(function (r, i) { return r < 2 || i === KJ; });
  var leer = felder(function () { return false; });
  return {
    id: "absicherungen", breite: 890, hoehe: 290, minBreite: 600,
    titel: "Animation: Basis-, Kern- und Standard-Absicherung – Breite gegen Tiefe",
    einleitung: "Schematisch am Fallbeispiel: Welche Bereiche werden wie tief abgesichert? ★ markiert den Bereich der Kronjuwelen.",
    quelle: "Nach BSI-Standard 200-2, Kap. 3.3 sowie 6, 7 und 8; schematische Darstellung.",
    svg: svg,
    schritte: [
      { titel: "Ausgangslage", klassen: leer, werte: { label: "Noch nichts abgesichert" },
        text: "Brandtwerk steht am Anfang: Kein Bereich ist systematisch abgesichert. Breite heißt: wie viele Bereiche; Tiefe: welche Anforderungen." },
      { titel: "Basis-Absicherung", klassen: basis, werte: { label: "Basis: breit, aber flach" },
        text: "Die Basis-Absicherung erfüllt in der ganzen Institution die Basis-Anforderungen – ein schneller Einstieg, der die größten Risiken senkt." },
      { titel: "Kern-Absicherung", klassen: kern, werte: { label: "Kern: schmal, aber tief" },
        text: "Die Kern-Absicherung schützt einen kleinen Bereich mit den Kronjuwelen vollständig: Basis- und Standard-Anforderungen, dazu eine Risikoanalyse für den sehr hohen Schutzbedarf." },
      { titel: "Standard-Absicherung", klassen: standard, werte: { label: "Standard: breit und angemessen tief" },
        text: "Die Standard-Absicherung deckt die ganze Institution mit Basis- und Standard-Anforderungen ab; wo der Schutzbedarf hoch ist, kommt die Risikoanalyse hinzu." },
      { titel: "Zwei Wege zum Ziel", klassen: standard, werte: { label: "Basis → Standard  oder  Kern → Standard" },
        text: "Basis- und Kern-Absicherung sind Einstiege. Beide werden später zur Standard-Absicherung ausgebaut – so wie Brandtwerk über die Kern-Absicherung zur Standard-Absicherung geht." }
    ]
  };
};

/*
 * Grundschutz++, PS2: Wie der Schutzbedarf der Geschäftsprozesse über die Abhängigkeiten auf die Assets wirkt.
 * BSI-Standard 300-1 stellt den Schutzbedarf nur für Geschäftsprozesse fest (Kap. 2.6); die Assets erhalten keine eigene
 * Einstufung, tragen aber die Folgen: Dokumentationstiefe (Kap. 3.2), Anforderungsniveau (Kap. 3.4.2) und Risikobetrachtung
 * entlang des Ressourcenpfads (Kap. 4.2.1, Mindestkriterien 13 und 32). Hierarchie: Prozesse oben, Räume unten.
 */
GS.animationen.ressourcenpfad = function () {
  var fb = GS.fallbeispiel, P2 = GS.gspp.ps2, e = GS.anim.esc;
  var sbGp = {}; GS.gspp.ps1.schutzbedarf.forEach(function (s) { sbGp[s.id] = s; });
  var asset = function (id) { var a = P2.assets.filter(function (x) { return x.id === id; })[0]; if (!a) throw new Error("Asset " + id + " fehlt in PS2"); return a; };
  var abh = function (id) { var d = P2.abhaengigkeiten.filter(function (x) { return x.id === id; })[0]; if (!d) throw new Error("Abhängigkeit " + id + " fehlt in PS2"); return d; };
  var ohneKlammer = function (s) { return s.replace(/\s*\(.*\)\s*$/, ""); };
  var NAME = {};
  fb.prozesse.forEach(function (p) { NAME[p.id] = p.name; });
  NAME.GP3 = sbGp.GP3.titel.replace(/^GP3\s+/, "");
  fb.anwendungen.forEach(function (a) { NAME[a.id] = a.name; });
  fb.systeme.forEach(function (s) { NAME[s.id] = s.name; });
  fb.raeume.forEach(function (r) { NAME[r.id] = r.name; });
  ["A5", "S5", "C4", "R5", "I1"].forEach(function (id) { NAME[id] = ohneKlammer(asset(id).titel); });

  /* Abhängigkeiten aus den Falldaten */
  var immer = [];
  Object.keys(fb.anwendungSysteme).forEach(function (a) { fb.anwendungSysteme[a].forEach(function (s) { immer.push([a, s]); }); });
  fb.systeme.forEach(function (s) { if (s.laeuftAuf) immer.push([s.id, s.laeuftAuf]); if (s.raum) immer.push([s.id, s.raum]); });
  /* GP3: PDM-System auf PDM-Server (D1), PDM-Server im Serverraum (D2), Arbeitsplätze im Konstruktionsbüro (D3);
     die Arbeitsplätze sind der einzige Zugang zum PDM-System (Strukturanalyse der Kern-Absicherung) */
  abh("D1"); abh("D2"); abh("D3");
  immer.push(["A5", "S5"], ["A5", "C4"], ["S5", "R1"], ["C4", "R5"]);
  var normalGp = [];
  fb.prozesse.forEach(function (p) { p.anwendungen.forEach(function (a) { normalGp.push([p.id, a]); }); });
  abh("D4"); abh("D5");

  /* Ebenen und Anordnung (Prozesse oben, Räume unten) */
  var EB = [["P", "Geschäftsprozesse", 40], ["A", "Informationen und Anwendungen", 178], ["S", "IT-Systeme", 330], ["H", "Host", 476], ["R", "Räume", 590]];
  var LAGE = {
    GP1: ["P", 110, 150], GP2: ["P", 380, 150], GP3: ["P", 625, 150],
    A1: ["A", 10, 120], A4: ["A", 160, 120], A2: ["A", 310, 120], A3: ["A", 460, 120], I1: ["A", 640, 120], A5: ["A", 800, 120],
    C1: ["S", 6, 96], C3: ["S", 110, 96], C2: ["S", 214, 96], S2: ["S", 318, 96], S4: ["S", 422, 96], S3: ["S", 526, 96], N1: ["S", 630, 96], S5: ["S", 734, 96], C4: ["S", 838, 96],
    S1: ["H", 410, 120],
    R2: ["R", 46, 120], R3: ["R", 202, 120], R1: ["R", 560, 120], R5: ["R", 814, 120]
  };
  var TRENN = {
    "Auftragsabwicklung": "Auftrags-|abwicklung", "Personalabrechnung": "Personal-|abrechnung", "Verzeichnisdienst": "Verzeichnis-|dienst",
    "Lohnbuchhaltung": "Lohn-|buchhaltung", "Datenbankserver": "Datenbank-|server", "Domänencontroller": "Domänen-|controller",
    "Virtualisierungshost": "Virtualisierungs-|host", "Personalabteilung": "Personal-|abteilung", "Konstruktionsarbeitsplätze": "Konstruktions-|arbeitsplätze",
    "Konstruktionsbüro": "Konstruktions-|büro", "Konstruktionszeichnungen": "Konstruktions-|zeichnungen", "Kalkulationsgrundlagen": "Kalkulations-|grundlagen",
    "Außendienst": "Außen-|dienst", "Groupware": "Group-|ware"
  };
  function zeilen(text, w) {
    var max = Math.floor((w - 8) / 6.6), teile = [];
    text.split(" ").forEach(function (wort) { (TRENN[wort] && wort.length > max ? TRENN[wort] : wort).split("|").forEach(function (t) { teile.push(t); }); });
    var z = [], akt = "";
    teile.forEach(function (t) {
      var neu = akt ? (/-$/.test(akt) ? akt + t : akt + " " + t) : t;
      if (akt && neu.length > max) { z.push(akt); akt = t; } else akt = neu;
    });
    if (akt) z.push(akt);
    return z;
  }
  var pos = {}, hoehe = {};
  Object.keys(LAGE).forEach(function (id) {
    if (!NAME[id]) throw new Error("Objekt " + id + " fehlt im Fallbeispiel");
    var l = LAGE[id], z = zeilen(NAME[id], l[2]);
    pos[id] = { eb: l[0], x: l[1], w: l[2], z: z };
    hoehe[l[0]] = Math.max(hoehe[l[0]] || 0, 26 + z.length * 15 + (l[0] === "P" ? 16 : 0));
  });
  var y = {}; EB.forEach(function (eb) { y[eb[0]] = eb[2]; });
  Object.keys(pos).forEach(function (id) { var p = pos[id]; p.y = y[p.eb]; p.h = hoehe[p.eb]; });

  var svg = '<defs><marker id="rp-pfeil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="a-pfeilspitze"/></marker>' +
    '<marker id="rp-pfeil-hoch" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="a-pfeilspitze hoch"/></marker></defs>';
  EB.forEach(function (eb) { svg += '<text class="a-spalte" x="6" y="' + (eb[2] - 9) + '">' + e(eb[1]) + "</text>"; });
  var kantenImmer = [], kantenNormal = [];
  function kante(k, d, art) {
    return '<path data-a="' + k + '" class="a-aus a-rp ' + art + '" d="' + d + '" marker-end="url(#' + (art === "hoch" ? "rp-pfeil-hoch" : "rp-pfeil") + ')"/>';
  }
  function senkrecht(a, b, art) {
    var p = pos[a], q = pos[b];
    if (!p || !q) throw new Error("Abhängigkeit " + a + "–" + b + " nicht darstellbar");
    var k = "e-" + a + "-" + b;
    return kante(k, "M" + (p.x + p.w / 2) + "," + (p.y + p.h) + " L" + (q.x + q.w / 2) + "," + (q.y - 3), art);
  }
  immer.forEach(function (x) { kantenImmer.push("e-" + x[0] + "-" + x[1]); svg += senkrecht(x[0], x[1], "immer"); });
  normalGp.forEach(function (x) { kantenNormal.push("e-" + x[0] + "-" + x[1]); svg += senkrecht(x[0], x[1], "normalgp"); });
  svg += senkrecht("GP3", "I1", "hoch");
  var i1 = pos.I1, a5 = pos.A5;
  svg += kante("e-I1-A5", "M" + (i1.x + i1.w) + "," + (i1.y + i1.h / 2) + " L" + (a5.x - 3) + "," + (a5.y + a5.h / 2), "hoch");
  var s5 = pos.S5, n1 = pos.N1, yn = s5.y + s5.h + 12;
  svg += kante("e-S5-N1", "M" + (s5.x + s5.w / 2) + "," + (s5.y + s5.h) + " L" + (s5.x + s5.w / 2) + "," + yn + " L" + (n1.x + n1.w / 2) + "," + yn + " L" + (n1.x + n1.w / 2) + "," + (n1.y + n1.h + 3), "hoch");
  Object.keys(pos).forEach(function (id) {
    var p = pos[id], cx = p.x + p.w / 2;
    svg += '<g data-a="n-' + id + '" class="a-knoten rp"><rect x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + p.h + '" rx="6"/>' +
      '<text class="a-id" x="' + cx + '" y="' + (p.y + 18) + '" text-anchor="middle">' + e(id) + "</text>";
    p.z.forEach(function (z, k) { svg += '<text class="a-name" x="' + cx + '" y="' + (p.y + 34 + k * 15) + '" text-anchor="middle">' + e(z) + "</text>"; });
    if (p.eb === "P") svg += '<text class="a-name" x="' + cx + '" y="' + (p.y + p.h - 8) + '" text-anchor="middle">Schutzbedarf ' + e(sbGp[id].loesung) + "</text>";
    svg += "</g>";
  });
  var ly = pos.R1.y + pos.R1.h + 32;
  svg += '<line class="a-rp immer" x1="6" y1="' + ly + '" x2="36" y2="' + ly + '"/><text class="a-name" x="42" y="' + (ly + 4) + '">immer zu dokumentieren</text>' +
    '<line class="a-rp normalgp" x1="250" y1="' + ly + '" x2="280" y2="' + ly + '"/><text class="a-name" x="286" y="' + (ly + 4) + '">bei normalem Schutzbedarf nicht erforderlich</text>' +
    '<line class="a-rp hoch" x1="610" y1="' + ly + '" x2="640" y2="' + ly + '"/><text class="a-name" x="646" y="' + (ly + 4) + '">nur bei hohem Schutzbedarf</text>';

  /* Ressourcenpfad von GP3: alles, was von GP3 aus über die Abhängigkeiten erreichbar ist, dazu die Firewall vor dem Segment */
  var pfad = ["GP3", "I1", "A5"], kanten = immer.concat([["GP3", "I1"], ["I1", "A5"]]);
  for (var neu = true; neu;) {
    neu = false;
    kanten.forEach(function (x) { if (pfad.indexOf(x[0]) >= 0 && pfad.indexOf(x[1]) < 0) { pfad.push(x[1]); neu = true; } });
  }
  pfad.push("N1");
  /* Geteilte Assets: auf dem Pfad von GP3 und zugleich von GP1/GP2 aus erreichbar */
  var andere = normalGp.map(function (x) { return x[1]; });
  for (neu = true; neu;) {
    neu = false;
    immer.forEach(function (x) { if (andere.indexOf(x[0]) >= 0 && andere.indexOf(x[1]) < 0) { andere.push(x[1]); neu = true; } });
  }
  var geteilt = pfad.filter(function (id) { return andere.indexOf(id) >= 0; });
  function klassen(liste, k) { var m = {}; liste.forEach(function (id) { m["n-" + id] = k; }); return m; }
  function mische() {
    var m = {};
    Array.prototype.forEach.call(arguments, function (o) { Object.keys(o).forEach(function (k) { m[k] = o[k]; }); });
    return m;
  }
  var leer = klassen(Object.keys(pos), "");
  var kPfad = mische(leer, klassen(pfad, "s-pfad"));
  /* Ab dem Ressourcenpfad: Kanten auf dem Pfad hervorheben, alle übrigen zurücknehmen */
  var blass = {}; immer.forEach(function (x) { blass["e-" + x[0] + "-" + x[1]] = pfad.indexOf(x[0]) >= 0 && pfad.indexOf(x[1]) >= 0 ? "impfad" : "blass"; });
  var voll = {}; kantenImmer.forEach(function (k) { voll[k] = "voll"; });
  var nm = function (ids) { return ids.map(function (id) { return id + " " + NAME[id]; }).join(", "); };
  var assetsPfad = pfad.filter(function (id) { return id !== "GP3"; });

  return {
    id: "ressourcenpfad", breite: 940, hoehe: ly + 18, minBreite: 760,
    titel: "Animation: Wie der Schutzbedarf der Geschäftsprozesse auf die Assets wirkt",
    einleitung: "Das Fallbeispiel als Hierarchie – Geschäftsprozesse oben, Räume unten. In Grundschutz++ erhalten die Assets keine eigene Einstufung; sie tragen die Folgen des Schutzbedarfs ihrer Prozesse.",
    quelle: "Nach BSI-Standard 300-1, Kap. 2.6, 3.2, 3.4.2 und 4.2.1 sowie Anhang 3; Objekte und Abhängigkeiten aus dem Fallbeispiel. Mobile Arbeitsplätze, Netzsegment und Außenverbindungen sind ausgeblendet.",
    svg: svg,
    schritte: [
      { titel: "Schutzbedarf nur für Geschäftsprozesse", klassen: mische(leer, { "n-GP3": "s-hoch" }), hervor: ["n-GP1", "n-GP2", "n-GP3"],
        text: "Grundschutz++ stellt den Schutzbedarf je Geschäftsprozess fest: GP1 " + NAME.GP1 + " " + sbGp.GP1.loesung + ", GP2 " + NAME.GP2 + " " + sbGp.GP2.loesung +
          ", GP3 " + NAME.GP3 + " " + sbGp.GP3.loesung + ". Die Ebenen darunter erhalten keine eigene Einstufung." },
      { titel: "Abhängigkeiten, die immer gelten", an: kantenImmer, klassen: voll,
        text: "Für alle Prozesse sind mindestens die Abhängigkeiten zwischen Anwendungen und IT-Systemen (physisch und virtuell) sowie zwischen IT-Systemen und Räumen zu dokumentieren – das Strukturbild des Fallbeispiels." },
      { titel: "Zugehörigkeit zum Prozess – nur bei hohem Schutzbedarf", an: kantenNormal.concat(["e-GP3-I1", "e-I1-A5"]),
        klassen: mische(klassen(["I1", "A5"], "s-pfad")), hervor: ["e-GP3-I1", "e-I1-A5", "n-I1", "n-A5"],
        text: "Für GP3 wird zusätzlich dokumentiert, welche Assets zum Prozess gehören: " + abh("D5").titel + "; " + abh("D4").titel.replace(/^GP3/, "GP3") +
          ". Für GP1 und GP2 mit normalem Schutzbedarf ist diese Zuordnung nicht erforderlich (gepunktet)." },
      { titel: "Der Ressourcenpfad von GP3", an: ["e-S5-N1"], aus: kantenNormal, klassen: mische(kPfad, blass), hervor: assetsPfad.map(function (id) { return "n-" + id; }),
        text: "Von oben nach unten ergibt sich, worauf GP3 angewiesen ist: " + nm(assetsPfad) + ". Die Firewall gehört dazu, weil sie das Konstruktionssegment abtrennt. Diese Assets tragen den hohen Schutzbedarf mit, ohne selbst eingestuft zu werden." },
      { titel: "Was das für die Assets auf dem Pfad bedeutet",
        text: "Ihre Anforderungen gelten auf dem Niveau normal-SdT; die KANN-Anforderungen des Niveaus erhöht sind Kandidaten für die Risikobetrachtung. Die Risikobetrachtung läuft auf Ebene von GP3 entlang dieses Pfads; kritische Assets wie der PDM-Server oder der Zeichnungsbestand werden bei Bedarf einzeln betrachtet (Mindestkriterien 13 und 32)." },
      { titel: "Assets, die sich Prozesse teilen (Interpretation)", klassen: mische(kPfad, blass, klassen(geteilt, "s-geteilt")), hervor: geteilt.map(function (id) { return "n-" + id; }),
        text: nm(geteilt) + " liegen auf dem Pfad von GP3 und werden auch für GP1 und GP2 gebraucht. Der Standard regelt dafür keine Vererbung. Auslegung in dieser App: Sie werden in der Risikobetrachtung von GP3 mitbetrachtet – die Maßnahmen wirken dann auch für GP1 und GP2." }
    ]
  };
};

/* BCM, Station 1: BCMS-Stufen in zwei Dimensionen und die Wege zum Standard-BCMS (BSI-Standard 200-4, Kap. 2.6) */
GS.animationen.bcmsStufen = function () {
  var ST = GS.bcm.stufen, e = GS.anim.esc;
  var dim = {}; ST.dimensionen.forEach(function (d) { dim[d.stufe] = d; });
  var x0 = 215, y0 = 40, cw = 315, ch = 130;
  /* Zelle je Stufe: Spalte nach Umfang (eingeschränkt | alle), Zeile nach Methodik (vollständig oben | vereinfacht unten) */
  function zelle(k) { var d = dim[k]; return [d.umfang === "eingeschränkt" ? 0 : 1, d.methodik === "vollständig" ? 0 : 1]; }
  var svg = '<defs><marker id="st-pfeil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" class="a-pfeilspitze st"/></marker></defs>';
  for (var c = 0; c < 2; c++) for (var r = 0; r < 2; r++) svg += '<rect class="a-feldrahmen" x="' + (x0 + c * cw) + '" y="' + (y0 + r * ch) + '" width="' + cw + '" height="' + ch + '"/>';
  svg += '<text class="a-spalte" x="' + (x0 + cw / 2) + '" y="' + (y0 - 12) + '" text-anchor="middle">eingeschränkter Umfang</text>' +
    '<text class="a-spalte" x="' + (x0 + 1.5 * cw) + '" y="' + (y0 - 12) + '" text-anchor="middle">alle Geschäftsprozesse</text>' +
    '<text class="a-spalte" x="' + (x0 - 12) + '" y="' + (y0 + ch / 2 + 4) + '" text-anchor="end">vollständige Methodik</text>' +
    '<text class="a-spalte" x="' + (x0 - 12) + '" y="' + (y0 + 1.5 * ch + 4) + '" text-anchor="end">vereinfachte Methodik</text>';
  var mitte = {};
  ["R", "A", "S"].forEach(function (k) {
    var z = zelle(k), x = x0 + z[0] * cw + 75, y = y0 + z[1] * ch + 42;
    mitte[k] = [x + 90, y + 23];
    svg += GS.anim.knoten("s-" + k, x, y, k === "S" ? "Ziel für jede Institution" : "Einstiegsstufe", { gw: false, kennung: ST.namen[k], breite: 180, aus: true });
  });
  svg += '<text data-a="leer" class="a-name a-aus" x="' + (x0 + 1.5 * cw) + '" y="' + (y0 + 1.5 * ch + 4) + '" text-anchor="middle">im Stufenmodell nicht vorgesehen</text>';
  function pfeil(p) {
    var a = mitte[p.von], b = mitte[p.nach], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
    var k1 = [a[0] + dx / l * 70, a[1] + dy / l * 30], k2 = [b[0] - dx / l * 98, b[1] - dy / l * 30];
    if (Math.abs(dy) < 1) { k1 = [a[0] + 92, a[1]]; k2 = [b[0] - 94, b[1]]; }
    if (Math.abs(dx) < 1) { k1 = [a[0], a[1] - 25]; k2 = [b[0], b[1] + 27]; }
    var lx = (k1[0] + k2[0]) / 2, ly = (k1[1] + k2[1]) / 2;
    return '<g data-a="p-' + p.id + '" class="a-aus a-stpfad"><line x1="' + k1[0] + '" y1="' + k1[1] + '" x2="' + k2[0] + '" y2="' + k2[1] + '" marker-end="url(#st-pfeil)"/>' +
      '<circle cx="' + (lx + (Math.abs(dx) < 1 ? -16 : 0)) + '" cy="' + (ly + (Math.abs(dy) < 1 ? -14 : 0)) + '" r="11"/><text x="' + (lx + (Math.abs(dx) < 1 ? -16 : 0)) + '" y="' + (ly + (Math.abs(dy) < 1 ? -10 : 4)) + '" text-anchor="middle">' + p.id + "</text></g>";
  }
  ST.pfade.forEach(function (p) { svg += pfeil(p); });
  svg += '<text data-a="zyklen" class="a-name a-aus" x="' + ((mitte.A[0] + mitte.S[0]) / 2) + '" y="' + (mitte.A[1] - 38) + '" text-anchor="middle">Umfang wächst mit jedem Zyklus</text>';
  var pf = {}; ST.pfade.forEach(function (p) { pf[p.id] = p; });
  return {
    id: "bcmsStufen", breite: 860, hoehe: 310, minBreite: 620,
    titel: "Animation: Die BCMS-Stufen und die Wege zum Standard-BCMS",
    einleitung: "Die drei Stufen unterscheiden sich in zwei Dimensionen: wie vollständig die Methodik ist und wie viele Geschäftsprozesse betrachtet werden.",
    quelle: "Nach BSI-Standard 200-4, Kap. 2.6 und 2.6.1 (Abbildungen 8 und 9, eigene Darstellung).",
    svg: svg,
    schritte: [
      { titel: "Zwei Dimensionen", text: "Methodik: vollständig oder vereinfacht – vereinfacht heißt, detaillierte Analysen der Rahmenbedingungen und der Notfallvorsorge werden zurückgestellt. Umfang: eingeschränkt auf ausgewählte Geschäftsprozesse oder alle im Geltungsbereich." },
      { titel: ST.namen.S, an: ["s-S"], hervor: ["s-S"],
        text: "Vollständige Methodik, " + dim.S.umfang + ". Das Standard-BCMS sichert alle zeitkritischen Geschäftsprozesse angemessen ab; nur damit ist das sicher gewährleistet." },
      { titel: ST.namen.A, an: ["s-A"], hervor: ["s-A"],
        text: "Vollständige Methodik, aber zunächst ein eingeschränkter Umfang mit möglichst vielen der zeitkritischsten Geschäftsprozesse (BIA-Vorfilter). Die betrachteten Prozesse werden wirksam abgesichert." },
      { titel: ST.namen.R, an: ["s-R", "leer"], hervor: ["s-R"],
        text: "Vereinfachte Methodik und eingeschränkter Umfang: schnell eine Fähigkeit zur Notfallbewältigung mit vorhandenen Mitteln. Eine vereinfachte Methodik für alle Prozesse sieht das Modell nicht vor." },
      { titel: "Weg a", an: ["p-a"], hervor: ["p-a"], text: pf.a.text + "." },
      { titel: "Weg b", an: ["p-b"], hervor: ["p-b"], text: pf.b.text + ". Das Reaktiv-BCMS muss nach einem einzigen Zyklus weiterentwickelt werden." },
      { titel: "Weg c", an: ["p-c", "zyklen"], hervor: ["p-c"], text: pf.c.text + ". Die Ressourcen lassen sich mit jedem Zyklus anhand der Erfahrungen anpassen." },
      { titel: "Brandtwerk", hervor: ["s-S"], text: "Brandtwerk steigt direkt mit dem Standard-BCMS ein: Der Vertrag verlangt den Nachweis für alle lieferrelevanten Prozesse, und die Ressourcen reichen für den vollständigen Aufbau." }
    ]
  };
};
