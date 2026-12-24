#!/usr/bin/env python3
"""Build a long ambience video from short clips and audio layers.

    python3 render.py episodes/001-the-midnight-hour/episode.json [--minutes 1] [--allow-seams]

Needs only Python 3.9+ and ffmpeg. The clips are cross-faded into each other, and
the last one back into the first, which gives one seamless loop. The loop is encoded
once and then stream-copied, so 90 minutes take seconds. Audio layers loop at their
own, longer lengths, so the sound does not repeat with the picture.
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path


def run(*args):
    p = subprocess.run([str(a) for a in args], capture_output=True, text=True)
    if p.returncode:
        sys.exit(f"Failed: {args[0]} ... {args[-1]}\n{p.stderr[-2000:]}")
    return p


def ffmpeg(*args):
    return run("ffmpeg", "-hide_banner", "-nostdin", "-y", *args)


def duration(path):
    return float(run("ffprobe", "-v", "error", "-show_entries", "format=duration",
                     "-of", "csv=p=0", path).stdout)


def frame_count(path):
    return int(run("ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets",
                   "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0",
                   path).stdout.split()[0].strip(","))


def ssim(a, b):
    err = ffmpeg("-i", a, "-i", b, "-lavfi", "ssim", "-f", "null", "-").stderr
    return float(re.search(r"All:([\d.]+)", err).group(1))


def prepare_clip(src, i, cfg, work):
    """Bring a clip to the target format, near-lossless; return path and end frames."""
    w, h, fps = cfg["width"], cfg["height"], cfg["fps"]
    out = work / f"clip{i}.mp4"
    ffmpeg("-i", src, "-vf",
           f"fps={fps},scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,"
           f"crop={w}:{h},setsar=1",
           "-an", "-c:v", "libx264", "-preset", "ultrafast", "-crf", 10,
           "-pix_fmt", "yuv420p", out)
    n = frame_count(out)
    first, last = work / f"first{i}.png", work / f"last{i}.png"
    ffmpeg("-i", out, "-frames:v", 1, first)
    ffmpeg("-i", out, "-vf", f"select=eq(n\\,{n - 1})", "-frames:v", 1, last)
    return {"path": out, "first": first, "last": last, "frames": n}


def build_loop(clips, cfg, work):
    """Cross-fade clip 1 > 2 > ... > 1 and cut so that the end runs into the start."""
    fps, fade = cfg["fps"], round(cfg.get("video_crossfade", 1) * cfg["fps"])
    chain, inputs, parts = clips + clips[:1], [], []
    for i, c in enumerate(chain):
        inputs += ["-i", c["path"]]
        # The first clip loses its head; the same head closes the loop at the end.
        cut = (f"trim=start_frame={fade}" if i == 0 else
               f"trim=end_frame={fade}" if i == len(clips) else "null")
        parts.append(f"[{i}:v]{cut},setpts=PTS-STARTPTS,fps={fps},settb=1/{fps}[v{i}]")
    total, prev = chain[0]["frames"] - fade, "v0"
    for i in range(1, len(chain)):
        parts.append(f"[{prev}][v{i}]xfade=transition=fade:duration={fade / fps}:"
                     f"offset={(total - fade) / fps}[x{i}]")
        prev = f"x{i}"
        total += (fade if i == len(clips) else chain[i]["frames"]) - fade
    out = work / "loop.ts"
    ffmpeg(*inputs, "-filter_complex", ";".join(parts), "-map", f"[{prev}]", "-an",
           "-frames:v", total, "-c:v", "libx264", "-preset", "medium",
           "-crf", cfg.get("crf", 20), "-pix_fmt", "yuv420p", "-g", fps * 2,
           "-maxrate", f"{cfg['max_mbps']}M", "-bufsize", f"{cfg['max_mbps']}M",
           # Same quality for every frame type, or the picture twitches at each keyframe.
           "-x264-params", "ipratio=1.0:pbratio=1.0:mbtree=0", out)
    if frame_count(out) != total:
        sys.exit("The loop has the wrong number of frames")
    return out, total / fps


def prepare_layer(layer, i, base, work):
    """Fold the layer's tail over its head so that it loops without a click."""
    src, fade = base / layer["file"], layer.get("crossfade", 4)
    d, out = duration(src), work / f"layer{i}.wav"
    if d <= 2 * fade:
        sys.exit(f"{src}: must be longer than {2 * fade} s")
    # Two inputs instead of asplit: acrossfade needs the whole body before the head.
    norm = "aresample=48000,aformat=channel_layouts=stereo"
    ffmpeg("-ss", fade, "-i", src, "-t", fade, "-i", src, "-filter_complex",
           f"[0:a]{norm}[body];[1:a]{norm}[head];"
           f"[body][head]acrossfade=d={fade}:c1=qsin:c2=qsin[o]",
           "-map", "[o]", out)
    # Looping an empty file would never end, so check before it is looped.
    if out.stat().st_size < 10000:
        sys.exit(f"{src}: the audio loop came out empty")
    return out


