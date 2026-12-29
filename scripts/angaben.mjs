/** Die Angaben, die sich ändern: Adresse der Website, Store-Links, Anbieter. */
export const APP_NAME = 'HourNote';

/** Adresse der Website, mit / am Ende. */
export const ADRESSE = 'https://sanusconsultservice-source.github.io/hournote-web/';

/** Mit Link erscheint das Abzeichen des Stores. Solange der Link zu Apple fehlt, sagt die Startseite, dass es HourNote für iPhone und iPad noch nicht gibt. */
export const STORES = { apple: '', google: 'https://play.google.com/store/apps/details?id=de.sanusconsult.timesheet' };

/** Sprachen der App, wie sie in den Stores liegt. Alle anderen Seiten sagen dazu, dass die App ihre Sprache noch nicht kann, und zeigen englische Bilder. */
export const APP_SPRACHEN = ['de', 'en', 'es', 'fr', 'pt', 'ru', 'zh', 'ja', 'hi', 'ar'];

/** Dieselben Daten wie in der App (stundenzettel: src/inhalt/anbieter.ts). */
export const ANBIETER = {
  firma: 'Sanus Consult',
  inhaber: 'Jan-Lukas Maushagen',
  strasse: 'Schützenstraße 36',
  ort: '56068 Koblenz',
  telefon: '+49 6471 3201023',
  email: 'sanusconsultservice@gmail.com',
  ustId: 'DE456204259',
};
