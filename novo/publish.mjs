// Обновление каталога новостроек: проверяет данные и шифрует их открытым ключом novo/pub.pem.
// Запуск: node novo/publish.mjs <файл с data.json> [sha256 исходного файла]
// Закрытого ключа здесь нет: прочитать каталог можно только на сайте после входа по коду.
import fs from 'node:fs';
import crypto from 'node:crypto';
const dir = new URL('.', import.meta.url);
const OUT = new URL('data.enc.json', dir);
const stop = m => { console.error('СТОП: ' + m); process.exit(1); };
const [file, sha] = process.argv.slice(2);
if (!file) stop('не указан файл');
let text = fs.readFileSync(file, 'utf8');
if (!text.trimStart().startsWith('{')) {
  // сохранённый ответ инструмента: массив блоков или простой текст, документ обёрнут в служебный тег
  let blocks; try { blocks = JSON.parse(text).map(b => b.text || ''); } catch { blocks = [text]; }
  const m = blocks.map(b => b.match(/^<(untrusted-document-[0-9a-f]+)>([\s\S]*)<\/\1>\s*$/m)).find(Boolean);
  if (!m) stop('в ответе нет документа');
  text = m[2];
}
const hash = t => crypto.createHash('sha256').update(t).digest('hex');
if (sha) { const t = [text, text.trim(), text.replace(/^\n/, '').replace(/\n$/, '')].find(t => hash(t) === sha); if (!t) stop('контрольная сумма не совпала — файл прочитан не полностью'); text = t; }
let d; try { d = JSON.parse(text); } catch { stop('данные повреждены'); }
if (!d.meta || !/^\d\d\.\d\d\.\d{4}( \d\d?:\d\d)?$/.test(d.meta.updated || '') || !Array.isArray(d.devs)) stop('изменилась структура справочника');
for (const v of d.devs) if (!v.id || !v.name || !Array.isArray(v.jk) || v.jk.some(j => !j.name)) stop('изменилась структура застройщика или ЖК');
const updated = d.meta.updated.slice(0, 10); // время после даты допускается, на сайт идёт только дата
const body = updated === d.meta.updated ? text : text.replace(JSON.stringify(d.meta.updated), JSON.stringify(updated));
if (JSON.parse(body).meta.updated !== updated) stop('не удалось привести дату к виду ДД.ММ.ГГГГ');
const jk = d.devs.reduce((s, v) => s + v.jk.filter(j => !j.sold).length, 0);
const priced = d.devs.reduce((s, v) => s + v.jk.filter(j => !j.sold && (j.price || j.m2)).length, 0);
const old = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : null;
const src = hash(text);
if (old && old.src === src) { console.log(`БЕЗ ИЗМЕНЕНИЙ: каталог на ${old.updated}, ЖК ${old.jk}.`); process.exit(0); }
if (jk < 50) stop(`в файле только ${jk} ЖК`);
if (old && (jk < old.jk * 0.7 || priced < old.priced * 0.7)) stop(`ЖК было ${old.jk}, стало ${jk}; с ценой было ${old.priced}, стало ${priced} — похоже на ошибку`);
const day = s => s.split('.').reverse().join('');
if (old && day(updated) < day(old.updated)) stop(`дата каталога старее опубликованной: ${updated} < ${old.updated}`);
const key = crypto.randomBytes(32), iv = crypto.randomBytes(12);
const c = crypto.createCipheriv('aes-256-gcm', key, iv);
const ct = Buffer.concat([c.update(body, 'utf8'), c.final(), c.getAuthTag()]);
const k = crypto.publicEncrypt({ key: fs.readFileSync(new URL('pub.pem', dir)), padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, key);
fs.writeFileSync(OUT, JSON.stringify({ v: 1, at: new Date().toISOString(), updated, jk, priced, src, k: k.toString('base64'), iv: iv.toString('base64'), ct: ct.toString('base64') }));
console.log(`ОБНОВЛЕНО: каталог на ${updated}, ЖК ${jk}${old ? ` (было ${old.jk})` : ''}, с ценой ${priced}.`);
