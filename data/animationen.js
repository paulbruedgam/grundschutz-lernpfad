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
