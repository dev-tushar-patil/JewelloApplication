import { img } from './images';

export const banners = [
  {
    id: 'timeless',
    title: 'Timeless Jewellery for every occasion',
    text: 'Explore exclusive collections, savings schemes and more.',
    cta: 'Explore Now',
    to: '/catalogue',
    image: img.ringPink,
  },
  {
    id: 'bridal',
    title: 'The Bridal Edit, crafted in 22K gold',
    text: 'Temple necklaces and heirloom sets for your big day.',
    cta: 'Shop Bridal',
    to: '/catalogue?cat=necklaces',
    image: img.necklaceTemple,
  },
  {
    id: 'diamond',
    title: 'Flat 20% off on diamond making charges',
    text: 'Certified solitaires and everyday sparkle. Limited period.',
    cta: 'View Offer',
    to: '/catalogue?cat=rings',
    image: img.ringStack,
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
    image: img.braceletChain,
  },
  {
    id: 'o2',
    tag: 'Diamond',
    title: 'Flat ₹5,000 off',
    text: 'on orders above ₹50,000',
    code: 'SPARKLE5',
    tone: 'lilac',
    image: img.braceletDiamond,
  },
  {
    id: 'o3',
    tag: 'Saving Scheme',
    title: '1 month free',
    text: 'on the 12 month plan',
    code: 'SAVE12',
    tone: 'rose',
    image: img.earringSapphire,
  },
];
