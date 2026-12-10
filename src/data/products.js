import { img } from './images';

/** Mock catalogue — prices in INR. */
export const products = [
  { id: 'p1', name: 'Lakshmi Temple Necklace', category: 'necklaces', metal: '22K Gold', weight: '38.4 g', price: 248500, mrp: 262000, image: img.necklaceTemple, tags: ['trending', 'best'], rating: 4.9 },
  { id: 'p2', name: 'Pearl Strand Necklace', category: 'necklaces', metal: '18K Gold', weight: '12.1 g', price: 68900, image: img.necklacePearl, tags: ['new'], rating: 4.7 },
  { id: 'p3', name: 'Aqua Halo Pendant', category: 'necklaces', metal: '18K Gold', weight: '4.6 g', price: 42750, image: img.pendantGem, tags: ['trending'], rating: 4.6 },
  { id: 'p4', name: 'Diamond Heart Pendant', category: 'necklaces', metal: '18K White Gold', weight: '3.2 g', price: 38900, mrp: 42500, image: img.necklaceHeart, tags: ['new', 'best'], rating: 4.8 },
  { id: 'p5', name: 'Cushion Diamond Pendant', category: 'necklaces', metal: 'Platinum', weight: '5.0 g', price: 96400, image: img.pendantDiamond, tags: ['best'], rating: 4.9 },
  { id: 'p6', name: 'Layered Charm Necklace', category: 'necklaces', metal: '18K Gold', weight: '6.8 g', price: 45200, image: img.necklaceLayered, tags: ['new'], rating: 4.5 },
  { id: 'p7', name: 'Classic Solitaire Ring', category: 'rings', metal: '18K White Gold', weight: '3.9 g', price: 124900, image: img.ringSolitaire, tags: ['trending', 'best'], rating: 4.9 },
  { id: 'p8', name: 'Pink Sapphire Halo Ring', category: 'rings', metal: '18K Rose Gold', weight: '4.2 g', price: 72300, mrp: 78000, image: img.ringPink, tags: ['trending'], rating: 4.8 },
  { id: 'p9', name: 'Stacked Diamond Rings', category: 'rings', metal: '18K Gold', weight: '7.5 g', price: 88600, image: img.ringStack, tags: ['new'], rating: 4.6 },
  { id: 'p10', name: 'Eternal Couple Bands', category: 'rings', metal: '22K Gold', weight: '9.8 g', price: 64200, image: img.ringBands, tags: ['best'], rating: 4.8 },
  { id: 'p11', name: 'Gemstone Cocktail Rings', category: 'rings', metal: '18K Gold', weight: '8.1 g', price: 52800, image: img.ringsStone, tags: ['new'], rating: 4.4 },
  { id: 'p12', name: 'Ruby Royale Ring', category: 'rings', metal: '22K Gold', weight: '6.0 g', price: 58400, image: img.ringRuby, tags: ['trending'], rating: 4.7 },
  { id: 'p13', name: 'Sapphire Deco Drops', category: 'earrings', metal: '18K White Gold', weight: '5.4 g', price: 112500, image: img.earringSapphire, tags: ['trending', 'best'], rating: 4.9 },
  { id: 'p14', name: 'Twisted Gold Hoops', category: 'earrings', metal: '22K Gold', weight: '6.2 g', price: 41800, image: img.earringHoop, tags: ['best'], rating: 4.7 },
  { id: 'p15', name: 'Blue Heart Danglers', category: 'earrings', metal: '18K Gold', weight: '2.8 g', price: 18900, image: img.earringBlue, tags: ['new'], rating: 4.5 },
  { id: 'p16', name: 'Everyday Mini Hoops', category: 'earrings', metal: '18K Gold', weight: '2.1 g', price: 14600, image: img.earringModel, tags: ['new', 'trending'], rating: 4.6 },
  { id: 'p17', name: 'Rose Filigree Bangle', category: 'bangles', metal: '18K Rose Gold', weight: '14.3 g', price: 92300, image: img.bangleRose, tags: ['trending'], rating: 4.7 },
  { id: 'p18', name: 'Stacked Kada Set', category: 'bangles', metal: '22K Gold', weight: '24.6 g', price: 158200, image: img.bangleHoops, tags: ['best'], rating: 4.8 },
  { id: 'p19', name: 'Bold Link Bracelet', category: 'bracelets', metal: '22K Gold', weight: '16.9 g', price: 104700, image: img.braceletChain, tags: ['trending', 'new'], rating: 4.8 },
  { id: 'p20', name: 'Diamond Infinity Bracelet', category: 'bracelets', metal: '18K White Gold', weight: '11.2 g', price: 186500, mrp: 199000, image: img.braceletDiamond, tags: ['best'], rating: 4.9 },
  { id: 'p21', name: 'Tennis Line Bracelet', category: 'bracelets', metal: 'Platinum', weight: '9.4 g', price: 142300, image: img.braceletTennis, tags: ['new'], rating: 4.7 },
  { id: 'p22', name: 'Delicate Chain Bracelet', category: 'bracelets', metal: '18K Gold', weight: '2.4 g', price: 16800, image: img.braceletWrist, tags: ['new'], rating: 4.5 },
  { id: 'p23', name: 'Nakshatra Mangalsutra', category: 'mangalsutra', metal: '22K Gold', weight: '8.7 g', price: 57900, image: img.chainLayered, tags: ['best', 'trending'], rating: 4.8 },
  { id: 'p24', name: 'Solitaire Drop Mangalsutra', category: 'mangalsutra', metal: '18K Gold', weight: '5.3 g', price: 48600, image: img.lifestyleChoker, tags: ['new'], rating: 4.6 },
  { id: 'p25', name: 'Petite Pearl Pendant', category: 'necklaces', metal: '18K Gold', weight: '2.6 g', price: 21400, image: img.lifestylePendant, tags: ['trending'], rating: 4.6 },
  { id: 'p26', name: 'Twig Pendant & Ring Set', category: 'necklaces', metal: '18K Gold', weight: '5.9 g', price: 39900, image: img.lifestyleHand, tags: ['new'], rating: 4.5 },
];

