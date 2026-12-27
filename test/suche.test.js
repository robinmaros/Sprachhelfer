import test from 'node:test';
import assert from 'node:assert/strict';
import { FRAGEN } from '../public/js/katalog.js';
import { suche } from '../public/js/suche.js';

const erste = t => suche(FRAGEN, t)[0]?.id;

test('findet die passende Frage zuerst', () => {
  const faelle = {
    geld: 'geld', 'wie lange': 'dauer', warum: 'zweck', wo: 'unterkunft', 'wo schlafen Sie?': 'unterkunft',
    allein: 'allein', reisepass: 'z_pass', ausweis: 'z_pass', visum: 'z_visum', warten: 'warten', bargeld: 'z_geld', kreditkarte: 'z_geld',
    krankenvers: 'versicherung', 'Was ist der Grund für Ihre Reise?': 'zweck', 'Wann reisen Sie zurück?': 'rueckreise',
  };
  for (const [eingabe, id] of Object.entries(faelle)) assert.equal(erste(eingabe), id, eingabe);
});

test('Umlaute als ü, ue oder u', () => {
  for (const t of ['rückflug', 'rueckflug', 'ruckflug', 'RÜCKFLUG']) assert.equal(erste(t), 'rueckflug', t);
});

test('jede Frage ist über ihren vollständigen Satz auffindbar', () => {
  for (const f of FRAGEN) assert.equal(erste(f.de), f.id, f.de);
});

test('leere Eingabe zeigt alles, Unbekanntes nichts', () => {
  assert.equal(suche(FRAGEN, '  ').length, FRAGEN.length);
  assert.equal(suche(FRAGEN, 'xyzabc').length, 0);
});
