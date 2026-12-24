#!/bin/bash
# Zet de map app/ achter een echte Apache en kijkt of een los geopend bestand onschadelijk is. Gebruik: bash server.sh <werkmap>
W=$1; A=$(cd "$(dirname "$0")/../trek-vogels/app" && pwd); mkdir -p "$W/www"; cp -r "$A" "$W/www/"; echo '<script>1</script>' > "$W/www/app/val.html"
cat > "$W/a.conf" <<C
ServerRoot "$W"
ServerName localhost
Listen 8098
PidFile "$W/a.pid"
ErrorLog "$W/a.log"
LoadModule mpm_event_module /usr/lib/apache2/modules/mod_mpm_event.so
LoadModule authz_core_module /usr/lib/apache2/modules/mod_authz_core.so
LoadModule mime_module /usr/lib/apache2/modules/mod_mime.so
LoadModule headers_module /usr/lib/apache2/modules/mod_headers.so
TypesConfig /etc/mime.types
DocumentRoot "$W/www"
<Directory "$W/www">
AllowOverride FileInfo
Require all granted
</Directory>
C
apache2 -f "$W/a.conf" && sleep 1
for f in app.js sw.js manrope.woff2 fotos/grutto-m.webp val.html; do curl -s --noproxy '*' -o /dev/null -D - "http://localhost:8098/app/$f" | tr -d '\r' | awk -v f="$f" 'NR==1{s=$2}/Content-Type|Policy|nosniff/{t=t" | "$0}END{print f,s t}'; done
kill "$(cat "$W/a.pid")"
