import { SPRACHEN } from './sprachen/index.js';
import { ANTWORTEN, EINHEITEN, FRAGEN, GRUPPEN } from './katalog.js';
import { suche } from './suche.js';
import { symbol } from './symbole.js';

const $ = id => document.getElementById(id);
const gast = $('gast');
const inhalt = $('inhalt');
const feld = $('suche');
const synth = window.speechSynthesis;

// ---------- Einstellungen (bleiben auf dem Gerät, enthalten keine Antworten) ----------

const einst = { modus: 'geteilt', gedreht: matchMedia('(pointer: coarse)').matches, ton: true };
try { Object.assign(einst, JSON.parse(localStorage.getItem('sprachhelfer-einstellungen'))); } catch { /* Standardwerte */ }
const merken = () => { try { localStorage.setItem('sprachhelfer-einstellungen', JSON.stringify(einst)); } catch { /* privater Modus */ } };

// ---------- Gespräch (nur im Arbeitsspeicher) ----------

let sprache = null;
let frage = null;
let antworten = {};
let gestellt = new Set(); // auch Fragen ohne Antwort, für die Zusammenfassung
let ansicht = 'schalter'; // nur im Modus "wechseln": 'schalter' oder 'gast'
let beantwortet = false;
let zahl = '';
let einheit = -1;
let zusatz = false;
let monat;
let zurueckTimer;

function eingabeLeeren() {
  clearTimeout(zurueckTimer);
  const h = new Date();
  zahl = '';
  einheit = -1;
  zusatz = false;
  beantwortet = false;
  monat = new Date(h.getFullYear(), h.getMonth(), 1);
}

const still = () => synth?.cancel();

function vorlesen() {
  $('meldung').textContent = '';
  if (!frage || !sprache) return;
  const stimmen = (synth?.getVoices() ?? []).filter(v => v.lang.toLowerCase().split(/[-_]/)[0] === sprache.code);
  const stimme = stimmen.find(v => v.localService) ?? stimmen[0];
  if (!stimme) {
    $('meldung').textContent = `Auf diesem Gerät ist keine Stimme für ${sprache.de} installiert. Der Text wird trotzdem angezeigt.`;
    return;
  }
  still();
  const u = new SpeechSynthesisUtterance(sprache.fragen[frage.id]);
  u.voice = stimme;
  u.lang = stimme.lang;
  u.rate = 0.9;
  synth.speak(u);
}

// ---------- Seite der reisenden Person ----------

// Betrag mit Einheit, oder nur der Zusatz (Kreditkarte) ohne Betrag
const zahlFertig = () => (zahl ? einheit >= 0 : zusatz);
const einheitText = e => e.text ?? sprache.einheiten[e.id];

function zahlenfeld() {
  const einheiten = EINHEITEN[frage.id]
    .map((e, i) => `<button data-einheit="${i}" aria-pressed="${einheit === i}">${einheitText(e)}</button>`).join('');
  const extra = frage.zusatz
    ? `<button data-zusatz aria-pressed="${zusatz}">${symbol(ANTWORTEN[frage.zusatz].icon)}<span>${sprache.antworten[frage.zusatz]}</span></button>` : '';
  const ziffer = n => `<button data-ziffer="${n}">${n}</button>`;
  return `<div class="zahl">${zahl ? Number(zahl).toLocaleString('de-DE') : '–'}</div>
    <div class="einheiten">${einheiten}${extra}</div>
    <div class="tasten">${[1, 2, 3, 4, 5].map(ziffer).join('')}<button data-loeschen aria-label="⌫">⌫</button>
    ${[6, 7, 8, 9, 0].map(ziffer).join('')}<button class="ok" data-ok aria-label="OK" ${zahlFertig() ? '' : 'disabled'}>${symbol('ja')}</button></div>`;
}

function kalender() {
  const format = o => new Intl.DateTimeFormat(`${sprache.locale ?? sprache.code}-u-ca-gregory-nu-latn`, o);
  const jahr = monat.getFullYear();
  const m = monat.getMonth();
  const heute = new Date();
  heute.setHours(0, 0, 0, 0);
  const leer = (monat.getDay() + 6) % 7;
  const tage = new Date(jahr, m + 1, 0).getDate();
  const kopf = Array.from({ length: 7 }, (_, i) => `<span>${format({ weekday: 'short' }).format(new Date(2024, 0, 1 + i))}</span>`).join('');
  const felder = Array.from({ length: tage }, (_, i) =>
    `<button data-tag="${i + 1}" ${new Date(jahr, m, i + 1) < heute ? 'disabled' : ''}>${i + 1}</button>`).join('');
  return `<div class="zeile"><button data-monat="-1" aria-label="−" ${monat <= heute ? 'disabled' : ''}>−</button>
    <b>${format({ month: 'long', year: 'numeric' }).format(monat)}</b><button data-monat="1" aria-label="+">+</button></div>
    <div class="kalender">${kopf}${'<i></i>'.repeat(leer)}${felder}</div>`;
}

