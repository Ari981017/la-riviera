/**
 * Dati del caseificio e dello spaccio usati in più punti del sito
 * (pagina Spaccio, piè di pagina, avvisi senza JavaScript, privacy).
 * Da completare: i valori tra [ ] sono segnaposto e il sito li nasconde dove può;
 * i link "#" vanno sostituiti.
 */
const indirizzo = { via: 'Via Boschiera, 1', comune: 'Piazzola sul Brenta' };

/** true se il valore è ancora un segnaposto tra [ ] */
export const daCompletare = (v: string) => v.trim().startsWith('[');

const mappa = (i: { via: string; comune: string }) =>
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${i.via}, ${i.comune}`);

export const sito = {
  ragioneSociale: 'La Riviera Soc. Agr.',
  piva: '04720050287',
  /** sede legale (privacy, piè di pagina) */
  indirizzo,
  telefono: '[Telefono]',
  email: 'larivierasoc.agr@gmail.com',
  instagram: '#',
  privacy: '/privacy',

  spaccio: {
    /** false finché lo spaccio non apre: la pagina dice "Apertura in arrivo" e non mostra gli orari */
    aperto: false,
    /** se lo spaccio non è alla sede, cambiare qui */
    indirizzo,
    /** una riga per fascia, es. { giorni: 'Martedì – Sabato', ore: '8:30 – 12:30 · 15:30 – 19:00' } */
    orari: [{ giorni: '[Giorni]', ore: '[Orari]' }],
    /** "Come arrivare": apre l'indirizzo dello spaccio in Google Maps */
    mappa: mappa(indirizzo),
  },
};
