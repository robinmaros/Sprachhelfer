import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { ANTWORTEN, EINHEITEN, FRAGEN, GRUPPEN } from '../public/js/katalog.js';
import { SPRACHEN } from '../public/js/sprachen/index.js';
import { SYMBOLE } from '../public/js/symbole.js';

const sortiert = l => [...l].sort();
const einheiten = Object.values(EINHEITEN).flat().filter(e => e.id).map(e => e.id);

for (const s of SPRACHEN) {
  test(`${s.de}: vollständig übersetzt`, () => {
    assert.deepEqual(sortiert(Object.keys(s.fragen)), sortiert(FRAGEN.map(f => f.id)));
    assert.deepEqual(sortiert(Object.keys(s.antworten)), sortiert(Object.keys(ANTWORTEN)));
    assert.deepEqual(sortiert(Object.keys(s.einheiten)), sortiert(einheiten));
    assert.deepEqual(sortiert(Object.keys(s.ui)), ['danke', 'hoeren', 'unklar']);
    for (const teil of [s.fragen, s.antworten, s.einheiten, s.ui]) {
      for (const [k, v] of Object.entries(teil)) assert.ok(v.trim(), `${k} ist leer`);
    }
  });
}

test('jede Frage hat gültige Gruppe und Antworten', () => {
  assert.equal(new Set(FRAGEN.map(f => f.id)).size, FRAGEN.length);
  for (const f of FRAGEN) {
    assert.ok(GRUPPEN.some(([id]) => id === f.gruppe), f.id);
    if (f.zusatz) assert.ok(ANTWORTEN[f.zusatz], f.id);
    if (f.antwort === 'zahl') assert.ok(EINHEITEN[f.id], f.id);
    else if (f.antwort !== 'datum') for (const a of f.antwort) assert.ok(ANTWORTEN[a], `${f.id}: ${a}`);
  }
  for (const a of Object.values(ANTWORTEN)) assert.ok(SYMBOLE.includes(a.icon), a.icon);
});

test('alle JavaScript-Dateien sind offline verfügbar', () => {
  const sw = readFileSync('public/sw.js', 'utf8');
  for (const d of readdirSync('public/js', { recursive: true }).filter(d => d.endsWith('.js'))) {
    assert.ok(sw.includes(`'js/${d.replaceAll('\\', '/')}'`), `${d} fehlt in public/sw.js`);
  }
});