function antwortfeld() {
  if (frage.antwort === 'zahl') return zahlenfeld();
  if (frage.antwort === 'datum') return kalender();
  return `<div class="auswahl">${frage.antwort.map(id =>
    `<button data-antwort="${id}">${symbol(ANTWORTEN[id].icon)}<span>${sprache.antworten[id]}</span></button>`).join('')}</div>`;
}

function gastZeichnen() {
  inhalt.dir = sprache?.rtl ? 'rtl' : 'ltr';
  inhalt.lang = sprache ? sprache.locale ?? sprache.code : 'de';
  if (!sprache) {
    inhalt.innerHTML = `<div class="auswahl">${SPRACHEN.map(s =>
      `<button class="sprache" data-sprache="${s.code}" lang="${s.locale ?? s.code}" dir="auto">${s.name}</button>`).join('')}</div>`;
  } else if (!frage) {
    inhalt.innerHTML = `<h1>${sprache.name}</h1>`;
  } else if (beantwortet) {
    inhalt.innerHTML = `<h1>${sprache.ui.danke}</h1>`;
  } else {
    inhalt.innerHTML = `<div class="zeile"><h1>${sprache.fragen[frage.id]}</h1>
      <button class="hoeren" data-hoeren aria-label="${sprache.ui.hoeren}">${symbol('ton')}</button></div>
      ${antwortfeld()}<button class="unklar" data-unklar>${sprache.ui.unklar}</button>`;
  }
}

// ---------- Seite am Schalter ----------

const treffer = () => suche(FRAGEN, feld.value);

function schalterZeichnen() {
  $('leiste-frage').textContent = frage ? frage.de : sprache ? sprache.de : 'Sprachhelfer';
  const status = !sprache ? 'Sprache wählen' : !frage ? 'Frage eintippen oder antippen' : antworten[frage.id] ?? 'Wartet auf Antwort …';
  // Nur bei Änderung setzen, sonst liest ein Screenreader jede Eingabe erneut vor.
  if ($('leiste-antwort').textContent !== status) $('leiste-antwort').textContent = status;

  const taste = f => `<button data-frage="${f.id}" aria-pressed="${frage === f}">${f.taste}${antworten[f.id] ? `<b>${antworten[f.id]}</b>` : ''}</button>`;
  const liste = treffer();
  if (feld.value.trim()) {
    $('listen').innerHTML = liste.length
      ? `<div class="liste">${liste.map(taste).join('')}</div>`
      : '<p class="leer">Dazu gibt es keine Standardfrage. Versuchen Sie ein anderes Wort, zum Beispiel „Geld“ oder „Hotel“.</p>';
  } else {
    $('listen').innerHTML = GRUPPEN.map(([id, titel]) =>
      `<h2>${titel}</h2><div class="liste">${liste.filter(f => f.gruppe === id).map(taste).join('')}</div>`).join('');
  }
  $('zusammenfassung').disabled = !gestellt.size;
  $('sprachwahl').value = sprache?.code ?? '';
}

function zeichnen() {
  const wechseln = einst.modus === 'wechseln';
  document.body.dataset.modus = einst.modus;
  document.body.dataset.ansicht = ansicht;
  gast.classList.toggle('gedreht', einst.gedreht);
  $('drehen').setAttribute('aria-pressed', einst.gedreht);
  $('ton').setAttribute('aria-pressed', einst.ton);
  $('ton').textContent = `Vorlesen: ${einst.ton ? 'an' : 'aus'}`;
  $('geteilt').setAttribute('aria-pressed', !wechseln);
  $('wechseln').setAttribute('aria-pressed', wechseln);
  $('seite').hidden = !wechseln;
  $('seite').textContent = ansicht === 'gast' ? 'Zurück' : 'Anzeigen';
  gastZeichnen();
  schalterZeichnen();
}

function zumGast() {
  ansicht = 'gast';
  zeichnen();
  gast.scrollTop = 0;
}

function baldZurueck() {
  if (einst.modus !== 'wechseln') return;
  clearTimeout(zurueckTimer);
  zurueckTimer = setTimeout(() => { ansicht = 'schalter'; zeichnen(); }, 1500);
}

// ---------- Aktionen ----------

function fragen(id) {
  frage = FRAGEN.find(f => f.id === id);
  delete antworten[id];
  gestellt.add(id);
  eingabeLeeren();
  still();
  feld.value = '';
  feld.blur();
  zumGast();
  if (einst.ton) vorlesen();
}

function antwortSetzen(text) {
  antworten[frage.id] = text;
  beantwortet = true;
  still();
  zeichnen();
  baldZurueck();
}

function spracheSetzen(code) {
  still();
  clearTimeout(zurueckTimer);
  sprache = SPRACHEN.find(s => s.code === code) ?? null;
  $('meldung').textContent = '';
}

