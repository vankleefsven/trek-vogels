#!/bin/bash
# Speelt twee updates na op de testsite: live -> werkmap (5.4.0) -> alleen app (5.4.1) -> andere servercode (5.4.2, moet geweigerd). Gebruik: bash bijwerken.sh <map van WordPress>
cd "$(dirname "$0")/.."; WP=$1; P=$WP/wp-content/plugins; T=${TMPDIR:-/tmp}
bouw(){ local D=$T/trek-uitgave-$1; rm -rf "$D"; mkdir -p "$D"; cp -r trek-vogels gereedschap versie.json "$D/"; eval "${3:-:}"; (cd "$D" && python3 gereedschap/uitgeven.py "$2" >/dev/null); }
bouw a 5.4.0; bouw b 5.4.1 'echo "// x" >> "$D/trek-vogels/app/app.js"; mkdir -p "$D/trek-vogels/app/gebied"; echo 1 > "$D/trek-vogels/app/gebied/nieuw.js"'; bouw c 5.4.2 'echo "// x" >> "$D/trek-vogels/trek-vogels.php"'
INI=$T/trek-ini; rm -rf "$INI"; mkdir "$INI"; for f in "$(php -r 'echo PHP_CONFIG_FILE_SCAN_DIR;')"/*.ini; do case $f in *zip*) ;; *) cp "$f" "$INI/";; esac; done
for lezer in ZipArchive PclZip; do rm -rf "$P/trek-vogels"; unzip -q trek-vogels-*.zip -d "$P"
 for s in a b c; do if [ $lezer = PclZip ]; then PHP_INI_SCAN_DIR=$INI php test/bijwerken.php "$WP" $s; else php test/bijwerken.php "$WP" $s; fi; done
 ls -a "$P/trek-vogels/app" | grep -c "htaccess\|sw.js\|pagina.txt" ; ls "$P/trek-vogels/app" | grep "index.html\|^gebied"; done
