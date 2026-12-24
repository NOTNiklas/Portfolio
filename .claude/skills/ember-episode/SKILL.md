---
name: ember-episode
description: Produziert eine oder mehrere "Hour of Ember"-Folgen von der Idee bis zum Upload-Paket. Nutzen bei /ember-episode oder wenn der Nutzer neue Ambience-Videos für den Kanal möchte.
---
Führe die Folge durch vier Agenten, jeweils mit dem Folgenordner als Auftrag:

1. `ember-scene-director` plant. Entfällt, wenn der Ordner schon eine fertige Planung hat.
2. **Freigabe:** Zeig dem Nutzer Szene und Kostenvoranschlag. Erst nach einem Ja oder innerhalb
   eines bereits genannten Budgets geht es weiter.
3. `ember-producer` erzeugt Startbild, Clip und Ton. Nenne ihm das Budget.
4. `ember-editor` rendert und prüft. Bei einer sichtbaren Naht einmal zurück zu Schritt 3.
5. `ember-publisher` erstellt das Upload-Paket.

Mehrere Folgen dürfen bei Planung und Upload-Paket parallel laufen. Rendern nacheinander, denn
ffmpeg lastet die Maschine schon mit einer Folge aus. Schließe mit einer Liste der fertigen
Folgen, den verbrauchten Credits und dem, was der Nutzer noch tun muss.
