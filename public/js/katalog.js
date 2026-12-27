// Fragen und Antworten auf Deutsch. Die Übersetzungen stehen unter den
// gleichen Schlüsseln in js/sprachen/*.js.

export const GRUPPEN = [
  ['fragen', 'Fragen'],
  ['zeigen', 'Bitte zeigen Sie mir …'],
  ['hinweise', 'Hinweise'],
];

// Antwort-Schlüssel -> deutscher Text und Symbol
export const ANTWORTEN = {
  urlaub: { de: 'Urlaub', icon: 'sonne' },
  besuch: { de: 'Besuch Familie/Freunde', icon: 'gruppe' },
  geschaeft: { de: 'Geschäftsreise', icon: 'koffer' },
  studium: { de: 'Studium', icon: 'buch' },
  arbeit: { de: 'Arbeit', icon: 'werkzeug' },
  medizin: { de: 'Medizinische Behandlung', icon: 'medizin' },
  transit: { de: 'Durchreise', icon: 'flug' },
  anderes: { de: 'Etwas anderes', icon: 'punkte' },
  hotel: { de: 'Hotelbuchung', icon: 'bett' },
  familie: { de: 'Bei der Familie', icon: 'haus' },
  freunde: { de: 'Bei Freunden', icon: 'gruppe' },
  nichts: { de: 'Noch keine Unterkunft', icon: 'nein' },
  ja: { de: 'Ja', icon: 'ja' },
  nein: { de: 'Nein', icon: 'nein' },
  allein: { de: 'Allein', icon: 'person' },
  mitfamilie: { de: 'Mit Familie', icon: 'gruppe' },
  mitgruppe: { de: 'Mit Freunden/Gruppe', icon: 'gruppe' },
  hier: { de: 'Zeigt es vor', icon: 'ja' },
  handy: { de: 'Hat es auf dem Handy', icon: 'handy' },
  karte: { de: 'Kreditkarte', icon: 'karte' },
  nurbar: { de: 'Hat nur Bargeld', icon: 'schein' },
  nurkarte: { de: 'Hat nur Karte', icon: 'karte' },
  fehlt: { de: 'Hat es nicht', icon: 'nein' },
  klar: { de: 'Verstanden', icon: 'ja' },
};

// Einheiten für Zahlenantworten. "text" wird nicht übersetzt (Währungskürzel).
export const EINHEITEN = {
  dauer: [
    { id: 'tage', de: 'Tage', einzahl: 'Tag' },
    { id: 'wochen', de: 'Wochen', einzahl: 'Woche' },
    { id: 'monate', de: 'Monate', einzahl: 'Monat' },
  ],
  geld: [
    { text: 'EUR €' }, { text: 'USD $' }, { text: 'TRY ₺' }, { text: 'RUB ₽' }, { text: 'UAH ₴' },
    { id: 'andere', de: 'andere Währung' },
  ],
};

const JA_NEIN = ['ja', 'nein'];
const VORZEIGEN = ['hier', 'fehlt'];
const VORZEIGEN_HANDY = ['hier', 'handy', 'fehlt'];

