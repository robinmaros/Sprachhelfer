# Sprachhelfer

Übersetzungshilfe für kurze Gespräche am Schalter. Auf der einen Seite wird eine deutsche Standardfrage eingetippt oder angetippt. Das Gegenüber liest (und hört) sie in seiner Sprache und tippt die Antwort an, die dann auf Deutsch erscheint. Das Gerät bleibt dabei auf dem Schalter liegen.

- **Geteilter Bildschirm:** beide Seiten gleichzeitig, die Gastseite steht auf dem Kopf, damit das Gegenüber sie lesen kann.
- **Hin und her wechseln:** immer eine Seite im Vollbild, nach der Antwort springt die App von selbst zurück.
- **Sprachen:** Arabisch, Türkisch, Russisch, Ukrainisch, Persisch, Albanisch, Serbisch.
- **Offline:** nach dem ersten Öffnen läuft die App ohne Internet und lässt sich auf dem Startbildschirm installieren.
- **Datenschutz:** Antworten bleiben im Arbeitsspeicher und werden weder gespeichert noch übertragen. Es gibt keine Datenbank und kein Tracking.

> Prototyp, kein amtliches Produkt. Die Übersetzungen müssen vor dem Einsatz von Muttersprachlern geprüft werden. Ersetzt bei Belehrung oder Vernehmung keinen Dolmetscher.

## Mit Firebase veröffentlichen (einmalig)

1. In der [Firebase Console](https://console.firebase.google.com) ein Projekt anlegen und unter **Hosting** auf „Jetzt starten“ gehen. Der kostenlose Spark-Tarif reicht.
2. In der [Google Cloud Console](https://console.cloud.google.com/iam-admin/serviceaccounts) das gleiche Projekt wählen und ein Dienstkonto anlegen, mit den Rollen **Firebase Hosting Admin**, **Service Usage Consumer** und **API Keys Viewer**.
3. Beim Dienstkonto unter „Schlüssel“ einen JSON-Schlüssel erstellen und herunterladen.
4. In GitHub unter **Settings → Secrets and variables → Actions**:
   - **Secret** `FIREBASE_SERVICE_ACCOUNT`: der komplette Inhalt der JSON-Datei
   - **Variable** `FIREBASE_PROJECT_ID`: die Projekt-ID aus Firebase
5. Unter **Actions** den letzten Lauf von „Test und Deploy“ neu starten. Danach ist die App unter `https://<projekt-id>.web.app` erreichbar.

Ab dann wird jeder Push auf `main` getestet und veröffentlicht. Der JSON-Schlüssel ist ein Passwort: nie ins Repository legen oder verschicken.

## Entwickeln

Kein Build-Schritt, keine Abhängigkeiten. `npm start` startet die App lokal (Firebase-Emulator), `npm test` prüft Übersetzungen und Suche.

| Was | Wo |
| --- | --- |
| Fragen, Antworten, Suchwörter (Deutsch) | `public/js/katalog.js` |
| Übersetzungen, eine Datei pro Sprache | `public/js/sprachen/` |
| Suche | `public/js/suche.js` |
| Oberfläche | `public/js/app.js`, `public/styles.css` |

**Neue Frage:** in `katalog.js` eintragen und unter dem gleichen Schlüssel in jeder Sprachdatei übersetzen.
**Neue Sprache:** eine vorhandene Sprachdatei kopieren, übersetzen, in `sprachen/index.js` und in `sw.js` eintragen. `npm test` meldet, was fehlt.
