#!/bin/sh
# Alle Prüfungen nebeneinander. Aufruf: sh tools/test-alles.sh [Breite] [voll|stumm]
cd "$(dirname "$0")/.." && node tools/build.mjs || exit 1
W=${1:-360}; M=${2:-voll}; P=""
for t in 1/3 2/3 3/3 rest; do node tools/test.mjs $W $M - $t & P="$P $!"; done
R=0; for p in $P; do wait $p || R=1; done; exit $R
