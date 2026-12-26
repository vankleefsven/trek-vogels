<?php
/**
 * Plugin Name: Trek vogelapp
 * Description: Leer vogels langs de trekroute van de grutto en vink af wat je buiten ziet. De app staat na activeren op /trek/.
 * Version: 5.37.1
 * Requires at least: 5.8
 * Requires PHP: 7.4
 * Update URI: https://github.com/vankleefsven/trek-vogels
 * License: GPL-2.0-or-later
 */
if (!defined('ABSPATH')) exit;

const TREK_VERSIE = '5.37.1';

function trek_url() { return home_url('/trek/'); }

/** Een bestand uit de app, met de adressen en het versienummer erin. */
function trek_vul($naam, $map, $pagina, $media) {
    return strtr(file_get_contents(__DIR__ . '/app/' . $naam), ['{{APP}}' => esc_url($map), '{{MEDIA}}' => esc_url($media), '{{PAGINA}}' => esc_attr($pagina), '{{V}}' => TREK_VERSIE]);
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

    $media = trek_media()['url'];
    $koppen = trek_koppen($map, $media);
    foreach ($koppen as $naam => $waarde) header("$naam: $waarde");

    // Nog niet alle vogelpakketten binnen? Een 503 laat telefoons die de app al hebben zolang op hun oude, volledige versie.
    $mist = trek_mist(trek_pakketten());
    if ($mist) {
        trek_plan_haal();
        if ($soort !== 'manifest' && trek_wacht()) {
            status_header(503);
            header('Retry-After: 30');
            header('Content-Type: ' . ($soort === 'sw' ? 'application/javascript' : 'text/html') . '; charset=utf-8');
            if ($soort !== 'sw') trek_wachtpagina(count(trek_pakketten()) - count($mist), count(trek_pakketten()), $map);
            exit;
        }
    }

    if ($soort === 'sw') {
        header('Content-Type: application/javascript; charset=utf-8');
        foreach (['V' => TREK_VERSIE, 'APP' => $map, 'MEDIA' => $media, 'PAGINA' => $pagina, 'KOPPEN' => $koppen] as $naam => $waarde) echo "const $naam=" . wp_json_encode($waarde) . ";\n";
        readfile(__DIR__ . '/app/sw.js');
        exit;
    }
    if ($soort === 'manifest') {
        header('Content-Type: application/manifest+json; charset=utf-8');
        echo trek_vul('manifest.txt', $map, $pagina, $media);
        exit;
    }
    header('Content-Type: text/html; charset=utf-8');
    echo trek_vul('pagina.txt', $map, $pagina, $media);
    exit;
}, 0);

/**
 * De app mag alleen zijn eigen bestanden laden en alleen met zijn eigen adressen praten.
 * Zo kan een fout in de app niet bij wp-admin, de REST API of een andere site.
 */
