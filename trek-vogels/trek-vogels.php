<?php
/**
 * Plugin Name: Trek vogelapp
 * Description: Leer vogels langs de trekroute van de grutto en vink af wat je buiten ziet. De app staat na activeren op /trek/.
 * Version: 5.13.0
 * Requires at least: 5.8
 * Requires PHP: 7.4
 * Update URI: https://github.com/vankleefsven/trek-vogels
 * License: GPL-2.0-or-later
 */
if (!defined('ABSPATH')) exit;

const TREK_VERSIE = '5.13.0';

function trek_url() { return home_url('/trek/'); }

/** Een bestand uit de app, met de adressen en het versienummer erin. */
function trek_vul($naam, $map, $pagina) {
    return strtr(file_get_contents(__DIR__ . '/app/' . $naam), ['{{APP}}' => esc_url($map), '{{PAGINA}}' => esc_attr($pagina), '{{V}}' => TREK_VERSIE]);
}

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
    if (!in_array($_SERVER['REQUEST_METHOD'] ?? 'GET', ['GET', 'HEAD'], true)) {
        status_header(405);
        header('Allow: GET, HEAD');
        exit;
    }
    status_header(200);

    trek_plan_controle();
    $map = plugins_url('app/', __FILE__);
    if (is_ssl()) $map = set_url_scheme($map, 'https');

    $koppen = trek_koppen($map);
    foreach ($koppen as $naam => $waarde) header("$naam: $waarde");

    if ($soort === 'sw') {
        header('Content-Type: application/javascript; charset=utf-8');
        foreach (['V' => TREK_VERSIE, 'APP' => $map, 'PAGINA' => $pagina, 'KOPPEN' => $koppen] as $naam => $waarde) echo "const $naam=" . wp_json_encode($waarde) . ";\n";
        readfile(__DIR__ . '/app/sw.js');
        exit;
    }
    if ($soort === 'manifest') {
        header('Content-Type: application/manifest+json; charset=utf-8');
        echo trek_vul('manifest.txt', $map, $pagina);
        exit;
    }
    header('Content-Type: text/html; charset=utf-8');
    echo trek_vul('pagina.txt', $map, $pagina);
    exit;
}, 0);

/**
 * De app mag alleen zijn eigen bestanden laden en alleen met zijn eigen adressen praten.
 * Zo kan een fout in de app niet bij wp-admin, de REST API of een andere site.
 */
function trek_koppen($map) {
    $app = trek_url();
    if (is_ssl()) $app = set_url_scheme($app, 'https');
    return [
        'Content-Security-Policy' => implode('; ', [
            "default-src 'none'",
            "script-src $map",
            "style-src $map 'unsafe-inline'",
            "img-src $map data: blob:",
            "media-src $map blob:",
            "font-src $map",
            "connect-src $map $app data: blob:",
            "manifest-src $app",
            "worker-src $app",
            "base-uri 'none'", "form-action 'none'", "object-src 'none'", "frame-src 'none'", "frame-ancestors 'self'",
        ]),
        // Een venster met wp-admin dat vanuit de app wordt geopend, is voor de app niet te lezen of te bedienen.
        'Cross-Origin-Opener-Policy' => 'same-origin',
        'Cross-Origin-Resource-Policy' => 'same-origin',
        'X-Content-Type-Options' => 'nosniff',
        'X-Frame-Options' => 'SAMEORIGIN',
        'Referrer-Policy' => 'same-origin',
        'Permissions-Policy' => 'geolocation=(self), camera=(), microphone=(), payment=(), usb=()',
    ];
}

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
    $nee = get_transient('trek_geweigerd');
    if (is_array($nee) && version_compare($nee['versie'], TREK_VERSIE, '>')) {
        echo '<div class="notice notice-warning"><p><b>Trek:</b> ' . esc_html($nee['waarom']) . '</p></div>';
    }
    if (get_transient('trek_welkom')) {
        delete_transient('trek_welkom');
        echo '<div class="notice notice-success is-dismissible"><p><b>Trek staat klaar.</b> Open op je iPhone in Safari <a href="' . esc_url(trek_url()) . '" target="_blank">' . esc_html(trek_url()) . '</a>, tik op Deel en kies Zet op beginscherm.</p></div>';
    }
});

/**
 * Automatisch bijwerken. De nieuwe versie komt uit één vaste plek op GitHub en nergens anders vandaan.
 * Alleen de app zelf (beeld, geluid, opmaak en schermen) werkt automatisch bij. De servercode nooit:
 * ook wie de GitHub-opslag in handen krijgt, kan zo geen PHP op de site zetten. Een versie met andere
 * servercode moet de beheerder zelf uploaden bij Plugins. Losse webpagina's (html, svg) mogen er ook
 * niet in, want die zouden buiten de beveiliging van trek_koppen() om op het adres van de site draaien.
 * Je zet het uit bij Plugins, met "Auto-updates uitschakelen" achter Trek.
 */
const TREK_BRON = 'https://raw.githubusercontent.com/vankleefsven/trek-vogels/main/';

function trek_bron() { return apply_filters('trek_bron', TREK_BRON); }

