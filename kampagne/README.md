# Kampagne-Archiv (kampagne/)

Rechner-unabhängiges Archiv der Kampagne "Scouting" (Schiff HighnDry). Kein Datenbank-Server: Die Tabellen liegen als Text (CSV/Markdown) im Repo. Abfragen (Bilanzen, Kalender, Volltextsuche) erfolgen bei Bedarf über eine SQLite im Arbeitsspechner, die aus diesen Dateien gespeist wird.

## Dateien

| Datei | Inhalt |
|---|---|
| transaktionen.csv | Alle Geldbewegungen von Crew und Schiff |
| kalender.csv | Spiel-Zeitstrahl: Ereignisse nach Termin, Ort und Spiel-Tag |
| protokolle/termin-XX.md | Volltext-Protokoll je Session (Zusammenfassung + Spieler-Notizen) |

## Schema transaktionen.csv

```
id,termin,spieltag,akteur,kategorie,betrag,beschreibung,quelle,status
```

- betrag: positiv = Einnahme, negativ = Ausgabe. Leer = Betrag unbekannt, Klärung offen.
- akteur: "Crew" (gemeinschaftlich), "Schiff", oder Personenname (Eladio/Nanette/Cameron/Kimberly).
- status: "belegt" (aus Protokoll oder Abgleich), "offen" (bis Zahlung oder SL-Klärung).

## Schema kalender.csv

```
id,termin,spieltag,ort,ereignis,beschreibung,quelle
```

- spieltag: Spiel-Tag im Jahr (Imperiales Datum). Referenz: daten.json spiel.jahr (1105), spiel.tagImJahr = aktueller Stand. Leer, wenn unbekannt.
- Neue Ereignisse erhalten fortlaufende IDs je Termin (K5-01, K5-02 ...).

## Regeln

- Nur Text in diesem Ordner: Binärdateien werden über den GitHub-Connector beschädigt (Bilder immer per Browser-Upload ins Repo).
- Wer schreibt: der Auto-Abgleich-Task (Vibe), Vibe im Chat, oder der SL (via Claude bzw. direkt im Repo). daten.json bleibt der Vertrag mit der Spieler-Konsole; dieses Archiv ist abgeleitet, niemals umgekehrt.
- Zeilen nur anfügen oder korrigieren, nicht löschen: Die Historie ist der Zweck des Archivs. Git speichert zusätzlich jeden alten Stand.
- Bekannte Stände und offene Punkte (Stand Termin 4): Eladio Bargeld ca. 670 Cr (Charakterblatt); Schiffs-Credits offen (SL); Monatsrate 40000 Cr und Mithril-Bezahlung 100000 Cr noch nicht gezahlt; Software-Lizenz nur 1 Monat; Laser-Carbine-Schaden 3W6 vs 4W6 offen.
