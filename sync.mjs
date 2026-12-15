// Ежедневная синхронизация сотрудников из Google Таблицы «Учет персонала» в vault.json.
// Логи публичны: печатаем только количества, без ФИО и кодов.
import fs from 'node:fs';
import crypto from 'node:crypto';

const VAULT = 'vault.json';
const SHEET_ID = process.env.SHEET_ID;
const SHEET_TAB = process.env.SHEET_TAB || 'Общее';
const MASTER = process.env.MASTER_CODE;
const SA = process.env.GOOGLE_SA_KEY;
const MAX_OFF_SHARE = 0.3; // защита: не отключать больше 30% за один раз

const fail = m => { console.error('ОШИБКА: ' + m); process.exit(1); };
const b64 = b => Buffer.from(b).toString('base64');
const unb64 = s => Buffer.from(s, 'base64');
const normCode = c => String(c).trim().replace(/\s+/g, '').toLowerCase();
const hnorm = s => String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();
const derive = (code, salt, iter) => crypto.pbkdf2Sync(normCode(code), unb64(salt), iter, 32, 'sha256');
function enc(key, data) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', key, iv);
  const ct = Buffer.concat([c.update(data), c.final(), c.getAuthTag()]);
  return { iv: b64(iv), ct: b64(ct) };
}
function dec(key, o) {
  const buf = unb64(o.ct), tag = buf.subarray(buf.length - 16);
  const d = crypto.createDecipheriv('aes-256-gcm', key, unb64(o.iv));
  d.setAuthTag(tag);
  return Buffer.concat([d.update(buf.subarray(0, buf.length - 16)), d.final()]);
}

async function googleToken() {
  let sa; try { sa = JSON.parse(SA); } catch { fail('секрет GOOGLE_SA_KEY не похож на JSON-ключ'); }
  const now = Math.floor(Date.now() / 1000);
  const enc64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = enc64({ alg: 'RS256', typ: 'JWT' }) + '.' + enc64({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/spreadsheets.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 });
  const sig = crypto.sign('RSA-SHA256', Buffer.from(unsigned), sa.private_key).toString('base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: unsigned + '.' + sig }) });
  if (!r.ok) fail('Google не выдал доступ (' + r.status + '). Проверьте ключ робота.');
  return (await r.json()).access_token;
}
async function sheetRows() {
  if (process.env.SHEET_FIXTURE) return JSON.parse(fs.readFileSync(process.env.SHEET_FIXTURE, 'utf8'));
  if (!SHEET_ID) fail('нет SHEET_ID');
  const tok = await googleToken();
  const get = async range => {
    const r = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${encodeURIComponent(range)}?majorDimension=COLUMNS`, { headers: { authorization: 'Bearer ' + tok } });
    if (r.status === 403 || r.status === 404) fail('нет доступа к таблице (' + r.status + '). Поделитесь таблицей с роботом (Читатель).');
    if (!r.ok) fail('Google Sheets ответил ' + r.status);
    return (await r.json()).values || [];
  };
  const q = s => `'${SHEET_TAB.replace(/'/g, "''")}'!${s}`;
  const head = (await get(q('1:1'))).map(c => hnorm(c[0]));
  const idx = n => head.indexOf(n);
  const fio = idx('фио сотрудника'), st = idx('статус'), code = idx('код сотрудника');
  if (fio < 0 || st < 0 || code < 0) fail('не найдены столбцы «ФИО сотрудника», «Статус», «Код сотрудника»');
  const col = i => { let s = '', n = i + 1; while (n) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
  const [cf, cs, cc] = await Promise.all([fio, st, code].map(i => get(q(col(i) + '2:' + col(i))).then(v => v[0] || [])));
  const len = Math.max(cf.length, cs.length, cc.length), rows = [];
  for (let i = 0; i < len; i++) rows.push({ fio: cf[i] || '', status: cs[i] || '', code: cc[i] || '' });
  return rows;
}

const main = async () => {
  if (!MASTER) fail('нет секрета MASTER_CODE');
  const v = JSON.parse(fs.readFileSync(VAULT, 'utf8'));
  const km = derive(MASTER, v.sm, v.iter);
  let raw; try { raw = dec(km, v.master); } catch { fail('MASTER_CODE не подходит к vault.json'); }

  const act = new Map();
  for (const r of await sheetRows()) {
    if (hnorm(r.status) !== 'активен') continue;
    const code = String(r.code).trim(), name = String(r.fio).trim().replace(/\s+/g, ' ');
    if (code && name && !act.has(normCode(code))) act.set(normCode(code), { code, name });
  }
  if (act.size < 10) fail('в таблице меньше 10 активных — похоже на ошибку выгрузки, ничего не меняю');

  const codeOf = {}, nameOf = {}, byCode = new Map();
  for (const u of v.users) {
    codeOf[u.id] = dec(km, u.c).toString('utf8');
    nameOf[u.id] = u.n ? dec(km, u.n).toString('utf8') : (u.name || '');
    byCode.set(normCode(codeOf[u.id]), u);
  }
  let add = 0, ren = 0, adopt = 0;
  for (const [n, r] of act) {
    const u = byCode.get(n);
    if (!u) {
      const kc = derive(r.code, v.su, v.iter);
      v.users.push({ id: b64(crypto.randomBytes(6)).replace(/[+/=]/g, 'x'), src: 'sheet', n: enc(km, Buffer.from(r.name)), added: new Date().toISOString(), w: enc(kc, raw), c: enc(km, Buffer.from(r.code)) });
      add++;
    } else {
      if (nameOf[u.id] !== r.name) { u.n = enc(km, Buffer.from(r.name)); delete u.name; ren++; }
      if (u.src !== 'sheet') { u.src = 'sheet'; adopt++; }
    }
  }
  const sheetUsers = v.users.filter(u => u.src === 'sheet');
  const off = sheetUsers.filter(u => codeOf[u.id] !== undefined && !act.has(normCode(codeOf[u.id])));
  if (sheetUsers.length > 20 && off.length > sheetUsers.length * MAX_OFF_SHARE) fail(`пришлось бы отключить ${off.length} из ${sheetUsers.length} — слишком много, похоже на ошибку в таблице. Ничего не меняю.`);
  const offIds = new Set(off.map(u => u.id));
  v.users = v.users.filter(u => !offIds.has(u.id));
  for (const u of v.users) if (u.name != null) { u.n = enc(km, Buffer.from(u.name)); delete u.name; }

  const now = new Date().toISOString();
  v.sync = now; v.checked = now; v.saved = now;
  fs.writeFileSync(VAULT, JSON.stringify(v));
  console.log(`Активных в таблице: ${act.size}. Добавлено: ${add}. Отключено: ${off.length}. Обновлено ФИО: ${ren}. Привязано к таблице: ${adopt}. Всего с доступом: ${v.users.length}.`);
};
main().catch(e => fail(e.message));
