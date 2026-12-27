# Sprachhelfer

Übersetzungshilfe für kurze Gespräche am Schalter. Auf der einen Seite wird eine deutsche Standardfrage eingetippt oder angetippt. Das Gegenüber liest (und hört) sie in seiner Sprache und tippt die Antwort an, die dann auf Deutsch erscheint. Das Gerät bleibt dabei auf dem Schalter liegen.

- **Geteilter Bildschirm:** beide Seiten gleichzeitig, die Gastseite steht auf dem Kopf, damit das Gegenüber sie lesen kann.
- **Hin und her wechseln:** immer eine Seite im Vollbild, nach der Antwort springt die App von selbst zurück.
- **Zusammenfassung:** zeigt am Ende alle gestellten Fragen mit den Antworten auf Deutsch, bis „Neuer Reisender“ sie löscht.
- **Sprachen:** Arabisch, Türkisch, Russisch, Ukrainisch, Persisch, Albanisch, Serbisch.
- **Offline:** nach dem ersten Öffnen läuft die App ohne Internet und lässt sich auf dem Startbildschirm installieren.
- **Datenschutz:** Antworten bleiben im Arbeitsspeicher und werden weder gespeichert noch übertragen. Es gibt keine Datenbank und kein Tracking.

> Prototyp, kein amtliches Produkt. Die Übersetzungen müssen vor dem Einsatz von Muttersprachlern geprüft werden. Ersetzt bei Belehrung oder Vernehmung keinen Dolmetscher.

## Veröffentlichen

Die App läuft auf GitHub Pages: https://robinmaros.github.io/Sprachhelfer/

Jeder Push auf `main` wird getestet und danach automatisch veröffentlicht (`.github/workflows/pages.yml`). Voraussetzung ist unter **Settings → Pages** die Quelle „GitHub Actions“.

## Entwickeln

Kein Build-Schritt, keine Abhängigkeiten. `npm start` startet die App lokal, `npm test` prüft Übersetzungen und Suche.

| Was | Wo |
| --- | --- |
| Fragen, Antworten, Suchwörter (Deutsch) | `public/js/katalog.js` |
| Übersetzungen, eine Datei pro Sprache | `public/js/sprachen/` |
| Suche | `public/js/suche.js` |
| Oberfläche | `public/js/app.js`, `public/styles.css` |

**Neue Frage:** in `katalog.js` eintragen und unter dem gleichen Schlüssel in jeder Sprachdatei übersetzen.
**Neue Sprache:** eine vorhandene Sprachdatei kopieren, übersetzen, in `sprachen/index.js` und in `sw.js` eintragen. `npm test` meldet, was fehlt.
