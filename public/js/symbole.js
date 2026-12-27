const PFADE = {
  sonne: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  gruppe: '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M2 20c0-4 2.5-7 6-7s6 3 6 7M15 14c4-.6 7 1.5 7 6"/>',
  person: '<circle cx="12" cy="7" r="3.5"/><path d="M5 21c0-5 3-8 7-8s7 3 7 8"/>',
  koffer: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V5h8v3M3 13h18"/>',
  buch: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>',
  werkzeug: '<path d="M14 6a4 4 0 0 0 5 5l-9 9a2.5 2.5 0 0 1-4-4l9-9zM14 6l3-3 4 4-2 4"/>',
  medizin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/>',
  flug: '<path d="m3 13 18-8-6 16-3-7zM12 14l9-9"/>',
  punkte: '<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="4"/>',
  bett: '<path d="M3 5v15M3 16h18v4M21 16v-3a3 3 0 0 0-3-3h-8v6"/><circle cx="6.5" cy="12" r="1.5"/>',
  haus: '<path d="m3 11 9-8 9 8M6 9v11h12V9"/>',
  ja: '<path d="m4 13 5 5L20 6"/>',
  nein: '<path d="M5 5l14 14M19 5 5 19"/>',
  handy: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  schein: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
  karte: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  ton: '<path d="M4 9v6h4l5 4V5L8 9zM16 9c1.5 2 1.5 4 0 6M19 6c3 4 3 8 0 12"/>',
};
export const SYMBOLE = Object.keys(PFADE);
export const symbol = name => `<svg viewBox="0 0 24 24" aria-hidden="true">${PFADE[name]}</svg>`;
