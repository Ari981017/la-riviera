/**
 * Dati dello spaccio usati in più punti del sito (piè di pagina, avvisi senza JavaScript, privacy).
 * Da completare: i valori tra [ ] sono segnaposto, i link "#" vanno sostituiti.
 */
const indirizzo = { via: 'Via Boschiera, 1', comune: 'Piazzola sul Brenta' };

export const sito = {
  ragioneSociale: 'La Riviera Soc. Agr.',
  piva: '04720050287',
  indirizzo,
  orari: { giorni: '[Giorni]', ore: '[Orari]' },
  telefono: '[Telefono]',
  email: 'larivierasoc.agr@gmail.com',
  instagram: '#',
  // "Come arrivare": apre l'indirizzo in Google Maps
  mappa: 'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(`${indirizzo.via}, ${indirizzo.comune}`),
  privacy: '/privacy',
};
