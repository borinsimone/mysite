// Draft amounts for layout review only. Confirm prices, scope and tax treatment before merging.
export const starterPrice = '600 €';
export const draftNotice = 'Listino in bozza · importi dimostrativi';
export const webOffers = [
  {
    title: 'Sito vetrina',
    price: starterPrice,
    label: 'La tua presenza online',
    description: 'Per presentare la tua attività e ricevere richieste.',
    included: ['Fino a 4 pagine', 'Layout per mobile e desktop', 'Modulo contatti e SEO di base'],
    scope: 'Testi e immagini forniti da te. Funzioni aggiuntive escluse.',
  },
  {
    title: 'Landing page',
    price: '600 €',
    label: 'Un obiettivo preciso',
    description: 'Una pagina dedicata a un servizio, prodotto o campagna.',
    included: [
      'Una pagina su misura',
      'Inviti all’azione e modulo contatti',
      'Layout responsive e SEO di base',
    ],
    scope: 'Campagne pubblicitarie e scrittura dei contenuti escluse.',
  },
  {
    title: 'Sito con database',
    price: '1.500 €',
    label: 'Dati e area riservata',
    description: 'Per raccogliere e gestire informazioni online.',
    included: [
      'Accesso utenti',
      'Un archivio principale, ad esempio clienti o prodotti',
      'Inserimento, consultazione e modifica dati',
    ],
    scope: 'Ruoli complessi, pagamenti e integrazioni da valutare separatamente.',
  },
  {
    title: 'CRM / gestionale',
    price: '3.000 €',
    label: 'Il lavoro, organizzato',
    description: 'Una prima versione per gestire clienti e attività.',
    included: [
      'Gestione clienti e attività',
      'Dashboard operativa',
      'Flusso di lavoro definito insieme',
    ],
    scope: 'Migrazioni, report avanzati e collegamenti ad altri sistemi esclusi dalla base.',
  },
  {
    title: 'Software su misura',
    price: '5.000 €',
    label: 'Un progetto dedicato',
    description: 'Per processi e funzionalità che richiedono una soluzione specifica.',
    included: [
      'Analisi del flusso principale',
      'Prima versione con funzioni concordate',
      'Interfaccia e sviluppo su misura',
    ],
    scope:
      'È un budget di ingresso, non il prezzo di qualsiasi software. Perimetro e fasi da definire.',
  },
];
export const recurringCosts = [
  {
    title: 'Dominio',
    price: '20 € / anno',
    text: 'Esempio di rinnovo annuale. Intestato a te; costo variabile per estensione e fornitore.',
  },
  {
    title: 'Hosting',
    price: '120 € / anno',
    text: 'Esempio per un sito vetrina. Database, gestionali e servizi cloud richiedono una stima dedicata.',
  },
  {
    title: 'Manutenzione',
    price: '39 € / mese',
    text: 'Piano facoltativo da concordare: aggiornamenti e controlli. Nuove funzionalità escluse.',
  },
  {
    title: 'Modifiche extra',
    price: '40 € / ora',
    text: 'Interventi successivi al perimetro iniziale, sempre concordati prima di iniziare.',
  },
];
export const nfcOffers = {
  'Recensioni Google': {
    price: '39 €',
    scope: '1 tessera con grafica base e link alla tua pagina Google.',
  },
  'Social media': {
    price: '39 €',
    scope: '1 tessera con grafica base e link a un profilo esistente.',
  },
  'Menu o listino': {
    price: '59 €',
    scope: '1 tessera con grafica base e collegamento al tuo menu online.',
  },
  'Biglietto da visita': {
    price: '69 €',
    scope: '1 tessera con grafica base e collegamento ai tuoi contatti online.',
  },
} as const;