def mix_filter(layers):
    parts = [f"[{i}:a]volume={l.get('gain_db', 0)}dB[l{i}]" for i, l in enumerate(layers)]
    names = "".join(f"[l{i}]" for i in range(len(layers)))
    return ";".join(parts) + f";{names}amix=inputs={len(layers)}:normalize=0"


def loudness(args):
    err = ffmpeg(*args, "-f", "null", "-").stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", err)[-1])


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("episode", type=Path)
    ap.add_argument("--minutes", type=float, help="override the length, e.g. for a preview")
    ap.add_argument("--allow-seams", action="store_true", help="render despite visible loop seams")
    a = ap.parse_args()

    cfg = json.loads(a.episode.read_text())["render"]
    base = a.episode.parent
    work = base / "work"
    work.mkdir(exist_ok=True)
    seconds = (a.minutes or cfg["minutes"]) * 60

    missing = [f for f in cfg["clips"] + [l["file"] for l in cfg["audio"]]
               if not (base / f).is_file()]
    if missing:
        sys.exit("Missing files: " + ", ".join(missing))

    clips = [prepare_clip(base / c, i, cfg, work) for i, c in enumerate(cfg["clips"])]
    # A cross-fade hides drifting texture, but not a moved camera or a new object.
    limit = cfg.get("min_seam_ssim", 0.7)
    seams = [ssim(c["last"], clips[(i + 1) % len(clips)]["first"]) for i, c in enumerate(clips)]
    print("Similarity at the seams:", ", ".join(f"{x:.3f}" for x in seams))
    if min(seams) < limit and not a.allow_seams:
        sys.exit(f"Stopped: below {limit}. Regenerate the clip or pass --allow-seams.")

    loop, loop_seconds = build_loop(clips, cfg, work)
    repeats = int(seconds / loop_seconds) + 1
    listing = work / "playlist.txt"
    listing.write_text(f"file '{loop.name}'\n" * repeats)

    layers = [prepare_layer(l, i, base, work) for i, l in enumerate(cfg["audio"])]
    loops = [x for p in layers for x in ("-stream_loop", -1, "-i", p)]
    mix = mix_filter(cfg["audio"])
    target = cfg.get("lufs", -20)
    # One static gain: a dynamic normaliser would pump the quiet passages.
    gain = target - loudness([*loops, "-t", min(seconds, 600), "-filter_complex",
                              mix + ",ebur128[m]", "-map", "[m]"])
    fade = min(4, seconds / 10)
    audio = work / "audio.m4a"
    ffmpeg(*loops, "-filter_complex",
           f"{mix},volume={gain:.2f}dB,alimiter=limit=0.7:level=false,"
           f"afade=t=in:d={fade},afade=t=out:st={seconds - fade}:d={fade}[m]",
           "-map", "[m]", "-t", seconds, "-c:a", "aac", "-b:a", "256k", audio)

    out = work / ("preview.mp4" if a.minutes else "final.mp4")
    ffmpeg("-f", "concat", "-safe", 0, "-i", listing, "-i", audio,
           "-map", "0:v", "-map", "1:a", "-c", "copy", "-t", seconds,
           "-movflags", "+faststart", out)

    real, loud = duration(out), loudness(["-i", out, "-t", 600, "-vn", "-af", "ebur128"])
    ok = abs(real - seconds) < 1 and abs(loud - target) < 2
    print(f"{out}\n  length {real / 60:.1f} min, {out.stat().st_size / 1e9:.2f} GB, "
          f"{loud:.1f} LUFS, {repeats} x {loop_seconds:.1f} s\n  {'OK' if ok else 'CHECK: length or loudness off'}")
    sys.exit(not ok)


if __name__ == "__main__":
    main()
