import { SHIRT_STYLES } from './shirtStyles';

// Used for products created from the app, which have no TP2 drawing details.
const DEFAULT_STYLE = {
  number: 10,
  pattern: 'solid',
  colors: { primary: '#f4f6ee', secondary: '#0f5330', accent: '#c9f31d' },
};

// Turns a product received from the API into the shape the TP2 components expect.
export function toShirt(p) {
  const style = SHIRT_STYLES[p.imageUrl] || {
    ...DEFAULT_STYLE,
    type: p.category === 'National teams' ? 'National' : 'Club',
  };
  return {
    ...p,
    ...style,
    // MongoDB stores "Algeria Home 26/27"; the cards show kit and season separately
    fullName: p.name,
    name: p.name.replace(` ${p.kit} ${p.season}`, ''),
    image: p.imageUrl,
    // "Retro" is decided by the category, so editing the category keeps the card correct
    kit: p.category === 'Retro' ? 'Retro' : p.kit && p.kit !== 'Retro' ? p.kit : 'Home',
    type:
      p.category === 'Clubs' ? 'Club' : p.category === 'National teams' ? 'National' : style.type,
    season: p.season || '',
    league: p.league || 'Other leagues',
    country: p.country || '',
  };
}
