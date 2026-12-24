#!/bin/bash
# Start de testsite, draai het opgegeven script, stop daarna alleen de zelf gestarte server.
cd /tmp/wp/WordPress-6.7-branch || exit 1
PHP_CLI_SERVER_WORKERS=6 setsid php -S localhost:8099 -t . /tmp/wp/r.php >/tmp/wp/log 2>&1 &
PID=$!
for i in $(seq 1 20); do curl -s -o /dev/null localhost:8099/trek/ && break; sleep 0.5; done
cd /home/user/trek-vogels/test
bash "$1"
kill -- -"$PID"