function trek_koppen($map, $media) {
    $app = trek_url();
    if (is_ssl()) $app = set_url_scheme($app, 'https');
    return [
        'Content-Security-Policy' => implode('; ', [
            "default-src 'none'",
            "script-src $map",
            "style-src $map 'unsafe-inline'",
            "img-src $map $media data: blob:",
            "media-src $map $media blob:",
            "font-src $map",
            "connect-src $map $media $app data: blob:",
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
    if ($mist = trek_mist(trek_pakketten())) {
        trek_plan_haal();
        $alle = count(trek_pakketten());
        $fout = (string) get_transient('trek_pakfout');
        echo '<div class="notice notice-info"><p><b>Trek:</b> de vogelpakketten worden opgehaald, ' . (int) ($alle - count($mist)) . ' van ' . (int) $alle . ' staan klaar. Dit gaat vanzelf en duurt een paar minuten.' . ($fout !== '' ? ' Laatste melding: ' . esc_html($fout) : '') . '</p></div>';
    }
    if (get_transient('trek_welkom')) {
        delete_transient('trek_welkom');
        echo '<div class="notice notice-success is-dismissible"><p><b>Trek staat klaar.</b> Open op je iPhone in Safari <a href="' . esc_url(trek_url()) . '" target="_blank">' . esc_html(trek_url()) . '</a>, tik op Deel en kies Zet op beginscherm.</p></div>';
    }
});

/**
 * Automatisch bijwerken. De nieuwe versie komt uit één vaste plek op GitHub en nergens anders vandaan.
 * Alleen de app zelf (opmaak, schermen en vogelpakketten) werkt automatisch bij. De servercode nooit:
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
    $lezen = array_merge(TREK_VAST, [TREK_LIJST]);
    if (class_exists('ZipArchive', false)) {
        $z = new ZipArchive();
        if ($z->open($f, ZipArchive::CHECKCONS) !== true) return [[], []];
        for ($i = 0; $i < min($z->numFiles, TREK_MAX_BESTANDEN + 1); $i++) {
            $x = $z->statIndex($i);
            $lijst[] = [$x['name'], $x['size']];
        }
        foreach ($lezen as $v) $vast[$v] = $z->getFromName('trek-vogels/' . $v);
        $z->close();
    } else {
        require_once ABSPATH . 'wp-admin/includes/class-pclzip.php';
        $z = new PclZip($f);
        foreach ((array) $z->listContent() as $x) if (is_array($x)) $lijst[] = [$x['filename'], $x['size']];
        foreach ($lezen as $v) {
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
    if (!trek_pakketten($vast[TREK_LIJST] ?? '')) return $nee('In de download van Trek klopt de lijst met vogelpakketten niet.');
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
    // Eerst de nieuwe vogelpakketten binnen, dan pas de nieuwe app. Lukt dat niet, dan blijft alles zoals het was en volgt later een nieuwe poging.
    $goed = trek_haal(trek_pakketten(trek_lees_zip($f)[1][TREK_LIJST]));
    if (is_wp_error($goed)) {
        wp_delete_file($f);
        return $goed;
    }
    return $f;
}, 10, 2);

/**
 * Vogelpakketten. De tekeningen en geluiden zitten niet in de plugin, maar per hoofdstuk in een eigen zip. Zo haalt een update
 * alleen op wat nieuw is. app/pakketten.txt noemt elk pakket met zijn controlecode; die lijst zit in de zip van de app en is dus
 * zelf ook gecontroleerd. Een pakket komt in uploads/trek-media/ te staan, buiten de pluginmap, want die vervangt WordPress bij elke
 * update. Er mag alleen beeld en geluid in, en elk bestand moet ook echt zo beginnen.
 */
const TREK_LIJST = 'app/pakketten.txt';
const TREK_PAKNAAM = '/^[a-z0-9]+(?:-[a-z0-9]+)*-[0-9a-f]{8}$/D';

function trek_media() {
    $u = wp_upload_dir(null, false);
    $url = $u['baseurl'] . '/trek-media/';
    return ['map' => $u['basedir'] . '/trek-media/', 'url' => is_ssl() ? set_url_scheme($url, 'https') : $url];
}

/** Leest de lijst: ['tuin-1a2b3c4d' => controlecode, ...]. Eén vreemde regel en de hele lijst telt niet. */
function trek_pakketten($json = null) {
    $j = json_decode($json ?? (string) file_get_contents(__DIR__ . '/' . TREK_LIJST), true);
    if (!is_array($j) || count($j) > 1000) return [];
    $uit = [];
    foreach ($j as $naam => $x) {
        $sha = is_array($x) ? ($x[0] ?? '') : '';
        if (!preg_match(TREK_PAKNAAM, (string) $naam) || !is_string($sha) || !preg_match('/^[0-9a-f]{64}$/D', $sha) || substr($naam, -8) !== substr($sha, 0, 8)) return [];
        $uit[$naam] = $sha;
    }
    return $uit;
}

/** Welke pakketten staan er nog niet? Een pakket krijgt zijn naam pas als het helemaal is uitgepakt. */
function trek_mist($lijst) {
    $map = trek_media()['map'];
    return array_filter($lijst, function ($naam) use ($map) { return !is_dir($map . $naam); }, ARRAY_FILTER_USE_KEY);
}

/** Haalt op wat er mist. Wat binnen is blijft staan, dus na een storing gaat hij verder waar hij was. */
function trek_haal($lijst) {
    require_once ABSPATH . 'wp-admin/includes/file.php';
    if (function_exists('set_time_limit')) @set_time_limit(900);
    $map = trek_media()['map'];
    if (!wp_mkdir_p($map)) return new WP_Error('trek_pakket', 'De map uploads/trek-media is niet te maken.');
    $slot = (string) file_get_contents(__DIR__ . '/app/.htaccess');
    if (@file_get_contents($map . '.htaccess') !== $slot) file_put_contents($map . '.htaccess', $slot);
    foreach (trek_mist($lijst) as $naam => $sha) {
        set_transient('trek_haalt', 1, 90);
        $f = download_url(trek_bron() . 'pakketten/' . $naam . '.zip', 75);
        if (is_wp_error($f)) return new WP_Error('trek_pakket', 'Vogelpakket ' . $naam . ' is niet op te halen (' . $f->get_error_message() . ').');
        $goed = hash_equals($sha, (string) hash_file('sha256', $f)) ? trek_pak_uit($f, $naam) : new WP_Error('trek_pakket', 'Vogelpakket ' . $naam . ' klopt niet met de controlecode.');
        wp_delete_file($f);
        if (is_wp_error($goed)) return $goed;
    }
    return true;
}

/** Pakt één pakket uit in een tijdelijke map en geeft die daarna in één keer zijn echte naam. */
function trek_pak_uit($f, $naam) {
    $nee = new WP_Error('trek_pakket', 'In vogelpakket ' . $naam . ' zit iets dat er niet hoort, of het past niet op de schijf.');
    if (!preg_match(TREK_PAKNAAM, $naam)) return $nee;
    $uit = [];
    if (class_exists('ZipArchive', false)) {
        $z = new ZipArchive();
        if ($z->open($f, ZipArchive::CHECKCONS) !== true) return $nee;
        for ($i = 0, $som = 0; $i < $z->numFiles; $i++) {
            $x = $z->statIndex($i);
            $som += $x['size'];
            if ($i >= 2000 || $som > 80 * MB_IN_BYTES) return $nee;
            $uit[$x['name']] = $z->getFromIndex($i);
        }
        $z->close();
    } else {
        require_once ABSPATH . 'wp-admin/includes/class-pclzip.php';
        $z = new PclZip($f);
        if (array_sum(array_column((array) $z->listContent(), 'size')) > 80 * MB_IN_BYTES) return $nee;
        foreach ((array) $z->extract(PCLZIP_OPT_EXTRACT_AS_STRING) as $x) if (is_array($x)) $uit[$x['filename']] = $x['content'] ?? null;
    }
    if (!$uit) return $nee;
    $map = trek_media()['map'];
    $tijd = $map . '.tmp-' . wp_generate_password(12, false);
    $klopt = wp_mkdir_p($tijd);
    foreach ($uit as $n => $inhoud) {
        $klopt = $klopt && is_string($inhoud) && trek_is_media((string) $n, $inhoud) && file_put_contents("$tijd/$n", $inhoud) === strlen($inhoud);
        if (!$klopt) break;
    }
    if ($klopt && @rename($tijd, $map . $naam)) return true;
    trek_weg($tijd);
    return is_dir($map . $naam) ? true : $nee; // een ander was net iets eerder klaar
}

function trek_is_media($naam, $inhoud) {
    if (!preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*\.(webp|avif|mp3)$/D', $naam, $m)) return false;
    if ($m[1] === 'webp') return substr($inhoud, 0, 4) === 'RIFF' && substr($inhoud, 8, 4) === 'WEBP';
    if ($m[1] === 'avif') return in_array(substr($inhoud, 4, 8), ['ftypavif', 'ftypmif1'], true);
    return substr($inhoud, 0, 3) === 'ID3' || (substr($inhoud, 0, 1) === "\xFF" && (ord(substr($inhoud, 1, 1)) & 0xE0) === 0xE0);
}

/** Haalt één pakketmap weg: alleen mappen die hierboven gemaakt kunnen zijn, en nooit iets dat dieper zit. */
function trek_weg($map) {
    if (dirname($map) . '/' !== trek_media()['map'] || is_link($map) || !preg_match('/^(?:\.tmp-[A-Za-z0-9]{12}|[a-z0-9-]+-[0-9a-f]{8})$/D', basename($map))) return;
    foreach ((array) scandir($map) as $n) if (is_file("$map/$n")) @unlink("$map/$n");
    @rmdir($map);
}

/** Pakketten die de app twee dagen niet meer noemt, gaan weg. Bij het verwijderen van de plugin gaat alles weg. */
function trek_ruim_op($alles = false) {
    $map = trek_media()['map'];
    if (!is_dir($map)) return;
    $lijst = trek_pakketten();
    if (!$lijst && !$alles) return;
    $oud = (array) get_option('trek_oud', []);
    $nieuw = [];
    foreach (array_diff((array) scandir($map), ['.', '..', '.htaccess']) as $n) {
        if (!$alles && isset($lijst[$n])) continue;
        $sinds = (int) ($oud[$n] ?? time());
        if ($alles || time() - $sinds > 2 * DAY_IN_SECONDS) trek_weg($map . $n);
        else $nieuw[$n] = $sinds;
    }
    if ($alles) {
        @unlink($map . '.htaccess');
        @rmdir($map);
    } elseif ($nieuw !== $oud) update_option('trek_oud', $nieuw, false);
}

/** Zet het ophalen klaar op de achtergrond. trek_haalt voorkomt dat er twee tegelijk bezig zijn, of te snel achter elkaar. */
function trek_plan_haal() {
    if (get_transient('trek_haalt')) return;
    if (!wp_next_scheduled('trek_haal')) wp_schedule_single_event(time(), 'trek_haal');
    spawn_cron();
}
add_action('trek_haal', function () {
    if (get_transient('trek_haalt')) return;
    $r = trek_haal(trek_pakketten());
    if (is_wp_error($r)) {
        set_transient('trek_pakfout', $r->get_error_message(), HOUR_IN_SECONDS);
        set_transient('trek_haalt', 1, 60);
        return;
    }
    delete_transient('trek_pakfout');
    delete_transient('trek_haalt');
});

/** Hooguit een kwartier de wachtpagina per versie. Daarna liever de app met hier en daar een lege plek dan geen app. */
function trek_wacht() {
    $w = get_option('trek_wacht');
    if (!is_array($w) || ($w[0] ?? '') !== TREK_VERSIE) {
        $w = [TREK_VERSIE, time()];
        update_option('trek_wacht', $w, false);
    }
    return time() - (int) $w[1] < 15 * MINUTE_IN_SECONDS;
}

function trek_wachtpagina($klaar, $totaal, $map) {
    $deel = $totaal ? round(100 * $klaar / $totaal) : 0;
    echo '<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><title>Trek</title><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="5"><meta name="theme-color" content="#275f40"><style>'
        . 'html{height:100%;background:#275f40}body{margin:0;min-height:100%;display:grid;place-items:center;font:500 17px/1.5 -apple-system,system-ui,sans-serif;color:#f6f0e2;text-align:center}main{padding:32px;max-width:320px}img{width:96px;border-radius:24px;box-shadow:0 14px 34px rgba(0,0,0,.28)}h1{font-size:26px;line-height:1.2;margin:28px 0 8px}p{margin:0 0 28px;opacity:.86}.b{height:12px;border-radius:9px;background:rgba(255,255,255,.18);overflow:hidden}.b i{display:block;height:100%;border-radius:9px;background:#f0983f}small{display:block;margin-top:12px;opacity:.75;font-size:15px}'
        . '</style></head><body><main><img src="' . esc_url($map . 'trek-192.png') . '" alt=""><h1>De vogels komen eraan</h1><p>Trek zet de tekeningen en geluiden klaar. Dit hoeft maar één keer.</p><div class="b"><i style="width:' . (int) $deel . '%"></i></div><small>' . (int) $klaar . ' van ' . (int) $totaal . ' pakketten</small></main></body></html>';
}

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
    spawn_cron();
}
add_action('trek_controle', function () {
    trek_ruim_op();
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
register_deactivation_hook(__FILE__, function () { wp_clear_scheduled_hook('trek_controle'); wp_clear_scheduled_hook('trek_haal'); });

/** Bij verwijderen blijft er niets achter. */
function trek_opruimen() {
    foreach (['trek_auto', 'trek_wacht', 'trek_oud'] as $o) delete_option($o);
    trek_ruim_op(true);
    update_site_option('auto_update_plugins', array_values(array_diff((array) get_site_option('auto_update_plugins', []), [plugin_basename(__FILE__)])));
    foreach (['trek_welkom', 'trek_gekeken', 'trek_geweigerd', 'trek_pakfout', 'trek_haalt'] as $t) delete_transient($t);
}
register_uninstall_hook(__FILE__, 'trek_opruimen');
