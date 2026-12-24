# Hour of Ember

YouTube-Kanal mit 90-minütigen Entspannungsvideos. Bilder und Clips entstehen über Higgsfield,
der Ton sind echte Aufnahmen aus der Epidemic-Sound-Suche von Higgsfield, der Schnitt läuft
mit ffmpeg.

## So entsteht eine Folge

`/ember-episode` führt durch vier Agenten (`.claude/agents/`):

| Agent | Aufgabe | Credits |
|---|---|---|
| `ember-scene-director` | Szene, Prompts, Ton, Titel | nein |
| `ember-producer` | Startbild, 8-s-Clip, Ton laden | ca. 17 je Folge |
| `ember-editor` | Schleife prüfen, 90 Minuten rendern | nein |
| `ember-publisher` | Upload-Paket für YouTube Studio | nein |

Der Clip beginnt und endet auf demselben Bild; sein Ende wird zusätzlich eine Sekunde lang in den
Anfang überblendet, damit kein Schnitt sichtbar ist. Er wird einmal kodiert und dann nur noch aneinandergehängt. Der Ton läuft in eigenen, deutlich
längeren Schleifen, damit er sich nicht alle 8 Sekunden wiederholt.

    python3 pipeline/render.py episodes/001-the-midnight-hour/episode.json --minutes 1   # Vorschau
    python3 pipeline/render.py episodes/001-the-midnight-hour/episode.json               # 90 Minuten

Zum Weitergeben packt `pipeline/kit.py` je Folge nur die 7-s-Bildschleife, eine 10-minütige
Tonschleife, Thumbnail und YouTube-Texte (zusammen ca. 20 MB) samt Startskript für Windows und
Mac. Daraus entstehen die 4-GB-Dateien direkt auf dem eigenen Rechner.

Das Ergebnis liegt in `episodes/<folge>/work/`. Nötig sind Python ab 3.9 und ffmpeg.

**Medien gehören nicht in Git:** Das Repo ist öffentlich, und die Tonaufnahmen sind lizenziert.

## Kosten (Higgsfield, Dezember 2026)

| Posten | Credits |
|---|---|
| Startbild 2K | 0,75 |
| Clip 8 s, 2K, MiniMax H3 | 16 |
| zum Vergleich: 8 s, 1080p, MAGI-2 | 20 |

## Kanal einrichten (einmalig, von Hand)

1. YouTube Studio: neuen Kanal anlegen, Name und Handle aus `brand/BRAND.md`.
2. Unter youtube.com/verify die Telefonnummer bestätigen. **Ohne das sind nur 15 Minuten
   Videolänge erlaubt.**
3. Profilbild, Banner und Beschreibung aus `brand/` einsetzen.

## Checkliste je Upload

- [ ] Mit Kopfhörern probegehört: kein Knacken, keine Stimmen, kein auffälliges Muster
- [ ] Schleife einmal 30 Sekunden am Stück angesehen
- [ ] "AI use" auf **Ja** (realistische, nicht existierende Szene)
- [ ] "Nicht speziell für Kinder"
- [ ] Titel, Beschreibung und Tags aus `episode.json`, Startbild als Thumbnail
- [ ] Erst "Nicht gelistet", nach der Verarbeitung prüfen, dann veröffentlichen

## Veröffentlichung

Zwei Folgen pro Woche statt alle auf einmal, Feuer und Wasser im Wechsel:
001, 002, 004, 006, 009, 005, 003, 007, 011, 008, 010.

## Risiko: Monetarisierung

Das Partnerprogramm verlangt 1.000 Abos plus 4.000 Stunden Wiedergabezeit in 12 Monaten.
Danach prüft YouTube den ganzen Kanal. Ausgeschlossen ist unter anderem KI-Material aus
Vorlagen, das nach Massenproduktion aussieht
([Regel](https://support.google.com/youtube/answer/1311392)). Ein 8-Sekunden-Clip in
90-Minuten-Schleife liegt nah an dieser Grenze. Hochladen ist erlaubt, Werbeeinnahmen sind
nicht sicher. Dagegen hilft: deutlich verschiedene Orte, echter Ton, wenige Uploads, und bei
den Folgen, die gut laufen, mehrere Clips statt einem (`clips` in `episode.json` nimmt eine Liste).

Vor dem ersten öffentlichen Video in den Higgsfield-Bedingungen nachsehen, ob der Starter-Plan
die kommerzielle Nutzung der Clips und der Epidemic-Aufnahmen auf YouTube abdeckt.
