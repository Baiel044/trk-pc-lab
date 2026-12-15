/**
 * Виртуалдык устакана — Google Таблица рейтинги
 * Таш-Көмүр аймактык колледжи
 *
 * Орнотуу (кыскача, толугу README-google-sheets.md файлында):
 *  1. Жаңы Google Таблица ачыңыз → Кеңейтүүлөр → Apps Script.
 *  2. Ушул коддун баарын Code.gs ичине коюп, сактаңыз.
 *  3. Жайгаштыруу → Жаңы жайгаштыруу → түрү «Веб-тиркеме»:
 *       Аткаруучу: Мен,  Кирүү: Баары (Anyone).
 *  4. Берилген .../exec шилтемесин index.html ичиндеги GS_URL'ге коюңуз.
 */

const SHEET_NAME = 'Жыйынтыктар';
const HEADER = ['Убакыт', 'Жума', 'Тайпа', 'Аты-жөнү', 'Модуль', 'Балл %', 'XP', 'Миссия'];
const TOP_N = 10;
// Мугалимдин ачкычы: тренажёрдогу «Мугалим үчүн» бети ушул ачкыч менен жыйынтыктарды алат.
// СӨЗСҮЗ өзгөртүңүз! 'CHANGE-ME' бойдон калса, жыйынтыктар берилбейт.
const TEACHER_KEY = 'CHANGE-ME';

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(HEADER);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADER.length).setFontWeight('bold').setBackground('#ffd84a');
  }
  return sh;
}

/** ISO жума: 2026-W51 */
function isoWeek_(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const w = Math.ceil(((t - y0) / 86400000 + 1) / 7);
  return t.getUTCFullYear() + '-W' + (w < 10 ? '0' : '') + w;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** Текстти тазалоо + формула болуп калбашы үчүн коргоо */
function clean_(s, n) {
  s = String(s == null ? '' : s).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().slice(0, n);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function doGet(e) {
  const a = (e && e.parameter && e.parameter.a) || 'ping';
  if (a === 'ping') return json_({ ok: true });
  if (a === 'board') return json_(board_());
  if (a === 'results') return json_(results_(e.parameter.key, e.parameter.group));
  return json_({ ok: false });
}

function doPost(e) {
  let j;
  try { j = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, err: 'json' }); }
  const name = clean_(j.name, 60);
  const group = clean_(j.group, 20).toUpperCase();
  const mod = String(j.mod || '').replace(/[^a-z0-9_]/gi, '').slice(0, 40);
  const score = Math.max(0, Math.min(100, parseInt(j.score, 10) || 0));
  const xp = Math.max(0, Math.min(400, parseInt(j.xp, 10) || 0));
  if (!name || !group || !mod) return json_({ ok: false, err: 'fields' });

  // Бир студент 5 секунддан тез-тез жөнөтө албайт
  const cache = CacheService.getScriptCache();
  const key = 'rl_' + Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, group + '|' + name));
  if (cache.get(key)) return json_({ ok: false, err: 'slow' });
  cache.put(key, '1', 5);

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const now = new Date();
    sheet_().appendRow([now, isoWeek_(now), group, name, mod, score, xp, j.mission ? 'ооба' : '']);
  } finally {
    lock.releaseLock();
  }
  CacheService.getScriptCache().remove('board');
  return json_({ ok: true });
}

/** Мугалим үчүн: бардык жыйынтыктар (тайпа боюнча чыпкаланат) */
function results_(key, group) {
  if (TEACHER_KEY === 'CHANGE-ME' || String(key || '') !== TEACHER_KEY) return { ok: false, err: 'key' };
  const grp = String(group || '').trim().toUpperCase();
  const sh = sheet_();
  const n = sh.getLastRow() - 1;
  const rows = n > 0 ? sh.getRange(2, 1, n, 7).getValues() : [];
  const out = [];
  rows.forEach(r => {
    const g = String(r[2]).replace(/^'/, '');
    if (grp && g !== grp) return;
    const t = r[0] instanceof Date ? r[0].toISOString() : String(r[0]);
    out.push({ t: t, g: g, n: String(r[3]).replace(/^'/, ''), m: String(r[4]), s: Number(r[5]) || 0, x: Number(r[6]) || 0 });
  });
  return { ok: true, rows: out };
}

function board_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('board');
  if (hit) return JSON.parse(hit);

  const week = isoWeek_(new Date());
  const sh = sheet_();
  const n = sh.getLastRow() - 1;
  const rows = n > 0 ? sh.getRange(2, 1, n, 7).getValues() : [];
  const g = {}, s = {};
  rows.forEach(r => {
    if (r[1] !== week) return;
    const grp = String(r[2]).replace(/^'/, ''), nm = String(r[3]).replace(/^'/, ''), xp = Number(r[6]) || 0;
    if (!g[grp]) g[grp] = { xp: 0, m: {} };
    g[grp].xp += xp; g[grp].m[nm] = 1;
    const k = grp + '|' + nm; s[k] = (s[k] || 0) + xp;
  });
  const groups = Object.keys(g).map(k => ({ group: k, xp: g[k].xp, n: Object.keys(g[k].m).length }))
    .sort((a, b) => b.xp - a.xp).slice(0, 10);
  const top = Object.keys(s).sort((a, b) => s[b] - s[a]).slice(0, TOP_N)
    .map(k => { const p = k.split('|'); return { name: p.slice(1).join('|'), group: p[0], xp: s[k] }; });
  const out = { ok: true, week: week, groups: groups, top: top };
  cache.put('board', JSON.stringify(out), 30);
  return out;
}
