// Findet Standardfragen zu dem, was am Schalter getippt wird.
// Umlaute dürfen als ü, ue oder u getippt werden.

const basis = s => s.toLowerCase().replace(/\u00AD/g, '').replace(/ß/g, 'ss');
const ohne = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const aufgeloest = s => ohne(s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue'));
const woerter = s => s.split(/[^\p{L}\p{N}]+/u).filter(Boolean);

const varianten = text => {
  const b = basis(text);
  return [...new Set([...woerter(ohne(b)), ...woerter(aufgeloest(b))])];
};

export function suche(fragen, eingabe) {
  const getippt = woerter(ohne(basis(eingabe)));
  if (!getippt.length) return fragen;

  // Ganzes Wort vor Wortanfang, Taste vor Satz und Suchwörtern; 1 = mitten im Wort
  const punkte = (frage, wort) => {
    const taste = varianten(frage.taste);
    const rest = varianten(`${frage.de} ${frage.suche}`);
    if (taste.includes(wort)) return 4;
    if (rest.includes(wort) || taste.some(w => w.startsWith(wort))) return 3;
    if (rest.some(w => w.startsWith(wort))) return 2;
    if (wort.length > 2 && [...taste, ...rest].some(w => w.includes(wort))) return 1;
    return 0;
  };

  return fragen
    .map(frage => {
      const p = getippt.map(w => punkte(frage, w));
      return { frage, summe: p.includes(0) ? 0 : p.reduce((a, b) => a + b) };
    })
    .filter(t => t.summe)
    .sort((a, b) => b.summe - a.summe)
    .map(t => t.frage);
}
