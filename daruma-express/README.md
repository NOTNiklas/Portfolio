# Daruma Express

Eine Japanisch-Lernapp auf Deutsch, aufgebaut als Bahnreise: 8 Linien, 63 Stationen, jede mit Erklärung, Übungen und Stempel. Dazu Widgets für den Home-Bildschirm, wie man sie von Duolingo kennt.

## Was drin ist

| Bereich | Inhalt |
| --- | --- |
| Lernstoff | 63 Stationen, 834 Wörter, 384 Sätze, 182 Kanji, 20 Geschichten, alle Hiragana und Katakana |
| Schreiben | Zeichen mit dem Finger nachfahren, Strichfolge und Richtung werden geprüft |
| Sprechen | Nachsprechen mit Spracherkennung, Rollen in Dialogen |
| Lesen | Geschichten, Furigana zum Ein- und Ausblenden, Kanji-Lesungen |
| Verstehen | Hörübungen, Diktat, Sätze bauen, Grammatik mit Begründung zu jeder Antwort |
| Unterwegs | Sprachführer mit 84 Sätzen: anhören, groß zeigen, üben |
| Prüfen | Probeprüfungen im Stil von JLPT N5 und N4 mit Zeit, Punkten und Fehlerliste (grobe Einschätzung, kein offizieller Test) |
| Wiederholen | Karteikasten mit wachsenden Abständen, Verbformen-Trainer, Prüfung pro Linie |
| Dranbleiben | Serie, Tagesziel, Münzen, Omikuji, Talisman als Serienschutz, Stempelheft, Abzeichen, Laden |

Der Daruma zeigt den Tag: Das linke Auge wird mit der ersten Übung bemalt (Serie gesichert), das rechte mit dem Tagesziel.

## Installieren

**Android.** `DarumaExpress.apk` aufs Telefon laden, öffnen, die Installation aus dieser Quelle erlauben. Dann lange auf den Home-Bildschirm tippen, *Widgets*, *Daruma Express*:
- *Serie*: Daruma, Serie, Tagesziel und Woche, in mehreren Größen
- *Wort des Tages*

Die Widgets lesen den Stand der App direkt. Ab Android 8. Die beiliegende Datei ist älter als `web/`: Shikoku-Linie, Sprachführer und Probeprüfungen kommen erst mit einem neuen Build hinein.

**iPhone und iPad.** Apple erlaubt keine Installation einer App aus einer Datei. Deshalb zwei Teile:
- Die App läuft im Browser oder, wenn du `web/` hostest, über *Teilen, Zum Home-Bildschirm* wie eine App.
- `ios-widget/` ist ein Widget für die Claude-App (iOS 26.4 oder neuer). Es stellt ein Wort, zählt richtige Antworten und führt eine **eigene Serie**. Es kann den Stand der Lernapp nicht lesen.

**Computer und eigener Server.** `web/` ist eine reine statische Seite ohne Build-Schritt:

```sh
cd web && python3 -m http.server 8000
```

Über HTTPS gehostet lässt sie sich installieren und läuft danach offline.

## Aufbau

```
web/          die App: data/ Lernstoff, js/ Logik, css/, fonts/, img/
android/      Android-App: zeigt web/ an, dazu Widgets, Sprachausgabe, Erinnerung
ios-widget/   Widget für die Claude-App auf iPhone und iPad
tools/        Prüfungen und Hilfsprogramme
```

Neue Stationen kommen in `web/data/u*.js`. Sprachführer und Lesetexte liegen in `reise.js` und `pruefung.js`. Die Schreibweise ist `{漢字|かんじ} = Bedeutung = Emoji`; Übungen entstehen daraus von selbst.

## Prüfen und bauen

```sh
node tools/build.mjs           # Lernstoff prüfen, Strichdaten und Schriften erzeugen
sh tools/test-alles.sh 360     # Testroboter spielt alle Lektionen durch (braucht Playwright)
node tools/test-sync.mjs       # Geräteabgleich
cd android && ./gradlew testReleaseUnitTest assembleRelease   # braucht das Android SDK 35
```

## Gut zu wissen

- Der Fortschritt liegt auf dem Gerät. In den Einstellungen lässt er sich sichern und wieder einspielen.
- Sprachausgabe und Spracherkennung kommen vom Gerät. Fehlt eine japanische Stimme, hilft deren Installation in den Systemeinstellungen. Übungen zum Sprechen lassen sich überspringen.
- Der Signaturschlüssel `android/app/sideload.keystore` liegt offen im Repo, damit jeder Build als Update passt. Für den Play Store braucht es einen eigenen, geheimen Schlüssel.

## Quellen

- Strichfolgen: [KanjiVG](https://kanjivg.tagaini.net) von Ulrich Apel, CC BY-SA 3.0 (gilt auch für `web/data/strokes.js`)
- Schrift: M PLUS Rounded 1c, SIL Open Font License 1.1
