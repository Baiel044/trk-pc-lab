<?php
/* Виртуалдык устакана — жыйынтыктар жана жумалык рейтинг.
   Маалымат data/results.jsonl файлында сакталат (база керек эмес). PHP 7.4+ */
$TEACHER_KEY = 'CHANGE-ME';            // ← мугалимдин CSV жүктөө ачкычы: өзгөртүңүз!

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
$dir = __DIR__ . '/data';
if (!is_dir($dir)) { mkdir($dir, 0775, true); file_put_contents("$dir/.htaccess", "Require all denied\n"); }
$file = "$dir/results.jsonl";
function out($a, $c = 200) { http_response_code($c); echo json_encode($a, JSON_UNESCAPED_UNICODE); exit; }
function clean($s, $n) { $s = trim(preg_replace('/\s+/u', ' ', strip_tags((string)$s))); return mb_substr($s, 0, $n); }

if (isset($_GET['ping'])) out(['ok' => true]);
$week = date('o-\WW');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $j = json_decode(file_get_contents('php://input'), true);
  if (!is_array($j)) out(['ok' => false], 400);
  $name  = clean($j['name'] ?? '', 60);
  $group = mb_strtoupper(clean($j['group'] ?? '', 20));
  $mod   = preg_replace('/[^a-z0-9_]/i', '', (string)($j['mod'] ?? ''));
  $score = max(0, min(100, intval($j['score'] ?? 0)));
  $xp    = max(0, min(400, intval($j['xp'] ?? 0)));
  if ($name === '' || $group === '' || $mod === '') out(['ok' => false, 'err' => 'fields'], 400);
  $ip = $_SERVER['REMOTE_ADDR'] ?? '';
  $rl = "$dir/rl_" . md5($ip);
  if (file_exists($rl) && time() - filemtime($rl) < 5) out(['ok' => false, 'err' => 'slow'], 429);
  touch($rl);
  $row = ['t' => time(), 'w' => $week, 'name' => $name, 'group' => $group, 'mod' => $mod, 'score' => $score, 'xp' => $xp, 'mission' => !empty($j['mission'])];
  $fp = fopen($file, 'a'); flock($fp, LOCK_EX); fwrite($fp, json_encode($row, JSON_UNESCAPED_UNICODE) . "\n"); flock($fp, LOCK_UN); fclose($fp);
  out(['ok' => true]);
}

$rows = [];
if (file_exists($file)) foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $l) { $r = json_decode($l, true); if ($r) $rows[] = $r; }

if (isset($_GET['board'])) {
  $g = []; $s = [];
  foreach ($rows as $r) {
    if ($r['w'] !== $week) continue;
    $g[$r['group']]['xp'] = ($g[$r['group']]['xp'] ?? 0) + $r['xp'];
    $g[$r['group']]['m'][$r['name']] = 1;
    $k = $r['group'] . '|' . $r['name']; $s[$k] = ($s[$k] ?? 0) + $r['xp'];
  }
  $groups = [];
  foreach ($g as $k => $v) $groups[] = ['group' => $k, 'xp' => $v['xp'], 'n' => count($v['m'])];
  usort($groups, function ($a, $b) { return $b['xp'] <=> $a['xp']; });
  arsort($s); $top = [];
  foreach (array_slice($s, 0, 10, true) as $k => $v) { [$gr, $nm] = explode('|', $k, 2); $top[] = ['name' => $nm, 'group' => $gr, 'xp' => $v]; }
  out(['ok' => true, 'week' => $week, 'groups' => array_slice($groups, 0, 10), 'top' => $top]);
}

if (isset($_GET['results'])) {
  if ($TEACHER_KEY === 'CHANGE-ME' || !hash_equals($TEACHER_KEY, (string)($_GET['key'] ?? ''))) out(['ok' => false, 'err' => 'key'], 403);
  $grp = mb_strtoupper(trim((string)($_GET['group'] ?? '')));
  $res = [];
  foreach ($rows as $r) {
    if ($grp !== '' && $r['group'] !== $grp) continue;
    $res[] = ['t' => date('c', $r['t']), 'g' => $r['group'], 'n' => $r['name'], 'm' => $r['mod'], 's' => $r['score'], 'x' => $r['xp']];
  }
  out(['ok' => true, 'rows' => $res]);
}

if (isset($_GET['export'])) {
  if ($TEACHER_KEY === 'CHANGE-ME' || !hash_equals($TEACHER_KEY, (string)($_GET['key'] ?? ''))) out(['ok' => false, 'err' => 'key'], 403);
  header('Content-Type: text/csv; charset=utf-8');
  header('Content-Disposition: attachment; filename="trk-lab-results.csv"');
  $safe = function ($v) { $v = str_replace([';', "\n"], [',', ' '], (string)$v); return preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v; };
  echo "\xEF\xBB\xBF" . "date;week;group;name;module;score;xp\n";
  foreach ($rows as $r) echo date('Y-m-d H:i', $r['t']) . ";{$r['w']};" . $safe($r['group']) . ';' . $safe($r['name']) . ";{$r['mod']};{$r['score']};{$r['xp']}\n";
  exit;
}
out(['ok' => false], 400);
