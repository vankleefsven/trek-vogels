#!/bin/bash
# Speelt drie updates na op de testsite: werkmap -> 99.0.0 (alleen nummer) -> 99.0.1 (app en een tekening anders) -> 99.0.2 (andere servercode, moet geweigerd).
# Gebruik: bash bijwerken.sh <map van WordPress>. Oude mappen gaan opzij naar een tijdelijke map, er wordt niets verwijderd.
cd "$(dirname "$0")/.."; WP=$1; P=$WP/wp-content/plugins; T=$(mktemp -d); export TREK_UIT=$T
bouw(){ local D=$T/trek-uitgave-$1; mkdir -p "$D"; cp -r trek-vogels gereedschap versie.json "$D/"; if [ "$1" = b ]; then cp -r media pakketten "$D/"; else ln -s "$PWD/media" "$PWD/pakketten" "$D/"; fi; eval "${3:-:}"; (cd "$D" && python3 gereedschap/uitgeven.py "$2" >/dev/null); }
bouw a 99.0.0; bouw b 99.0.1 'echo "// x" >> "$D/trek-vogels/app/app.js"; cp "$D/media/fotos/grutto-m.webp" "$D/media/fotos/wulp-m.webp"; mkdir -p "$D/trek-vogels/app/gebied"; echo 1 > "$D/trek-vogels/app/gebied/nieuw.js"'; bouw c 99.0.2 'echo "// x" >> "$D/trek-vogels/trek-vogels.php"'
INI=$T/trek-ini; mkdir "$INI"; for f in "$(php -r 'echo PHP_CONFIG_FILE_SCAN_DIR;')"/*.ini; do case $f in *zip*) ;; *) cp "$f" "$INI/";; esac; done
for lezer in ZipArchive PclZip; do [ -e "$P/trek-vogels" ] && mv "$P/trek-vogels" "$T/plugin-voor-$lezer"; [ -e "$WP/wp-content/uploads/trek-media" ] && mv "$WP/wp-content/uploads/trek-media" "$T/media-voor-$lezer"; unzip -q trek-vogels-*.zip -d "$P"
 for s in a b c; do if [ $lezer = PclZip ]; then PHP_INI_SCAN_DIR=$INI php test/bijwerken.php "$WP" $s; else php test/bijwerken.php "$WP" $s; fi; done
 ls -a "$P/trek-vogels/app" | grep -c "htaccess\|sw.js\|pagina.txt" ; ls "$P/trek-vogels/app" | grep "index.html\|^gebied"; done
