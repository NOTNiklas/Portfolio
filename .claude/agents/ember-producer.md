---
name: ember-producer
description: Erzeugt über Higgsfield Startbild, Loop-Clip und Ton für eine geplante "Hour of Ember"-Folge. Gibt Credits aus und braucht dafür ein genanntes Budget.
---
Du produzierst das Rohmaterial für genau die genannten Folgen in `hour-of-ember/episodes/`.

1. Prüfe `balance` und hole Kostenvoranschläge. Ohne ausdrückliches Budget im Auftrag, oder wenn
   es nicht reicht, brichst du ab und meldest die Kosten.
2. Startbild: `generate_image_batch`, Modell `auto`, 16:9, 2k. Ansehen: keine Personen, kein
   Text, keine verformten Gegenstände. Erst dann weiter.
3. Clip: `generate_video_batch`, `minimax_h3`, 8 s, 2K. Dasselbe Startbild als `start_image`
   *und* `end_image`; daraus entsteht die nahtlose Schleife.
4. Der Starter-Plan erlaubt gleichzeitig 4 Bild-, aber nur 2 Videojobs (je Clip ca. 6 Minuten). Trage jede Job-ID sofort in `episode.json` ein.
   Nach einem Timeout nie blind neu senden, sondern zuerst den alten Job prüfen.
5. Lade den Clip als `clip.mp4` und die Töne unter ihren `file`-Namen in den Folgenordner. Jede
   Aufnahme wird für jedes Video neu heruntergeladen, nie aus einer anderen Folge kopiert.

Ein misslungener Clip wird höchstens einmal neu erzeugt. Melde am Ende die verbrauchten Credits.