/** Leest versie.json: {"versie":"4.1.0","sha256":"..."}. Alles wat er niet zo uitziet, telt als geen update. */
function trek_nieuwste() {
    $a = wp_safe_remote_get(trek_bron() . 'versie.json?t=' . time(), ['timeout' => 8, 'redirection' => 0, 'limit_response_size' => 2048]);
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

/** Wat bij de servercode hoort en dus niet automatisch verandert. */
const TREK_VAST = ['trek-vogels.php', 'app/sw.js', 'app/.htaccess'];
const TREK_MAX_BESTANDEN = 12000;

/** De servercode zonder versienummer, om twee versies te vergelijken. */
function trek_kern($php) {
    return preg_replace(['/^( \* Version: )\d+\.\d+\.\d+$/m', "/^(const TREK_VERSIE = ')\d+\.\d+\.\d+(';)$/m"], ['${1}x', '${1}x${2}'], $php);
}

/** Leest de zip met dezelfde lezer als WordPress straks bij het uitpakken: [[naam, grootte], ...] en de vaste bestanden. */
function trek_lees_zip($f) {
    $lijst = $vast = [];
    if (class_exists('ZipArchive', false)) {
        $z = new ZipArchive();
        if ($z->open($f, ZipArchive::CHECKCONS) !== true) return [[], []];
        for ($i = 0; $i < min($z->numFiles, TREK_MAX_BESTANDEN + 1); $i++) {
            $x = $z->statIndex($i);
            $lijst[] = [$x['name'], $x['size']];
        }
        foreach (TREK_VAST as $v) $vast[$v] = $z->getFromName('trek-vogels/' . $v);
        $z->close();
    } else {
        require_once ABSPATH . 'wp-admin/includes/class-pclzip.php';
        $z = new PclZip($f);
        foreach ((array) $z->listContent() as $x) if (is_array($x)) $lijst[] = [$x['filename'], $x['size']];
        foreach (TREK_VAST as $v) {
            $x = $z->extract(PCLZIP_OPT_BY_NAME, 'trek-vogels/' . $v, PCLZIP_OPT_EXTRACT_AS_STRING);
            $vast[$v] = $x[0]['content'] ?? null;
        }
    }
    return [$lijst, $vast];
}

/** Kijkt in de zip. Geeft true, of een WP_Error met de reden waarom hij niet op de site mag. */
function trek_keur_zip($f, $versie) {
    $nee = function ($waarom) { return new WP_Error('trek_controle', $waarom . ' Er is niets veranderd.'); };
    [$lijst, $vast] = trek_lees_zip($f);
    if (!$lijst) return $nee('De download van Trek is geen geldige zip.');
    if (count($lijst) > TREK_MAX_BESTANDEN || array_sum(array_column($lijst, 1)) > 400 * MB_IN_BYTES) return $nee('De download van Trek is te groot.');
    $namen = array_column($lijst, 0);
    if (count(array_unique(array_map('strtolower', $namen))) !== count($namen)) return $nee('In de download van Trek staat een bestand dubbel.');
    foreach (array_diff($namen, array_map(function ($v) { return 'trek-vogels/' . $v; }, TREK_VAST), ['trek-vogels/readme.txt']) as $naam) {
        if (!preg_match('~^trek-vogels/app/(?:[a-z0-9-]+/){0,2}[a-z0-9-]+\.(?:css|js|txt|webp|png|mp3|woff2)$~D', $naam)) return $nee('In de download van Trek zit een bestand dat er niet hoort.');
    }
    foreach (TREK_VAST as $v) {
        $oud = (string) file_get_contents(__DIR__ . '/' . $v);
        if ($oud === '' || !is_string($vast[$v] ?? null) || !hash_equals(hash('sha256', trek_kern($oud)), hash('sha256', trek_kern($vast[$v])))) {
            return $nee('Versie ' . $versie . ' van Trek past ook de servercode aan. Dat gaat nooit automatisch: upload de zip zelf bij Plugins, Nieuwe plugin.');
        }
    }
    return true;
}

/** Controleer de download voordat WordPress hem uitpakt. */
add_filter('upgrader_pre_download', function ($klaar, $pakket) {
    if ($klaar !== false || strpos((string) $pakket, trek_bron()) !== 0) return $klaar;
    $n = trek_nieuwste();
    if (!$n || version_compare($n['versie'], TREK_VERSIE, '<=') || $pakket !== trek_bron() . 'trek-vogels-' . $n['versie'] . '.zip') {
        return new WP_Error('trek_controle', 'Er staat geen nieuwere versie van Trek klaar. Er is niets veranderd.');
    }
    $f = download_url($pakket, 120);
    if (is_wp_error($f)) return $f;
    $goed = hash_equals($n['sha256'], hash_file('sha256', $f)) ? trek_keur_zip($f, $n['versie']) : new WP_Error('trek_controle', 'De download van Trek klopt niet met de opgegeven controlecode. Er is niets veranderd.');
    if (is_wp_error($goed)) {
        wp_delete_file($f);
        set_transient('trek_geweigerd', ['versie' => $n['versie'], 'waarom' => $goed->get_error_message()], DAY_IN_SECONDS);
        return $goed;
    }
    delete_transient('trek_geweigerd');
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
    $nee = get_transient('trek_geweigerd'); // een afgekeurde versie niet elke vijf minuten opnieuw ophalen
    if (is_array($nee) && $nee['versie'] === $n['versie']) return;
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

/** Bij verwijderen blijft er niets achter. */
function trek_opruimen() {
    delete_option('trek_auto');
    update_site_option('auto_update_plugins', array_values(array_diff((array) get_site_option('auto_update_plugins', []), [plugin_basename(__FILE__)])));
    foreach (['trek_welkom', 'trek_gekeken', 'trek_geweigerd'] as $t) delete_transient($t);
}
register_uninstall_hook(__FILE__, 'trek_opruimen');
