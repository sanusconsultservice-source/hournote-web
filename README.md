# Website von HourNote

Startseite, Support, Datenschutz und Impressum in 25 Sprachen. Deutsch liegt im Hauptordner, jede andere Sprache in ihrem Ordner. Reines HTML, keine Pakete, keine Skripte im Browser, nichts von fremden Servern.

**Ändern:** Text in `scripts/texte/<sprache>.json` (alle Dateien haben dieselben Schlüssel, die 15 neueren dazu `nochNicht` und `bilderEnglisch`), danach `node scripts/bauen.mjs`. Die HTML-Seiten entstehen daraus und werden nicht von Hand geändert.

**Sprachen der App:** `APP_SPRACHEN` in `scripts/angaben.mjs` nennt die Sprachen der App-Version, die in den Stores liegt. Alle anderen Seiten sagen, dass es die App in ihrer Sprache noch nicht gibt, und zeigen englische Bilder und Knopfnamen. Sobald das Update mit den neuen Sprachen in den Stores ist:

1. Kürzel in `APP_SPRACHEN` ergänzen. Die übersetzten Knopfnamen stehen schon in `scripts/knoepfe.json` (Platzhalter `{e}` bis `{r}` in den Fragen), vorher mit der App vergleichen.
2. App-Bilder je Sprache nach `img/screens/` legen und die Vorschaubilder neu erzeugen.
3. In allen 25 Texten die Antwort auf die letzte Frage (Sprachen der App) ändern.

**Store-Links:** in `scripts/angaben.mjs` unter `STORES` eintragen und neu bauen. Dann erscheint das Abzeichen. Google Play ist seit dem 29.12.2026 eingetragen. Sobald auch der Link zu Apple drin ist, verschwindet der Hinweis zu iPhone und iPad von selbst. Dort stehen auch die Adresse der Website und die Anbieterdaten.

**Rechtstexte:** `recht/<sprache>.json` sind Kopien aus der App (`stundenzettel`, `src/texte/recht/`). Ändern sie sich dort, hier ersetzen und neu bauen. Der Abschnitt über die Website selbst steht in den Texten unter `webDatenschutz` und `webImpressum`.

**Bilder:** `img/screens/` sind Aufnahmen aus der App mit erfundenen Daten, `img/vorschau-*.jpg` erscheint beim Teilen eines Links. Die Skripte dafür liegen in den Projektdateien unter `website/`: `bilder.mjs` und `vorschau.mjs`. Die Store-Abzeichen in `img/badges/` sind die offiziellen von Apple und Google und werden nicht verändert.

**Übersetzungen:** von Claude, nicht von Muttersprachlern gelesen. Bei Abweichungen gilt Deutsch.
