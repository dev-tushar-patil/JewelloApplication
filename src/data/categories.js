import { img } from './images';

export const categories = [
  { id: 'necklaces', name: 'Necklaces', image: img.necklaceTemple },
  { id: 'rings', name: 'Rings', image: img.ringStack },
  { id: 'earrings', name: 'Earrings', image: img.earringHoop },
  { id: 'bangles', name: 'Bangles', image: img.bangleRose },
  { id: 'bracelets', name: 'Bracelets', image: img.braceletChain },
  { id: 'mangalsutra', name: 'Mangalsutra', image: img.chainLayered },
];

export const occasions = [
  { id: 'wedding', name: 'Wedding', note: 'Bridal heirlooms', image: img.necklaceTemple },
  { id: 'engagement', name: 'Engagement', note: 'Rings to remember', image: img.ringBands },
  { id: 'festival', name: 'Festival', note: 'Celebrate in gold', image: img.ringRuby },
  { id: 'daily', name: 'Daily Wear', note: 'Light & lovely', image: img.lifestylePendant },
];

export const goldRates = {
  updated: 'Today, 10:30 AM',
  k24: 6340,
  k22: 5810,
  k18: 4755,
  silver: 92,
  change24: +0.8,
};