inhalt.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.sprache) {
    spracheSetzen(d.sprache);
    zumGast();
    if (!frage || beantwortet) baldZurueck();
    else if (einst.ton) vorlesen();
  } else if ('hoeren' in d) vorlesen();
  else if (d.antwort) antwortSetzen(ANTWORTEN[d.antwort].de);
  else if ('unklar' in d) antwortSetzen('Versteht die Frage nicht');
  else if (d.einheit) { einheit = Number(d.einheit); zeichnen(); }
  else if ('zusatz' in d) { zusatz = !zusatz; zeichnen(); }
  else if (d.ziffer) { if (zahl.length < 8) zahl = String(Number(zahl + d.ziffer)); zeichnen(); }
  else if ('loeschen' in d) { zahl = zahl.slice(0, -1); zeichnen(); }
  else if ('ok' in d) {
    const e = EINHEITEN[frage.id][einheit];
    const n = Number(zahl);
    const betrag = zahl && `${n.toLocaleString('de-DE')} ${e.text ?? (n === 1 && e.einzahl ? e.einzahl : e.de)}`;
    const extra = zusatz && ANTWORTEN[frage.zusatz].de;
    antwortSetzen(betrag && extra ? `${betrag} + ${extra}` : betrag || `Nur ${extra}`);
  } else if (d.monat) { monat = new Date(monat.getFullYear(), monat.getMonth() + Number(d.monat), 1); zeichnen(); }
  else if (d.tag) {
    antwortSetzen(new Date(monat.getFullYear(), monat.getMonth(), Number(d.tag))
      .toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' }));
  }
});

$('listen').addEventListener('click', e => {
  const b = e.target.closest('[data-frage]');
  if (b) fragen(b.dataset.frage);
});
// Sonst schließt sich beim Antippen eines Treffers erst die Tastatur, das
// Layout springt, und der Klick landet auf der falschen Taste.
$('listen').addEventListener('mousedown', e => { if (document.activeElement === feld) e.preventDefault(); });

$('suchform').addEventListener('submit', e => {
  e.preventDefault();
  const [erste] = treffer();
  if (feld.value.trim() && erste) fragen(erste.id);
});
feld.addEventListener('input', () => { schalterZeichnen(); $('schalter').scrollTop = 0; });
feld.addEventListener('focus', () => document.body.classList.add('tippt'));
feld.addEventListener('blur', () => document.body.classList.remove('tippt'));

function neuerReisender() {
  spracheSetzen(null);
  frage = null;
  antworten = {};
  gestellt = new Set();
  feld.value = '';
  eingabeLeeren();
  zumGast();
}
$('neu').onclick = neuerReisender;

$('zusammenfassung').onclick = () => {
  still();
  const gruppen = GRUPPEN.map(([id, titel]) => [titel, FRAGEN.filter(f => f.gruppe === id && gestellt.has(f.id))]);
  $('bericht-inhalt').innerHTML = `<p>Sprache: ${sprache?.de ?? 'nicht gewählt'}</p>` + gruppen
    .filter(([, liste]) => liste.length)
    .map(([titel, liste]) => `<h2>${titel}</h2><dl>${liste.map(f =>
      `<div><dt>${f.taste}</dt><dd${antworten[f.id] ? '' : ' class="offen"'}>${antworten[f.id] ?? 'Keine Antwort'}</dd></div>`).join('')}</dl>`)
    .join('');
  $('bericht').showModal();
  $('bericht').scrollTop = 0;
};
$('bericht-zu').onclick = () => $('bericht').close();
$('bericht-neu').onclick = () => { $('bericht').close(); neuerReisender(); };

$('sprachwahl').onchange = e => {
  spracheSetzen(e.target.value);
  zeichnen();
  if (!sprache) zumGast();
};
$('ton').onclick = () => { einst.ton = !einst.ton; if (!einst.ton) still(); merken(); zeichnen(); };
$('drehen').onclick = () => { einst.gedreht = !einst.gedreht; merken(); zeichnen(); };
for (const modus of ['geteilt', 'wechseln']) {
  $(modus).onclick = () => { clearTimeout(zurueckTimer); einst.modus = modus; ansicht = 'schalter'; merken(); zeichnen(); };
}
$('seite').onclick = () => {
  clearTimeout(zurueckTimer);
  if (ansicht === 'gast') { ansicht = 'schalter'; zeichnen(); } else zumGast();
};

// ---------- Start ----------

$('sprachwahl').insertAdjacentHTML('beforeend', SPRACHEN.map(s => `<option value="${s.code}">${s.de}</option>`).join(''));
eingabeLeeren();
zeichnen();
synth?.getVoices(); // stößt in manchen Browsern das Laden der Stimmen an

// Bildschirm bleibt an, während das Gerät auf dem Schalter liegt.
const wachhalten = () => {
  if (document.visibilityState === 'visible') navigator.wakeLock?.request('screen').catch(() => {});
};
document.addEventListener('visibilitychange', wachhalten);
wachhalten();

navigator.serviceWorker?.register('sw.js').catch(() => {});
