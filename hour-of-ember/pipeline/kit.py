#!/usr/bin/env python3
"""Pack finished episodes into a small kit that builds the long videos anywhere.

    python3 kit.py OUT_DIR episodes/001-*/episode.json ...

A 90-minute file has about 4 GB, but it only repeats a 7-second picture loop and a
10-minute sound loop. The kit holds those two per episode, the texts for YouTube, a
thumbnail and a start script for Windows and macOS/Linux that needs only ffmpeg.
"""
import json
import sys
from pathlib import Path

from render import ffmpeg, loudness, mix_filter, prepare_layer

MINUTES, FOLD = 10, 5

BAT = r"""@echo off
cd /d "%~dp0"
where ffmpeg >nul 2>nul || winget install --id Gyan.FFmpeg -e
where ffmpeg >nul 2>nul || (echo ffmpeg wurde installiert. Bitte dieses Fenster schliessen und die Datei noch einmal starten. & pause & exit /b)
if not exist Fertig mkdir Fertig
for /d %%D in (0*) do if not exist "Fertig\%%D.mp4" (
  echo %%D ...
  ffmpeg -hide_banner -loglevel error -stats -stream_loop -1 -i "%%D\bild.mp4" -stream_loop -1 -i "%%D\ton.m4a" -map 0:v -map 1:a -t 5400 -c copy -movflags +faststart -y "Fertig\teil.mp4" && move "Fertig\teil.mp4" "Fertig\%%D.mp4" >nul
)
echo Fertig. Die Videos liegen im Ordner "Fertig".
pause
"""

SH = """#!/bin/bash
cd "$(dirname "$0")" || exit 1
if ! command -v ffmpeg >/dev/null; then
  echo "ffmpeg fehlt. Installieren mit: brew install ffmpeg   (Linux: sudo apt install ffmpeg)"; exit 1
fi
mkdir -p Fertig
for d in 0*/; do
  n="${d%/}"; [ -f "Fertig/$n.mp4" ] && continue
  echo "$n ..."
  ffmpeg -nostdin -hide_banner -loglevel error -stats -stream_loop -1 -i "$n/bild.mp4" \\
    -stream_loop -1 -i "$n/ton.m4a" -map 0:v -map 1:a -t "${SEKUNDEN:-5400}" -c copy \\
    -movflags +faststart -y Fertig/teil.mp4 && mv Fertig/teil.mp4 "Fertig/$n.mp4"
done
echo 'Fertig. Die Videos liegen im Ordner "Fertig".'
"""


def main():
    out, episodes = Path(sys.argv[1]), [Path(p) for p in sys.argv[2:]]
    out.mkdir(parents=True, exist_ok=True)
    (out / "Videos-erstellen-Windows.bat").write_text(BAT, newline="\r\n")
    sh = out / "Videos-erstellen-Mac.command"
    sh.write_text(SH)
    sh.chmod(0o755)
    for path in episodes:
        data, base = json.loads(path.read_text()), path.parent
        cfg, work = data["render"], base / "work"
        d = out / base.name
        d.mkdir(exist_ok=True)
        # render.py has already checked and encoded the picture loop.
        ffmpeg("-i", work / "loop.ts", "-c", "copy", "-movflags", "+faststart", d / "bild.mp4")

        layers = [prepare_layer(l, i, base, work) for i, l in enumerate(cfg["audio"])]
        loops = [x for p in layers for x in ("-stream_loop", -1, "-i", p)]
        mix = work / "mix.wav"
        ffmpeg(*loops, "-filter_complex", mix_filter(cfg["audio"]) + "[m]", "-map", "[m]",
               "-t", MINUTES * 60 + FOLD, mix)
        folded = prepare_layer({"file": "work/mix.wav", "crossfade": FOLD}, "mix", base, work)
        gain = cfg["lufs"] - loudness(["-i", folded, "-af", "ebur128"])
        ffmpeg("-i", folded, "-af", f"volume={gain:.2f}dB,alimiter=limit=0.7:level=false",
               "-c:a", "aac", "-b:a", "192k", d / "ton.m4a")

        yt = data["youtube"]
        (d / "youtube.txt").write_text(
            f"TITEL\n{yt['title']}\n\nBESCHREIBUNG\n{yt['description']}\n\n"
            f"TAGS\n{', '.join(yt['tags'])}\n\nEINSTELLUNGEN\nAI use / KI-Nutzung: Ja\n"
            f"Speziell für Kinder: Nein\nKategorie: {yt['category']}\n", encoding="utf-8")
        ffmpeg("-i", work / "first0.png", "-vf", "scale=1280:720:flags=lanczos", "-q:v", 2,
               d / "thumbnail.jpg")
        print(base.name, "ok", flush=True)


if __name__ == "__main__":
    main()
