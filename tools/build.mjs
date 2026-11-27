// Rebuild The Gridiron's index.html from a fresh ESPN pull.
// usage: node tools/build.mjs <raw.json[.gz]> <league-grader checkout> [pulled date text]
// The raw file is GridironEngine.fetchLeague(get, 339804) run in a browser signed in to ESPN.
import fs from 'fs'; import zlib from 'zlib'; import path from 'path';
const [rawPath, lg = '../league-grader', pulled] = process.argv.slice(2);
let buf = fs.readFileSync(rawPath); if (buf[0] === 0x1f && buf[1] === 0x8b) buf = zlib.gunzipSync(buf);
const raw = JSON.parse(buf.toString('utf8'));
const here = path.dirname(new URL(import.meta.url).pathname);
const blurbs = path.join(here, `blurbs${raw.liveSeason}.json`);
if (fs.existsSync(blurbs)) raw.BLURBS = JSON.parse(fs.readFileSync(blurbs, 'utf8'));
const { gradeRaw } = await import(path.resolve(lg, 'engine/index.js'));
const DATA = gradeRaw(raw, 339804);
delete DATA.league; // the Gridiron template doesn't use it
const site = path.join(here, '..', 'index.html');
let html = fs.readFileSync(site, 'utf8');
const i = html.indexOf('const DATA = '), j = html.indexOf(';\n', i);
html = html.slice(0, i) + 'const DATA = ' + JSON.stringify(DATA).replace(/<\//g, '<\\/') + html.slice(j);
if (pulled) html = html.replace(/pulled [A-Z][a-z]{2}\.? \d{1,2}, \d{4}/, `pulled ${pulled}`);
fs.writeFileSync(site, html);
fs.writeFileSync(path.join(here, 'data.json'), JSON.stringify(DATA));
console.log('wrote', site, html.length, 'bytes; live season', raw.liveSeason, 'through week', DATA.seasons[raw.liveSeason]?.W);
