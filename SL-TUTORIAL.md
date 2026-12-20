# SL-Tutorial: Die Kampagnen-Konsole auf GitHub verstehen und steuern

Willkommen, Spielleiter! Dieses Tutorial führt dich Schritt für Schritt durch alles, was du brauchst: die Einladung annehmen, das Repo verstehen, Dateien ändern, und vor allem: **wo du überall die Rechte und Einstellungen kontrollierst**. Am Ende steht ein Abschnitt, wie du mit deinem Anthropic-Abo (Claude) die bestehende Kampagnen-Infrastruktur selbst weiterbauen kannst.

---

## 1. Die Einladung annehmen

1. Du erhältst eine E-Mail von GitHub ("Invitation to join ...") oder eine Benachrichtigung auf github.com (Glocke-Symbol oben rechts).
2. Klicke auf den Link bzw. die Benachrichtigung und dann auf **Accept invitation**.
3. Ab sofort siehst du das Repository unter github.com/TravellingBand/Scouting in deiner Repo-Liste.

> **Kurzer Check:** Wenn du unter github.com/TravellingBand/Scouting den Reiter **Settings** siehst, hast du Admin-Rechte. Ohne Settings-Reiter hast du mindestens Schreibrechte (siehe Abschnitt 4).

## 2. Was liegt hier überhaupt? (Bestandsübersicht)

| Datei/Ort | Was es ist | Wer pflegt es typischerweise |
|---|---|---|
| `daten.json` | **Das Herzstück:** alle Kampagnendaten (Charaktere, Schiff, Story, Personen, bekannte Welten, Spielzeit). Struktur und Version stehen im Feld `version` / `updatedAt`. | SL (direkt im Browser editierbar) |
| `index.html` | Die "Konsole": Spieler-Website, lädt `daten.json` und zeigt alles an (Tabs: Spielstory, Personen & Welten, HighnDry, Archiv). Aktualisiert sich automatisch ca. alle 5 Minuten. | SL/Claude (Änderungen = HTML/JS) |
| `README.md` | Kurze Beschreibung des Repos | beliebig |
| `kampagne/` | Kampagnenmaterialien | SL |
| `roll20-bots/` | API-Skripte für Roll20 | SL/Claude |

**Die Spieler-Website:** https://travellingband.github.io/Scouting/ (GitHub Pages, veröffentlicht automatisch aus dem `main`-Branch).

**Datenfluss:** Spieler schreiben Notizen über die Website in ein Google-Formular -> landen in einem Google Sheet. Ein automatisierter Abgleich (läuft außerhalb von GitHub als geplanter Task bei Matthias) liest das Sheet und committet zusammengeführte Notizen nach `daten.json`.

## 3. GitHub-Grundlagen in 5 Minuten

- **Repository (Repo)** = das Projekt, hier: die Kampagne. Enthält alle Dateien plus die komplette Änderungshistorie.
- **Commit** = eine gespeicherte Änderung mit Nachricht (z. B. "Termin 4: Notizen abgeglichen"). Nichts geht verloren, alles rückgängig machbar.
- **Branch `main`** = die "aktuelle Wahrheit". Was auf `main` liegt, ist auf der Website live.
- **Pull Request (PR)** = Vorschlag für eine Änderung, die erst besprochen/geprüft wird, bevor sie auf `main` landet. Für euch meist nicht nötig, aber nützlich zum Experimentieren.

### Datei direkt im Browser ändern (der wichtigste Vorgang)

1. Öffne die Datei im Repo (z. B. `daten.json`).
2. Klicke auf den **Bleistift** (rechts oben über dem Dateiinhalt).
3. Ändere den Text. Bei `daten.json` gilt: **nichts umbenennen, keine Felder wegwerfen**, nur Werte ändern oder Einträge ergänzen (siehe Abschnitt 5).
4. Unten: Commit message schreiben, z. B. "Spielzeit aktualisiert", und **Commit changes** klicken.
5. Fertig. GitHub Pages veröffentlicht die Änderung innerhalb von 1-2 Minuten auf der Website.

