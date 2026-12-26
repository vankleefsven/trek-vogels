<?php
// Laat WordPress zelf bijwerken: van de versie die live staat naar deze werkmap, en daarna nog een keer. Gebruik: php bijwerken.php <map van WordPress> <a, b of c>
$_SERVER['HTTP_HOST'] = 'localhost:8099'; $_SERVER['REQUEST_URI'] = '/';
define('DOING_CRON', true); // op de site loopt dit via de planner van WordPress
require $argv[1] . '/wp-load.php'; require_once ABSPATH . 'wp-admin/includes/admin.php'; require_once ABSPATH . 'wp-admin/includes/class-wp-upgrader.php';
if (!defined('TREK_VERSIE')) { $r = activate_plugin('trek-vogels/trek-vogels.php'); if (is_wp_error($r)) exit('kan niet aanzetten: ' . $r->get_error_message() . "\n"); }
$stap = $argv[2]; $W = getenv('TREK_UIT') . '/trek-uitgave-' . $stap; $j = json_decode(file_get_contents("$W/versie.json"), true); $zip = "$W/trek-vogels-{$j['versie']}.zip";
add_filter('pre_http_request', function ($n, $a, $u) use ($j, $zip, $W) {
    if (strpos($u, 'versie.json')) return ['response' => ['code' => 200], 'headers' => [], 'cookies' => [], 'body' => json_encode($j)];
    if (strpos($u, $j['versie'] . '.zip')) { copy($zip, $a['filename']); return ['response' => ['code' => 200], 'headers' => [], 'cookies' => [], 'body' => '', 'filename' => $a['filename']]; }
    if (preg_match('~/pakketten/([a-z0-9-]+\.zip)$~', $u, $m)) { $GLOBALS['pak'][] = $m[1]; copy("$W/pakketten/$m[1]", $a['filename']); return ['response' => ['code' => 200], 'headers' => [], 'cookies' => [], 'body' => '', 'filename' => $a['filename']]; }
    if (strpos($u, 'http://localhost:8099/') === 0) return $n; // WordPress kijkt na het bijwerken zelf of de site nog werkt
    return new WP_Error('dicht', 'geen net');
}, 10, 3);
add_filter('automatic_updates_is_vcs_checkout', '__return_false'); add_filter('auto_update_plugin', '__return_true'); add_filter('filesystem_method', function () { return 'direct'; });
delete_transient('trek_geweigerd'); delete_option('auto_updater.lock');
$GLOBALS['pak'] = []; echo 'zip-lezer: ', class_exists('ZipArchive', false) ? 'ZipArchive' : 'PclZip', ', van ', TREK_VERSIE; ob_start(); do_action('trek_controle'); $uit = ob_get_clean();
preg_match("/TREK_VERSIE = '([\d.]+)'/", file_get_contents(WP_PLUGIN_DIR . '/trek-vogels/trek-vogels.php'), $m);
echo ' naar ', $m[1], ($t = get_transient('trek_geweigerd')) ? ' | geweigerd: ' . $t['waarom'] : '', is_plugin_active('trek-vogels/trek-vogels.php') ? ', staat aan' : ', STAAT UIT', ', pakketten opgehaald: ', count($GLOBALS['pak']), ', missen: ', count(trek_mist(trek_pakketten())), "\n"; if (getenv('PRAAT')) echo strip_tags($uit), "\n"; delete_transient('trek_geweigerd');
