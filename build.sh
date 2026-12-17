#!/bin/sh
# fails if any Arabic-Indic numeral in ar/index.html is outside a .nw span
set -e
cd "$(dirname "$0")"
python3 tools/ar-numerals.py build ar/index.html
