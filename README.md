# Website von HourNote

Startseite, Support, Datenschutz, Impressum und AGB in 45 Sprachen. Deutsch liegt im Hauptordner, jede andere Sprache in ihrem Ordner. Reines HTML, keine Pakete, keine Skripte im Browser, nichts von fremden Servern.

**Ändern:** Text in `scripts/texte/<sprache>.json` (alle Dateien haben dieselben Schlüssel), danach `node scripts/bauen.mjs`. Die HTML-Seiten entstehen daraus und werden nicht von Hand geändert.

**Store-Links:** in `scripts/angaben.mjs` unter `STORES` eintragen und neu bauen. Dann erscheint das Abzeichen. Google Play ist seit dem 29.12.2026 eingetragen. Sobald auch der Link zu Apple drin ist, verschwindet der Hinweis zu iPhone und iPad von selbst. Dort stehen auch die Adresse der Website und die Anbieterdaten.

**Rechtstexte:** `recht/<sprache>.json` sind Kopien aus der App (`stundenzettel`, `src/texte/recht/`). Ändern sie sich dort, hier ersetzen und neu bauen. Die Namen der Knöpfe, auf die die AGB verweisen, stehen in `scripts/knoepfe.json`. Der Abschnitt über die Website selbst steht in den Texten unter `webDatenschutz` und `webImpressum`.

**Bilder:** `img/screens/` sind Aufnahmen aus der App mit erfundenen Daten, `img/vorschau-*.jpg` erscheint beim Teilen eines Links. Beide entstehen im Repo der App (`stundenzettel`), nach `npm run build`: `node scripts/store-bilder/aufnehmen.mjs <hier>/img de,en website`, danach `node scripts/store-bilder/teilen.mjs <hier> de,en`. Die Store-Abzeichen in `img/badges/` sind die offiziellen von Apple und Google und werden nicht verändert.

**Übersetzungen:** von Claude, nicht von Muttersprachlern gelesen. Bei Abweichungen gilt Deutsch.
