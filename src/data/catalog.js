// Constants, price helpers and the drawing details of the TP2 shirts.
// The products themselves (name, price, stock...) now come from the API.

export const CATEGORIES = ['All', 'Clubs', 'National teams', 'Retro', 'Favorites'];
export const SIZES = ['S', 'M', 'L', 'XL'];
export const FREE_DELIVERY_FROM = 20000;

export const LEAGUES = [
  'Algeria',
  'Premier League',
  'La Liga',
  'Serie A',
  'Bundesliga',
  'Ligue 1',
  'Other leagues',
  'Africa',
  'Europe',
  'South America',
];

export const formatPrice = (n) =>
  `${n.toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g, ' ')} DA`;

export const discountOf = (p) =>
  p.oldPrice > p.price ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;