// antwort: Liste von Antwort-Schlüsseln, 'zahl' oder 'datum'
// zusatz: Antwort-Schlüssel, der bei 'zahl' allein oder zusätzlich zum Betrag gewählt werden kann
// suche: zusätzliche Wörter, unter denen die Frage gefunden wird
export const FRAGEN = [
  { id: 'zweck', gruppe: 'fragen', taste: 'Grund der Reise', de: 'Was ist der Grund für Ihre Reise?', antwort: ['urlaub', 'besuch', 'geschaeft', 'studium', 'arbeit', 'medizin', 'transit', 'anderes'], suche: 'warum weshalb wieso zweck reisezweck urlaub besuch arbeit' },
  { id: 'dauer', gruppe: 'fragen', taste: 'Wie lange bleiben?', de: 'Wie lange möchten Sie bleiben?', antwort: 'zahl', suche: 'dauer aufenthalt tage wochen monate zeit' },
  { id: 'geld', gruppe: 'fragen', taste: 'Wie viel Geld dabei?', de: 'Wie viel Geld haben Sie dabei?', antwort: 'zahl', zusatz: 'karte', suche: 'bargeld euro mittel finanzen währung' },
  { id: 'unterkunft', gruppe: 'fragen', taste: 'Hotel oder Familie?', de: 'Haben Sie eine Hotelbuchung oder übernachten Sie bei der Familie?', antwort: ['hotel', 'familie', 'freunde', 'nichts'], suche: 'wo unterkunft schlafen wohnen adresse' },
  { id: 'rueckflug', gruppe: 'fragen', taste: 'Rückflugticket?', de: 'Haben Sie ein Rückflugticket?', antwort: JA_NEIN, suche: 'rückreise flugticket heimflug' },
  { id: 'versicherung', gruppe: 'fragen', taste: 'Kranken\u00ADversicherung?', de: 'Haben Sie eine Reisekrankenversicherung?', antwort: JA_NEIN, suche: 'kv krankenkasse police' },
  { id: 'rueckreise', gruppe: 'fragen', taste: 'Datum der Rückreise', de: 'Wann reisen Sie zurück?', antwort: 'datum', suche: 'rückflug abreise ausreise tag' },
  { id: 'allein', gruppe: 'fragen', taste: 'Allein unterwegs?', de: 'Reisen Sie allein?', antwort: ['allein', 'mitfamilie', 'mitgruppe'], suche: 'begleitung wer mit alleine gruppe' },

  { id: 'z_pass', gruppe: 'zeigen', taste: 'Reisepass', de: 'Bitte zeigen Sie mir Ihren Reisepass.', antwort: VORZEIGEN, suche: 'ausweis dokument papiere' },
  { id: 'z_visum', gruppe: 'zeigen', taste: 'Visum / Aufenthaltstitel', de: 'Bitte zeigen Sie mir Ihr Visum oder Ihren Aufenthaltstitel.', antwort: VORZEIGEN, suche: 'visa aufenthaltserlaubnis dokument papiere' },
  { id: 'z_hotel', gruppe: 'zeigen', taste: 'Hotelbuchung', de: 'Bitte zeigen Sie mir Ihre Hotelbuchung.', antwort: VORZEIGEN_HANDY, suche: 'reservierung unterkunft' },
  { id: 'z_ticket', gruppe: 'zeigen', taste: 'Rückflugticket', de: 'Bitte zeigen Sie mir Ihr Rückflugticket.', antwort: VORZEIGEN_HANDY, suche: 'flugticket bordkarte' },
  { id: 'z_geld', gruppe: 'zeigen', taste: 'Bargeld / Kreditkarten', de: 'Bitte zeigen Sie mir Ihr Bargeld und Ihre Kreditkarten.', antwort: ['hier', 'nurbar', 'nurkarte', 'fehlt'], suche: 'geldbörse euro geld bankkarte karte ec' },
  { id: 'z_versicherung', gruppe: 'zeigen', taste: 'Kranken\u00ADversicherung', de: 'Bitte zeigen Sie mir den Nachweis Ihrer Reisekrankenversicherung.', antwort: VORZEIGEN_HANDY, suche: 'kv krankenkasse police' },
  { id: 'z_einladung', gruppe: 'zeigen', taste: 'Einladung / Adresse', de: 'Bitte zeigen Sie mir Ihre Einladung oder die Adresse Ihrer Unterkunft.', antwort: VORZEIGEN_HANDY, suche: 'verpflichtungserklärung einladungsschreiben wohnen' },

  { id: 'warten', gruppe: 'hinweise', taste: 'Bitte warten', de: 'Bitte warten Sie einen Moment.', antwort: ['klar'], suche: 'augenblick geduld' },
  { id: 'mitkommen', gruppe: 'hinweise', taste: 'Bitte mitkommen', de: 'Bitte kommen Sie mit mir.', antwort: ['klar'], suche: 'folgen' },
  { id: 'dolmetscher', gruppe: 'hinweise', taste: 'Dolmetscher kommt', de: 'Wir holen einen Dolmetscher.', antwort: ['klar'], suche: 'übersetzer sprachmittler' },
  { id: 'fertig', gruppe: 'hinweise', taste: 'Danke, gute Reise', de: 'Vielen Dank. Sie können weitergehen. Gute Reise!', antwort: ['klar'], suche: 'tschüss fertig weiter wiedersehen' },
];
