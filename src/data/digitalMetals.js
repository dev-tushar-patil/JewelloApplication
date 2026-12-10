/**
 * Digital Gold & Digital Silver — DEMO data only.
 * Rates come from goldRates.js; balances and price history are illustrative mock values.
 * No real transactions, holdings or market data are involved.
 */
import { goldRates } from './goldRates';

const GST = 0.03;        // shown on buy price
const SELL_SPREAD = 0.97; // demo buy/sell spread

function buildMetal(base) {
  return {
    ...base,
    buyRate: Math.round(base.rate * (1 + GST)),
    sellRate: Math.round(base.rate * SELL_SPREAD),
    gst: GST,
  };
}

export const digitalMetals = {
  gold: buildMetal({
    id: 'gold',
    name: 'Digital Gold',
    short: 'Gold',
    route: '/digital-gold',
    purity: '24K · 99.9% pure',
    rate: goldRates.k24,
    change: 0.8,
    holding: 4.286,     // grams (mock)
    decimals: 4,
    presets: [500, 1000, 2500, 5000],
    volatility: 0.006,
    tagline: 'Buy, sell and hold 24K gold from ₹10',
    seed: 7,
  }),
  silver: buildMetal({
    id: 'silver',
    name: 'Digital Silver',
    short: 'Silver',
    route: '/digital-silver',
    purity: '999 Fine · 99.9% pure',
    rate: goldRates.silver,
    change: 1.2,
    holding: 152.4,     // grams (mock)
    decimals: 2,
    presets: [100, 500, 1000, 2500],
    volatility: 0.011,
    tagline: 'Start saving in pure silver from ₹10',
    seed: 19,
  }),
};

export const metalList = [digitalMetals.gold, digitalMetals.silver];

export const trendRanges = [
  { id: '1W', label: '1W', points: 7, stepDays: 1 },
  { id: '1M', label: '1M', points: 30, stepDays: 1 },
  { id: '6M', label: '6M', points: 26, stepDays: 7 },
  { id: '1Y', label: '1Y', points: 52, stepDays: 7 },
];

/** Small deterministic PRNG so the mock chart is stable between renders. */
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Mock price history that ends exactly at today's rate.
 * Built backwards as a gentle random walk with a mild upward drift.
 */
export function priceTrend(metal, rangeId) {
  const range = trendRanges.find((r) => r.id === rangeId) || trendRanges[1];
  const rand = rng(metal.seed * 31 + range.points);
  const vol = metal.volatility * Math.sqrt(range.stepDays);
  const drift = 0.0004 * range.stepDays; // ≈ +15% a year: a gentle, believable uptrend
  const values = [metal.rate];
  for (let i = 1; i < range.points; i += 1) {
    const prev = values[0];
    const step = (rand() - 0.5) * 2 * vol + drift;
    values.unshift(prev / (1 + step));
  }
  const today = new Date();
  return values.map((v, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (range.points - 1 - i) * range.stepDays);
    return { date: d, value: Math.round(v * 100) / 100 };
  });
}
