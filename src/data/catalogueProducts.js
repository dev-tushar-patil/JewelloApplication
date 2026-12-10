import { img } from './images';
import bridalGoldSet from '../assets/images/models/bridal-gold-set.jpg';
import chandbaliPortrait from '../assets/images/models/chandbali-portrait.jpg';
import kundanBride from '../assets/images/models/kundan-bride.jpg';
import bengaliBride from '../assets/images/models/bengali-bride.jpg';
import polkiBridalHaar from '../assets/images/models/polki-bridal-haar.jpg';
import kasuMala from '../assets/images/models/kasu-mala.jpg';
import coinNecklaceSmile from '../assets/images/models/coin-necklace-smile.jpg';
import hennaRingsRed from '../assets/images/models/henna-rings-red.jpg';
import mehndiGemRings from '../assets/images/models/mehndi-gem-rings.jpg';
import cocktailDiamondRing from '../assets/images/models/cocktail-diamond-ring.jpg';
import pearDiamondRing from '../assets/images/models/pear-diamond-ring.jpg';
import radiantDiamondRing from '../assets/images/models/radiant-diamond-ring.jpg';
import haloSolitaire from '../assets/images/models/halo-solitaire.jpg';
import hammeredKada from '../assets/images/models/hammered-kada.jpg';
import twinBangles from '../assets/images/models/twin-bangles.jpg';
import sleekBangles from '../assets/images/models/sleek-bangles.jpg';
import stackedBracelets from '../assets/images/models/stacked-bracelets.jpg';

/**
 * Catalogue items shown on models (Unsplash licence photography).
 * `badge` is optional — only selected pieces carry one.
 */
