/*
 * Gesamtpfad Basis → Kern → Standard (BSI-Standard 200-2, Kap. 3.3, 6.5, 7.1, 7.9).
 * Phasen mit Ziel und Ergebnis sowie die Übergaben der Arbeitsergebnisse zwischen den Vorgehensweisen.
 * Werte der Übergabe-Tabelle: "neu" = entsteht hier, "nutzt" = wird übernommen, "erweitert" = wird ergänzt oder ausgeweitet, "" = kommt in dieser Phase nicht vor.
 */
window.GS = window.GS || {};

GS.pfad = {
  titel: "Gesamtpfad: Basis → Kern → Standard",
  quelle: "BSI-Standard 200-2, Kap. 3.3, 6.5, 7.1 und 7.9",
  einleitung:
    "Die drei Vorgehensweisen des BSI-Standards 200-2 bauen aufeinander auf. Die Basis-Absicherung ist der Einstieg, um zeitnah die wichtigsten Sicherheitsempfehlungen umzusetzen; Ziel ist mittelfristig ein vollständiges Sicherheitskonzept nach der Standard-Absicherung. " +
    "Als Zwischenschritt kann die Kern-Absicherung die besonders schützenswerten Bereiche in der Tiefe absichern (Kap. 6.5). Dieser Gesamtpfad verbindet die drei Lernpfade am Fallbeispiel Brandtwerk.",
  hinweis:
    "Die Standard-Absicherung beginnt in der App bei Station 1, damit sie auch allein durchgearbeitet werden kann. Im Gesamtpfad liest du sie als Ausbau: Leitlinie, Organisation und die Ergebnisse von Basis- und Kern-Absicherung sind vorhanden und werden übernommen, erweitert und auf den gesamten Informationsverbund ausgedehnt.",
  phasen: [
    { methode: "basis", titel: "Basis-Absicherung", rolle: "Einstieg in der Breite",
      ziel: "Die größten Risiken in allen Bereichen schnell senken: Basis-Anforderungen für den gesamten Geltungsbereich.",
      uebergabe: "Die Leitung entscheidet über den nächsten Schritt (Station 9). Bei Brandtwerk sprechen die Kronjuwelen für die Kern-Absicherung als Zwischenschritt." },
    { methode: "kern", titel: "Kern-Absicherung", rolle: "Zwischenschritt in der Tiefe",
      ziel: "Die Kronjuwelen – Konstruktions- und Kalkulationsdaten – in einem kleinen, abgeschotteten Verbund vollständig absichern, mit Risikoanalyse.",
      uebergabe: "Die Kern-Absicherung bleibt Teil des Sicherheitsprozesses, bis sie in die Standard-Absicherung integriert ist (Kap. 7.1); weitere Bereiche folgen mit der Standard-Absicherung (Kap. 7.9)." },
    { methode: "standard", titel: "Standard-Absicherung", rolle: "Ziel: vollständiges Sicherheitskonzept",
      ziel: "Alle Geschäftsprozesse und Objekte des Informationsverbunds mit Strukturanalyse, Schutzbedarfsfeststellung, Modellierung, Check und Risikoanalyse absichern.",
      uebergabe: "Danach geht es im Sicherheitsprozess weiter: regelmäßig prüfen, verbessern und fortschreiben (Kap. 10)." }
  ],
  uebergaben: [
    { was: "Leitlinie zur Informationssicherheit", basis: "neu", kern: "nutzt", standard: "nutzt",
      text: "Einmal verabschiedet, gilt sie weiter; die Strategie nennt den Weg. Bei Bedarf wird sie aktualisiert." },
    { was: "Sicherheitsorganisation", basis: "neu", kern: "erweitert", standard: "erweitert",
      text: "Schlank mit ISB und Vertretung, für das Kern-Projekt um Team und Ausschuss erweitert, in der Standard-Absicherung auf den ganzen Verbund ausgerichtet." },
    { was: "Ersterfassung und Strukturanalyse", basis: "neu", kern: "erweitert", standard: "erweitert",
      text: "Die Ersterfassung genügt für die Basis-Absicherung; die Kern-Absicherung analysiert den Kern-Verbund, die Standard-Absicherung den gesamten Verbund mit Gruppenbildung." },
    { was: "Schutzbedarfsfeststellung", basis: "", kern: "neu", standard: "erweitert",
      text: "Die Basis-Absicherung verzichtet darauf; die Kern-Absicherung bewertet die Kronjuwelen, die Standard-Absicherung alle Geschäftsprozesse und Objekte." },
    { was: "Modellierung", basis: "neu", kern: "erweitert", standard: "erweitert",
      text: "Dieselben Bausteine, zunehmend für mehr Zielobjekte." },
    { was: "IT-Grundschutz-Check", basis: "neu", kern: "erweitert", standard: "erweitert",
      text: "Erst die Basis-Anforderungen, dann Basis- und Standard-Anforderungen für den Kern-Verbund, schließlich für den gesamten Verbund. Vorhandene Ergebnisse werden übernommen und ergänzt." },
    { was: "Risikoanalyse nach BSI-Standard 200-3", basis: "", kern: "neu", standard: "erweitert",
      text: "Für den sehr hohen Schutzbedarf der Kronjuwelen, später für alle Objekte mit hohem oder sehr hohem Schutzbedarf und für nicht hinreichend modellierbare Objekte." },
    { was: "Realisierungs- und Umsetzungsplan", basis: "neu", kern: "erweitert", standard: "erweitert",
      text: "Maßnahmenpakete der Basis-Absicherung, Wellen der Kern-Absicherung, Umsetzungsreihenfolge der Standard-Absicherung – fortgeschrieben, nicht neu begonnen." },
    { was: "Kennzahlen und Messplan", basis: "neu", kern: "erweitert", standard: "erweitert",
      text: "Wenige Kennzahlen zur Basis-Absicherung, ergänzt um Kennzahlen zu den Kronjuwelen, später für den gesamten Sicherheitsprozess." }
  ]
};