export const byTag = (tag) => products.filter((p) => p.tags.includes(tag));
export const findProduct = (id) => products.find((p) => p.id === id);

export const formatINR = (n) =>
  '₹' + Math.round(n).toLocaleString('en-IN');

export const schemes = [
  { id: 's12', months: 12, monthly: 5000, bonus: 'Last instalment on us', highlight: 'Most popular' },
  { id: 's24', months: 24, monthly: 5000, bonus: '75% off making charges' },
  { id: 's36', months: 36, monthly: 5000, bonus: '100% off making charges' },
];

export const transactions = [
  { id: 't1', type: 'gold-buy', title: 'Digital Gold purchase', sub: '0.789 g · 24K', amount: -5000, date: '08 Dec 2026', status: 'Success' },
  { id: 't2', type: 'scheme', title: 'Scheme instalment 7/12', sub: 'Swarna 12 Month Plan', amount: -5000, date: '05 Dec 2026', status: 'Success' },
  { id: 't3', type: 'order', title: 'Twisted Gold Hoops', sub: 'Order #JW20481', amount: -41800, date: '28 Nov 2026', status: 'Delivered' },
  { id: 't4', type: 'gold-sell', title: 'Digital Gold sold', sub: '0.250 g · 24K', amount: 1562, date: '19 Nov 2026', status: 'Success' },
  { id: 't5', type: 'scheme', title: 'Scheme instalment 6/12', sub: 'Swarna 12 Month Plan', amount: -5000, date: '05 Nov 2026', status: 'Success' },
  { id: 't6', type: 'gold-buy', title: 'Digital Gold purchase', sub: '0.322 g · 24K', amount: -2000, date: '29 Oct 2026', status: 'Success' },
];
