<?php
/**
 * Plugin Name: Trek vogelapp
 * Description: Leer vogels langs de trekroute van de grutto en vink af wat je buiten ziet. De app staat na activeren op /trek/.
 * Version: 5.0.2
 * Requires at least: 5.8
 * Requires PHP: 7.4
 * Update URI: https://github.com/vankleefsven/trek-vogels
 * License: GPL-2.0-or-later
 */
if (!defined('ABSPATH')) exit;

const TREK_VERSIE = '5.0.2';

function trek_url() { return home_url('/trek/'); }

function trek_bestand($naam) { return file_get_contents(__DIR__ . '/app/' . $naam); }

/** Beantwoord /trek/ zelf, zonder thema en zonder iets aan de rest van de site te veranderen. */
add_action('init', function () {
    $pad = rtrim((string) wp_parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH), '/');
    $app = rtrim((string) wp_parse_url(trek_url(), PHP_URL_PATH), '/');
    if ($pad !== $app) return;

    $pagina = $app . '/';
    $soort = isset($_GET['trek']) ? sanitize_key($_GET['trek']) : '';
    if ($soort === '' && substr((string) wp_parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), -1) !== '/') {
        wp_safe_redirect(trek_url(), 301);
        exit;
    }
    if (!defined('DONOTCACHEPAGE')) define('DONOTCACHEPAGE', true);
    do_action('litespeed_disable_all', 'Trek is een losse app');
    do_action('litespeed_control_set_nocache', 'Trek is een losse app');
    nocache_headers();
    header('X-LiteSpeed-Cache-Control: no-cache');
    header('X-Content-Type-Options: nosniff');
    status_header(200);

    trek_plan_controle();
    $map = plugins_url('app/', __FILE__);
    if (is_ssl()) $map = set_url_scheme($map, 'https');

    if ($soort === 'sw') {
        header('Content-Type: application/javascript; charset=utf-8');
        $lijst = [$pagina];
        foreach (['app.css', 'vogels.js', 'teken.js', 'fotos.js', 'uitleg.js', 'app.js'] as $b) $lijst[] = $map . $b . '?v=' . TREK_VERSIE;
        foreach (['bebas.woff2', 'manrope.woff2', 'icoon-180.png', 'icoon-192.png'] as $b) $lijst[] = $map . $b;
        echo 'const V=' . wp_json_encode(TREK_VERSIE) . ',APP=' . wp_json_encode($map) . ',PAGINA=' . wp_json_encode($pagina) . ',LIJST=' . wp_json_encode($lijst) . ";\n";
        echo trek_bestand('sw.js');
        exit;
    }
    if ($soort === 'manifest') {
        header('Content-Type: application/manifest+json; charset=utf-8');
        echo wp_json_encode([
            'name' => 'Trek', 'short_name' => 'Trek', 'lang' => 'nl', 'id' => $pagina, 'start_url' => $pagina, 'scope' => $pagina,
            'display' => 'standalone', 'background_color' => '#0d0907', 'theme_color' => '#0d0907',
            'icons' => [
                ['src' => $map . 'icoon-192.png', 'sizes' => '192x192', 'type' => 'image/png'],
                ['src' => $map . 'icoon-512.png', 'sizes' => '512x512', 'type' => 'image/png', 'purpose' => 'any maskable'],
            ],
        ]);
        exit;
    }
    header('Content-Type: text/html; charset=utf-8');
    echo strtr(trek_bestand('index.html'), ['{{APP}}' => esc_url($map), '{{PAGINA}}' => esc_attr($pagina), '{{V}}' => TREK_VERSIE]);
    exit;
}, 0);

/** Link in het pluginoverzicht en een korte uitleg na activeren. */
add_filter('plugin_action_links_' . plugin_basename(__FILE__), function ($l) {
    array_unshift($l, '<a href="' . esc_url(trek_url()) . '" target="_blank">Open Trek</a>');
    return $l;
});
register_activation_hook(__FILE__, function () { set_transient('trek_welkom', 1, 300); });
add_action('admin_notices', function () {
    if (!current_user_can('activate_plugins')) return;
    if (!get_option('permalink_structure')) {
        echo '<div class="notice notice-warning"><p><b>Trek:</b> zet bij Instellingen, Permalinks een andere keuze dan Eenvoudig aan. Anders is /trek/ niet bereikbaar.</p></div>';
    }
    if (get_page_by_path('trek')) {
        echo '<div class="notice notice-warning"><p><b>Trek:</b> je hebt al een pagina met het adres /trek/. Zolang deze plugin aanstaat, zie je daar de app.</p></div>';
    }
    if (get_transient('trek_welkom')) {
        delete_transient('trek_welkom');
        echo '<div class="notice notice-success is-dismissible"><p><b>Trek staat klaar.</b> Open op je iPhone in Safari <a href="' . esc_url(trek_url()) . '" target="_blank">' . esc_html(trek_url()) . '</a>, tik op Deel en kies Zet op beginscherm.</p></div>';
    }
});

