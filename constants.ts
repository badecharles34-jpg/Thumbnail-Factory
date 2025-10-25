
export enum Page {
  Home = 'Accueil',
  Portfolio = 'Portfolio',
  Pricing = 'Tarifs',
  About = 'À Propos',
  Contact = 'Contact',
  Order = 'Commander',
}

export const NAV_ITEMS = [
  { page: Page.Home, path: '#home' },
  { page: Page.Portfolio, path: '#portfolio' },
  { page: Page.Pricing, path: '#pricing' },
  { page: Page.About, path: '#about' },
  { page: Page.Contact, path: '#contact' },
];

export const PRICING_PACKS = [
    {
      title: 'Pack Découverte',
      price: '25€',
      thumbnails: 1,
      features: ['1 miniature personnalisée', 'Qualité HD', 'Livraison en 48h', '1 révision incluse'],
      isFeatured: false,
      type: 'pack'
    },
    {
      title: 'Pack Créateur',
      price: '115€',
      thumbnails: 5,
      features: ['5 miniatures personnalisées', 'Qualité 4K', 'Livraison prioritaire', '2 révisions par miniature', 'Fichiers source (PSD)'],
      isFeatured: true,
      type: 'pack'
    },
    {
      title: 'Pack Pro',
      price: '250€',
      thumbnails: 12,
      features: ['12 miniatures personnalisées', 'Tout du Pack Créateur', 'Analyse de performance', 'Support dédié'],
      isFeatured: false,
      type: 'pack'
    },
     {
      title: 'Abonnement Premium',
      price: '300€/mois',
      thumbnails: 15,
      features: ['Jusqu\'à 15 miniatures/mois', 'Livraison ultra-rapide (24h)', 'Révisions illimitées', 'Consultation stratégique', 'Accès exclusif à des templates'],
      isFeatured: false,
      type: 'subscription'
    },
];
