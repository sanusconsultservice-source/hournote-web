# Website von HourNote

Startseite, Support, Datenschutz und Impressum auf Deutsch und Englisch. Reines HTML, keine Pakete, keine Skripte im Browser, nichts von fremden Servern.

**Ändern:** Text in `scripts/texte.mjs`, danach `node scripts/bauen.mjs`. Die HTML-Seiten entstehen daraus und werden nicht von Hand geändert.

**Store-Links:** in `scripts/angaben.mjs` unter `STORES` eintragen und neu bauen. Dann erscheinen die Abzeichen statt „In Vorbereitung“. Dort stehen auch die Adresse der Website und die Anbieterdaten.

**Rechtstexte:** `recht/de.json` und `recht/en.json` sind Kopien aus der App (`stundenzettel`, `src/texte/recht/`). Ändern sie sich dort, hier ersetzen und neu bauen. Der Abschnitt über die Website selbst steht in `scripts/texte.mjs`.

**Bilder:** `img/screens/` sind Aufnahmen aus der App mit erfundenen Daten. Die Store-Abzeichen in `img/badges/` sind die offiziellen von Apple und Google und werden nicht verändert.