Historie ansehen: Reiter **Code** -> die Liste der Commits ("Commits" rechts über der Dateiliste). Jeder Commit kann eingesehen und wiederhergestellt werden (bei `daten.json`: Commit öffnen -> bei der alten Version auf "..." -> **View at this commit**; mit Admin-Rechten kannst du auch per "Revert" zurückrollen).

## 4. Rechte & Kontrolle (wo du was änderst)

Hier hast du als SL die volle Kontrolle. Alle Punkte erreichst du über den Reiter **Settings** im Repo (nur mit Admin-Rechten sichtbar):

1. **Wer mitmachen darf (Zugriff):**
   - Repo -> **Settings** -> **Collaborators** (bei persönlichen Repos) bzw. **Access** (bei Organisations-Repos, z. B. TravellingBand).
   - Dort siehst du jede Person mit ihrer Rolle. Du kannst dort auch neue Spieler/Personen einladen (**Add people**) und Rollen ändern oder entfernen.
2. **Rollen verstehen (GitHub):**
   - **Read** = darf nur lesen.
   - **Write** = darf Commits machen (für Spieler-Mitspieler "Notizen" oder Helfer passend).
   - **Admin** = darf alles: Settings, Rechte verwalten, Repo löschen. Das ist die Rolle, die du als SL letztlich brauchst.
   - In einer Organisation: **Settings** -> **Member privileges** (Basisrechte aller Mitglieder) und **Teams**: Du kannst z. B. ein Team "SL" mit Admin und ein Team "Spieler" mit Read/Write anlegen. Rollen pro Repo vergibst du in **Settings -> Access**.
3. **Wer direkt auf `main` pushen darf (Änderungsschutz):**
   - **Settings** -> **Branches** -> **Add branch protection rule** für `main`.
   - Nützliche Optionen: "Require a pull request before merging" (niemand darf direkt auf main schreiben, alles über PR), "Restrict who can push" (explizite Liste).
   - **Achtung:** Wenn der automatische Notiz-Abgleich direkt nach `main` committet, darf `main` nicht so gesperrt werden, dass Roboter/Bots blockiert werden ("Do not allow bypassing" nur bewusst setzen, sonst blockierst du den Auto-Abgleich).
4. **Die Website (GitHub Pages):**
   - **Settings** -> **Pages**: dort steht, aus welchem Branch/Ordner veröffentlicht wird (aktuell: `main` /root). Hier kannst du auch eine eigene Domain eintragen oder die Veröffentlichung deaktivieren.
5. **Orga-Ebene (nur wenn TravellingBand eine Organisation ist):**
   - github.com/TravellingBand -> **Settings** -> **Member privileges**: Standardrechte für alle Mitglieder.
   - **People**: Mitglieder aufnehmen, entfernen, in Rollen (Owner/Moderator/Mitglied) setzen.
   - **Teams**: Gruppen bilden und ihnen Repo-Zugriffe zuweisen.
6. **Sicherheit:** Settings -> **Collaborators & teams** und Settings -> **Audit log** (wer hat wann was geändert). Wenn jemand ausscheidet: hier entfernen, nicht nur das Passwort deswegen ändern.

## 5. `daten.json` pflegen ohne Schaden

Damit Website und der Auto-Abgleich weiter funktionieren, gelten diese Regeln:

- **Niemals Feldnamen umbauen oder Top-Level-Keys entfernen.** Erwartet werden: `worlds, gueter, routes, story, personen, bekannteWelten, chars, ship, spiel, news` plus `updatedAt` und `version`.
- **Bei jeder Änderung:** `version` um 1 erhöhen und `updatedAt` auf heute setzen (Format JJJJ-MM-TT).
- **Neue Spieler** bekommst du über einen neuen Eintrag im `chars`-Array (Schema wie bei Eladio: `name, spieler, rolle, status, stats, notizen`). Der Auto-Abgleich liest die erwarteten Spieler dynamisch aus `chars[].spieler`.
- **Spielzeit** (`spiel.refDatum`, `tagImJahr`) nur ändern, wenn das Datum wirklich fortschreiten soll.
- **Fehler-Rückweg:** Commit-Historie -> alte Version wiederherstellen (Abschnitt 3).
- **Nie Binärdateien** (Bilder, PDFs) als Basisdaten ersetzen, ohne vorher zu wissen, was `index.html` erwartet (Portraits: `portrait-*.jpg`).

