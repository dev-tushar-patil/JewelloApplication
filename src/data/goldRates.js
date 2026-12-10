/**
 * Demo metal rates (INR per gram). These are illustrative values for the client demo,
 * NOT live market prices. Edit them here and the ticker, rate sheet and Digital Gold
 * screens all update.
 */

// Platinum is a placeholder demo value. Change it freely.
export const PLATINUM_DEMO_RATE = 4800;

export const RATES_UPDATED = 'Today, 10:30 AM';

export const metalRates = [
  { id: 'k24', metal: 'gold', label: '24K Gold', short: '24K', rate: 12000, purity: '99.9%', category: 'Pure Gold', note: 'Coins, bars & digital gold' },
  { id: 'k22', metal: 'gold', label: '22K Gold', short: '22K', rate: 11000, purity: '91.6%', category: 'Jewellery Gold', note: 'Traditional & bridal jewellery' },
  { id: 'k18', metal: 'rose', label: '18K Gold', short: '18K', rate: 10000, purity: '75%', category: 'Diamond Jewellery Gold', note: 'Diamond & gemstone settings' },
  { id: 'silver', metal: 'silver', label: 'Silver', short: 'Silver', rate: 300, purity: '99.9%', category: 'Pure Silver', note: 'Coins, articles & anklets' },
  { id: 'platinum', metal: 'platinum', label: 'Platinum', short: 'Platinum', rate: PLATINUM_DEMO_RATE, purity: '95%', category: 'Precious Metal', note: 'Bands & solitaire mounts' },
];

/** Rates shown in the scrolling ticker (spec: 24K, 22K, 18K and Silver). */
export const tickerRates = metalRates.filter((m) => ['k24', 'k22', 'k18', 'silver'].includes(m.id));

const byId = Object.fromEntries(metalRates.map((m) => [m.id, m.rate]));

/** Convenience object used by the Digital Gold screens. */
export const goldRates = {
  updated: RATES_UPDATED,
  k24: byId.k24,
  k22: byId.k22,
  k18: byId.k18,
  silver: byId.silver,
  platinum: byId.platinum,
  change24: +0.8,
};
