import { aes } from './aestheticImages';

/** Homepage slider — editorial product photography on soft, light backgrounds. */
export const banners = [
  {
    id: 'timeless',
    eyebrow: 'The Everyday Edit',
    title: 'Timeless Jewellery for every occasion',
    text: 'Explore exclusive collections, savings schemes and more.',
    cta: 'Explore Now',
    to: '/catalogue',
    image: aes.bHeartNecklace,
  },
  {
    id: 'solitaire',
    eyebrow: 'Diamond Atelier',
    title: 'Solitaires, softly brilliant',
    text: 'Certified diamonds in platinum and white gold.',
    cta: 'Discover Rings',
    to: '/catalogue?cat=rings',
    image: aes.bDiamondRings,
  },
  {
    id: 'earrings',
    eyebrow: 'New Season',
    title: 'Sculpted gold earrings',
    text: 'Polished forms designed to be worn every day.',
    cta: 'Shop Earrings',
    to: '/catalogue?cat=earrings',
    image: aes.bGoldEarring,
  },
  {
    id: 'bracelet',
    eyebrow: 'Up to 20% off making',
    title: 'Fine chains & bracelets',
    text: 'Woven, twisted and featherlight — in 22K gold.',
    cta: 'View Offer',
    to: '/catalogue?cat=bracelets',
    image: aes.bTwistBracelet,
  },
];

export const offers = [
  {
    id: 'o1',
    tag: 'Gold Jewellery',
    title: 'Up to 25% off',
    text: 'on making charges',
    code: 'GOLD25',
    tone: 'plum',
    image: aes.mBanglesWhite,
  },
  {
    id: 'o2',
    tag: 'Diamond',
    title: 'Flat ₹5,000 off',
    text: 'on orders above ₹50,000',
    code: 'SPARKLE5',
    tone: 'lilac',
    image: aes.pDiamondBand,
  },
  {
    id: 'o3',
    tag: 'Saving Scheme',
    title: '1 month free',
    text: 'on the 12 month plan',
    code: 'SAVE12',
    tone: 'rose',
    image: aes.heroMinimalSet,
  },
];