## 6. Weiterbauen mit Claude (Anthropic-Abo)

Du hast ein Anthropic-Abo, also mindestens Claude in claude.ai; je nach Plan auch **Claude Code** (Terminal-Agent). Damit kannst du alles hier ohne Programmierkenntnisse weiterentwickeln:

### Variante A: claude.ai im Browser (immer verfügbar)

1. Erstelle ein **Project** (Sidebar -> Projects -> New project) namens "Traveller-Kampagne".
2. Lade als Project-Knowledge die Dateien hoch: `daten.json`, `index.html`, dieses Tutorial. (Download je Datei: im Repo auf die Datei -> Raw bzw. Download.)
3. Arbeite im Chat: "Ändere in daten.json X und Y", "Entwirf eine Erweiterung für index.html, die ...". Claude gibt dir den geänderten Code als Artefakt, du kopierst ihn in GitHub (Bleistift-Editor) und committest.

### Variante B: Claude Code (der Agent arbeitet direkt im Repo)

Wenn dein Abo Claude Code enthält (oder du die Claude-Desktop-App nutzt):

1. Installiere GitHub Desktop (desktop.github.com) und klone das Repo ("Clone a repository" -> TravellingBand/Scouting). Damit hast du eine lokale Kopie auf deinem Rechner.
2. Starte Claude (Desktop-App -> Claude Code, oder Terminal im Repo-Ordner mit `claude`).
3. Sage ihm, was zu tun ist. Bewährte Anweisungen:
   - "Lies daten.json. Erhöhe die Version um 1, setze updatedAt auf heute und füge im chars-Array den neuen Spieler ... hinzu: { ... }."
   - "Erweitere index.html im Tab 'Personen & Welten' um einen Upload-Button, der auf <URL> verlinkt. Ändere sonst nichts am bestehenden Code."
   - "Fasse die Spieler-Notizen (Text folgt) in daten.json im story-Eintrag für Termin 5 zusammen."
   - Wichtig als Standarde Weisung an Claude: "Verändere die Feldnamen und Top-Level-Keys von daten.json nicht, erhöhe version bei jeder Daten-Änderung, committle nur Textdateien, keine Binärdateien."
4. Claude committet lokal; mit "push" (oder in GitHub Desktop auf **Push origin**) landet es auf GitHub und damit auf der Website.

### Bonus: Claude auf GitHub

Anthropic bietet eine GitHub-App ("Claude Code on GitHub") und Copilot-ähnliche Integrationen. Wer Admin ist, kann sie unter **Settings -> Integrations/Applications** bzw. github.com/apps verwalten; als SL mit Admin kannst du später @claude in Issues/PRs verwenden, z. B. "@claude ergänze die fehlenden Weltdaten in daten.json".

## 7. Kurz-Checkliste "Ich habe alles unter Kontrolle"

- [ ] Einladung angenommen, Login funktioniert
- [ ] Settings-Reiter sichtbar (= Admin) oder Rollen geklärt
- [ ] Weiß, wo ich Dateien im Browser bearbeite (Bleistift)
- [ ] Weiß, wo ich Rechte verwalte (Settings -> Collaborators/Access)
- [ ] Weiß, wo die Website veröffentlicht wird (Settings -> Pages)
- [ ] Weiß, wie ich alte Versionen wiederherstelle (Commits/Historie)
- [ ] Projekt in claude.ai angelegt ODER Claude Code mit lokalem Clone eingerichtet
- [ ] Erste eigene Änderung committet (z. B. Notiz in `daten.json`)

---

*Stand: Dezember 2026. Fragen an Matthias oder direkt an Claude/Claude Code mit dem Repo als Kontext stellen.*