/**
 * Automatisch bijwerken. De nieuwe versie komt uit één vaste plek op GitHub en nergens anders vandaan.
 * Je zet het uit bij Plugins, met "Auto-updates uitschakelen" achter Trek.
 */
const TREK_BRON = 'https://raw.githubusercontent.com/vankleefsven/trek-vogels/main/';

function trek_bron() { return apply_filters('trek_bron', TREK_BRON); }

/** Leest versie.json: {"versie":"4.1.0","sha256":"..."}. Alles wat er niet zo uitziet, telt als geen update. */
function trek_nieuwste() {
    $a = wp_remote_get(trek_bron() . 'versie.json?t=' . time(), ['timeout' => 8]);
    if (is_wp_error($a) || wp_remote_retrieve_response_code($a) !== 200) return null;
    $j = json_decode(wp_remote_retrieve_body($a), true);
    if (!is_array($j) || !preg_match('/^\d+\.\d+\.\d+$/', (string) ($j['versie'] ?? '')) || !preg_match('/^[0-9a-f]{64}$/', (string) ($j['sha256'] ?? ''))) return null;
    return $j;
}

add_filter('update_plugins_github.com', function ($update, $data, $bestand) {
    if ($bestand !== plugin_basename(__FILE__)) return $update;
    $n = trek_nieuwste();
    if (!$n) return $update;
    return ['slug' => 'trek-vogels', 'version' => $n['versie'], 'url' => 'https://github.com/vankleefsven/trek-vogels', 'package' => trek_bron() . 'trek-vogels-' . $n['versie'] . '.zip', 'requires_php' => '7.4'];
}, 10, 3);

/** Controleer de download voordat WordPress hem uitpakt. */
add_filter('upgrader_pre_download', function ($klaar, $pakket) {
    if ($klaar !== false || strpos((string) $pakket, trek_bron()) !== 0) return $klaar;
    $n = trek_nieuwste();
    $f = download_url($pakket, 120);
    if (is_wp_error($f)) return $f;
    if (!$n || !hash_equals($n['sha256'], hash_file('sha256', $f))) {
        wp_delete_file($f);
        return new WP_Error('trek_controle', 'De download van Trek klopt niet met de opgegeven controlecode. Er is niets veranderd.');
    }
    return $f;
}, 10, 2);

/** Zet auto-updates één keer aan. Daarna beslist de knop in het pluginoverzicht. */
add_action('init', function () {
    if (get_option('trek_auto')) return;
    update_option('trek_auto', 1);
    $l = (array) get_site_option('auto_update_plugins', []);
    $l[] = plugin_basename(__FILE__);
    update_site_option('auto_update_plugins', array_values(array_unique($l)));
}, -1);

/** Wie de app opent, zet hooguit één keer per vijf minuten een controle klaar. Die loopt op de achtergrond. */
function trek_plan_controle() {
    if (get_transient('trek_gekeken')) return;
    set_transient('trek_gekeken', 1, 5 * MINUTE_IN_SECONDS);
    wp_schedule_single_event(time(), 'trek_controle');
}
add_action('trek_controle', function () {
    $n = trek_nieuwste();
    if (!$n || version_compare($n['versie'], TREK_VERSIE, '<=')) return;
    require_once ABSPATH . 'wp-admin/includes/admin.php';
    require_once ABSPATH . 'wp-admin/includes/class-wp-upgrader.php';
    $id = plugin_basename(__FILE__);
    $item = (object) ['id' => 'https://github.com/vankleefsven/trek-vogels', 'slug' => 'trek-vogels', 'plugin' => $id, 'new_version' => $n['versie'], 'url' => 'https://github.com/vankleefsven/trek-vogels', 'package' => trek_bron() . 'trek-vogels-' . $n['versie'] . '.zip', 'requires_php' => '7.4'];
    $t = get_site_transient('update_plugins');
    if (!is_object($t)) $t = new stdClass();
    if (!isset($t->response) || !is_array($t->response)) $t->response = [];
    $t->response[$id] = $item;
    set_site_transient('update_plugins', $t);
    (new WP_Automatic_Updater())->update('plugin', $item);
});
register_deactivation_hook(__FILE__, function () { wp_clear_scheduled_hook('trek_controle'); });
