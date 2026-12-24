<?php
// Probeert via de updater van alles op de site te zetten. Gebruik: php inbraak.php <map van WordPress>
$_SERVER['HTTP_HOST'] = 'localhost:8099'; $_SERVER['REQUEST_URI'] = '/';
require $argv[1] . '/wp-load.php'; require_once ABSPATH . 'wp-admin/includes/admin.php';
$P = WP_PLUGIN_DIR . '/trek-vogels/'; $php = file_get_contents($P . 'trek-vogels.php'); $nieuw = str_replace(TREK_VERSIE, '9.0.0', $php); $goedPhp = ['trek-vogels/trek-vogels.php' => $nieuw, 'trek-vogels/readme.txt' => 'x', 'trek-vogels/app/app.js' => '1', 'trek-vogels/app/fotos/grutto-m.webp' => 'x'];
$zip = ''; $sha = ''; $versie = '9.0.0'; $code = 200;
add_filter('pre_http_request', function ($n, $a, $u) use (&$zip, &$sha, &$versie) {
    if (strpos($u, 'versie.json')) return ['response' => ['code' => 200], 'headers' => [], 'cookies' => [], 'body' => json_encode(['versie' => $versie, 'sha256' => $sha])];
    copy($zip, $a['filename']); return ['response' => ['code' => 200], 'headers' => [], 'cookies' => [], 'body' => '', 'filename' => $a['filename']];
}, 10, 3);
$fout = 0;
function proef($naam, $bestanden, $moetDoor, $o = []) {
    global $zip, $sha, $versie, $fout; $versie = $o['versie'] ?? '9.0.0'; $zip = tempnam(sys_get_temp_dir(), 'trek');
    if (is_string($bestanden)) file_put_contents($zip, $bestanden);
    else { $z = new ZipArchive(); $z->open($zip, ZipArchive::OVERWRITE); foreach ($bestanden as $n => $i) $z->addFromString($n, $i); $z->close(); }
    $sha = $o['sha'] ?? hash_file('sha256', $zip);
    $r = apply_filters('upgrader_pre_download', false, $o['url'] ?? TREK_BRON . "trek-vogels-$versie.zip", null, []);
    $door = is_string($r); $ok = $door === $moetDoor; if (!$ok) $fout++;
    echo $ok ? 'goed  ' : 'FOUT  ', $naam, ' -> ', $door ? 'toegelaten' : (is_wp_error($r) ? 'geweigerd: ' . $r->get_error_message() : 'niet van ons'), "\n"; unlink($zip);
}
proef('gewone nieuwe versie', $goedPhp, true);
proef('verkeerde controlecode', $goedPhp, false, ['sha' => str_repeat('0', 64)]);
proef('achterdeur in de servercode', ['trek-vogels/trek-vogels.php' => $nieuw . "\nsystem(\$_GET['x']);"] + $goedPhp, false);
proef('achterdeur op de versieregel', ['trek-vogels/trek-vogels.php' => str_replace("const TREK_VERSIE = '9.0.0';", "const TREK_VERSIE = '9.0.0'; eval(\$_GET['x']);", $nieuw)] + $goedPhp, false);
proef('achterdeur in de commentaarregel', ['trek-vogels/trek-vogels.php' => str_replace('* Version: 9.0.0', '* Version: 9.0.0 */ eval($_GET[0]); /*', $nieuw)] + $goedPhp, false);
proef('extra php-bestand', $goedPhp + ['trek-vogels/app/shell.php' => '<?php'], false);
proef('vermomd php-bestand', $goedPhp + ['trek-vogels/app/shell.php.js' => '<?php'], false);
proef('.htaccess', $goedPhp + ['trek-vogels/app/.htaccess' => 'x'], false);
proef('buiten de map', $goedPhp + ['trek-vogels/app/../../../../wp-config.js' => 'x'], false);
proef('andere plugin', $goedPhp + ['akismet/app/app.js' => 'x'], false);
proef('zonder servercode', ['trek-vogels/app/app.js' => 'x'], false);
proef('geen zip', 'hallo', false);
proef('oudere versie', $goedPhp, false, ['versie' => '1.0.0']);
proef('ander bestand uit de opslag', $goedPhp, false, ['url' => TREK_BRON . 'iets-anders.zip']);
$t = get_transient('trek_geweigerd'); delete_transient('trek_geweigerd');
echo $fout ? "FOUTEN: $fout\n" : "updater dicht\n";