export const catalogueProducts = [
  { id: 'c1', name: 'Rajwadi Bridal Necklace Set', category: 'necklaces', metal: '22K Gold', weight: '86.2 g', price: 348500, mrp: 362000, image: bridalGoldSet, desc: 'Layered temple haar with matching choker', badge: 'recommended', tags: ['best', 'trending'], rating: 4.9 },
  { id: 'c2', name: 'Kundan Maang Tikka & Choker', category: 'necklaces', metal: '22K Gold · Kundan', weight: '54.0 g', price: 215000, image: kundanBride, desc: 'Statement bridal set with jhumkas', badge: 'bridal', tags: ['trending'], rating: 4.8 },
  { id: 'c3', name: 'Antique Chandbali Set', category: 'earrings', metal: '22K Antique Gold', weight: '38.5 g', price: 128900, image: chandbaliPortrait, desc: 'Temple chandbalis with matching necklace', badge: 'top', tags: ['best'], rating: 4.9 },
  { id: 'c4', name: 'Polki Bridal Haar', category: 'necklaces', metal: '22K Gold · Polki', weight: '112.4 g', price: 425000, image: polkiBridalHaar, desc: 'Uncut diamonds with ruby accents', badge: 'exclusive', tags: ['best'], rating: 4.9 },
  { id: 'c5', name: 'Kasu Mala Long Haram', category: 'necklaces', metal: '22K Gold', weight: '64.8 g', price: 186400, image: kasuMala, desc: 'South Indian coin haram for festivals', badge: 'bestseller', tags: ['best', 'trending'], rating: 4.8 },
  { id: 'c6', name: 'Lakshmi Coin Choker & Jhumka', category: 'necklaces', metal: '22K Gold', weight: '32.6 g', price: 96800, image: coinNecklaceSmile, desc: 'Festive set for pujas and celebrations', tags: ['trending'], rating: 4.7 },
  { id: 'c7', name: 'Sitahar Bengali Bridal Set', category: 'necklaces', metal: '22K Gold', weight: '48.9 g', price: 154200, image: bengaliBride, desc: 'Classic Bengali bridal necklace', tags: ['new'], rating: 4.7 },
  { id: 'c8', name: 'Cocktail Diamond Ring', category: 'rings', metal: '18K White Gold', weight: '6.4 g', price: 118500, image: cocktailDiamondRing, desc: 'Cluster of brilliant-cut diamonds', badge: 'valentine', tags: ['trending'], rating: 4.8 },
  { id: 'c9', name: 'Pear Diamond Solitaire', category: 'rings', metal: '18K Gold', weight: '4.1 g', price: 164900, image: pearDiamondRing, desc: 'Certified pear-cut engagement ring', badge: 'new', tags: ['new'], rating: 4.9 },
  { id: 'c10', name: 'Radiant Cut Engagement Ring', category: 'rings', metal: 'Platinum', weight: '4.8 g', price: 224000, image: radiantDiamondRing, desc: 'Elongated radiant on a slim band', tags: ['new', 'best'], rating: 4.8 },
  { id: 'c11', name: 'Halo Solitaire Ring', category: 'rings', metal: '18K White Gold', weight: '3.6 g', price: 89900, mrp: 96000, image: haloSolitaire, desc: 'Round solitaire framed by a halo', badge: 'trending', tags: ['trending'], rating: 4.7 },
  { id: 'c12', name: 'Floral Gemstone Ring Set', category: 'rings', metal: '18K Gold', weight: '9.2 g', price: 46500, image: mehndiGemRings, desc: 'Mix-and-match rings for mehndi', tags: ['new'], rating: 4.6 },
  { id: 'c13', name: 'Bridal Band Trio', category: 'rings', metal: '22K Gold', weight: '11.8 g', price: 38700, image: hennaRingsRed, desc: 'Stackable bands for the bride', tags: ['best'], rating: 4.6 },
  { id: 'c14', name: 'Twin Twisted Bangles', category: 'bangles', metal: '22K Gold', weight: '28.4 g', price: 112300, image: twinBangles, desc: 'Lightweight pair for everyday wear', badge: 'new', tags: ['new'], rating: 4.7 },
  { id: 'c15', name: 'Hammered Gold Kada', category: 'bangles', metal: '22K Gold', weight: '22.1 g', price: 78600, image: hammeredKada, desc: 'Hand-hammered finish, open cuff', tags: ['trending'], rating: 4.6 },
  { id: 'c16', name: 'Sleek Gold Bangle Pair', category: 'bangles', metal: '22K Gold', weight: '24.7 g', price: 92400, image: sleekBangles, desc: 'Polished classics that go with everything', badge: 'bestseller', tags: ['best'], rating: 4.8 },
  { id: 'c17', name: 'Stacked Charm Bracelets', category: 'bracelets', metal: '18K Gold', weight: '14.6 g', price: 58200, image: stackedBracelets, desc: 'Modern stack in gold and onyx', tags: ['trending', 'new'], rating: 4.6 },
  { id: 'c18', name: 'Delicate Chain Bracelet', category: 'bracelets', metal: '18K Gold', weight: '2.4 g', price: 16800, image: img.braceletWrist, desc: 'Featherlight daily-wear chain', tags: ['new'], rating: 4.5 },
  { id: 'c19', name: 'Everyday Mini Hoops', category: 'earrings', metal: '18K Gold', weight: '2.1 g', price: 14600, image: img.earringModel, desc: 'Minimal hoops for work and play', tags: ['new', 'trending'], rating: 4.6 },
  { id: 'c20', name: 'Petite Pearl Pendant', category: 'necklaces', metal: '18K Gold', weight: '2.6 g', price: 21400, image: img.lifestylePendant, desc: 'A single pearl on a fine chain', tags: ['trending'], rating: 4.6 },
  { id: 'c21', name: 'Solitaire Drop Mangalsutra', category: 'mangalsutra', metal: '18K Gold', weight: '5.3 g', price: 48600, image: img.lifestyleChoker, desc: 'Modern mangalsutra with diamond drop', badge: 'recommended', tags: ['new'], rating: 4.7 },
  { id: 'c22', name: 'Nakshatra Mangalsutra', category: 'mangalsutra', metal: '22K Gold', weight: '8.7 g', price: 57900, image: img.chainLayered, desc: 'Layered black-bead chain', tags: ['best'], rating: 4.8 },
  { id: 'c23', name: 'Twig Pendant & Ring Set', category: 'rings', metal: '18K Gold', weight: '5.9 g', price: 39900, image: img.lifestyleHand, desc: 'Nature-inspired matching set', tags: ['new'], rating: 4.5 },
];
