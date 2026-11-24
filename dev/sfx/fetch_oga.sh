#!/bin/bash
# usage: sfx_fetch.sh slug  -> downloads files linked from an OGA page into /tmp/sfxdl/<slug>/ if the page says CC0
slug=$1; d=/tmp/sfxdl/$slug; mkdir -p $d
html=$(curl -s -m 25 "https://opengameart.org/content/$slug")
lic=$(echo "$html" | grep -o 'License(s):.\{0,400\}' | grep -o 'CC0\|CC-BY [0-9.]*\|CC-BY-SA [0-9.]*\|GPL [0-9.]*\|OGA-BY [0-9.]*' | sort -u | tr '\n' ' ')
echo "$slug [$lic]"
case "$lic" in *CC0*) ;; *) echo "  skip: not CC0"; exit 0;; esac
echo "$html" | grep -o 'href="https://opengameart.org/sites/default/files/[^"]*\.\(zip\|ogg\|wav\|mp3\|flac\|rar\|7z\)"' | sed 's/href="//;s/"$//' | sort -u | while read u; do
  f=$(basename "$u"); curl -s -m 120 -L -o "$d/$(python3 -c "import urllib.parse,sys;print(urllib.parse.unquote(sys.argv[1]))" "$f")" "$u"; echo "  got $f"
done
