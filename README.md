# Website von HourNote

Startseite, Support, Datenschutz und Impressum in den zehn Sprachen der App. Deutsch liegt im Hauptordner, jede andere Sprache in ihrem Ordner. Reines HTML, keine Pakete, keine Skripte im Browser, nichts von fremden Servern.

**Ändern:** Text in `scripts/texte/<sprache>.json` (alle zehn Dateien haben dieselben Schlüssel), danach `node scripts/bauen.mjs`. Die HTML-Seiten entstehen daraus und werden nicht von Hand geändert.

**Store-Links:** in `scripts/angaben.mjs` unter `STORES` eintragen und neu bauen. Dann erscheinen die Abzeichen statt „In Vorbereitung“. Dort stehen auch die Adresse der Website und die Anbieterdaten.

**Rechtstexte:** `recht/<sprache>.json` sind Kopien aus der App (`stundenzettel`, `src/texte/recht/`). Ändern sie sich dort, hier ersetzen und neu bauen. Der Abschnitt über die Website selbst steht in den Texten unter `webDatenschutz` und `webImpressum`.

**Bilder:** `img/screens/` sind Aufnahmen aus der App mit erfundenen Daten, `img/vorschau-*.jpg` erscheint beim Teilen eines Links. Beides hat das Skript `website/bilder.mjs` aus den Projektdateien erzeugt. Die Store-Abzeichen in `img/badges/` sind die offiziellen von Apple und Google und werden nicht verändert.

**Übersetzungen:** von Claude, nicht von Muttersprachlern gelesen. Bei Abweichungen gilt Deutsch.
