<?php
// Kijkt of oude vogelpakketten na twee dagen weggaan en niets anders. Gebruik: php opruimen.php <map van WordPress>
$_SERVER['HTTP_HOST'] = 'localhost:8099'; $_SERVER['REQUEST_URI'] = '/';
require $argv[1] . '/wp-load.php';
$M = trek_media()['map']; $fout = 0; $n = count(trek_pakketten());
function ok($naam, $x) { global $fout; if (!$x) $fout++; echo $x ? 'goed  ' : 'FOUT  ', $naam, "\n"; }
$hier = function () use ($M) { clearstatcache(); return count(array_diff(scandir($M), ['.', '..', '.htaccess'])); };
ok("alle $n pakketten staan er", !trek_mist(trek_pakketten()) && $hier() === $n);
mkdir($M . 'weg-00000000'); file_put_contents($M . 'weg-00000000/a.webp', 'x'); mkdir($M . 'van-iemand-anders'); file_put_contents(dirname($M) . '/blijft.txt', 'x'); delete_option('trek_oud');
trek_ruim_op(); ok('vandaag nog niets weg', $hier() === $n + 2);
$o = get_option('trek_oud'); update_option('trek_oud', array_map(function ($t) { return $t - 3 * DAY_IN_SECONDS; }, $o), false);
trek_ruim_op(); ok('na twee dagen is het oude pakket weg', !is_dir($M . 'weg-00000000')); ok('een onbekende map blijft', is_dir($M . 'van-iemand-anders')); ok('alles wat de app gebruikt blijft', !trek_mist(trek_pakketten()));
rmdir($M . 'van-iemand-anders');
$echt = rtrim($M, '/'); rename($echt, $echt . '-bewaar'); mkdir($M); foreach (['a-00000001', 'b-00000002'] as $d) { mkdir($M . $d); touch($M . "$d/a.webp"); } touch($M . '.htaccess');
trek_ruim_op(true); clearstatcache(); ok('plugin verwijderen ruimt de map op', !is_dir($echt)); ok('en raakt de rest van uploads niet aan', is_file(dirname($M) . '/blijft.txt'));
unlink(dirname($M) . '/blijft.txt'); rename($echt . '-bewaar', $echt); delete_option('trek_oud'); ok('testsite weer heel', !trek_mist(trek_pakketten()));
echo "fouten $fout\n";
