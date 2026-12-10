import { aes } from './aestheticImages';
import { img } from './images';

/**
 * Jwello catalogue (mock). Every attribute used by the catalogue filters lives here:
 *   type       necklace | pendant | earrings | rings | bangles | bracelet | chain | mangalsutra
 *   metals     yellow | rose | white | diamond | silver | platinum   (an item can have several)
 *   purity     '18K' | '22K' | '24K' | null (silver / platinum)
 *   weight     grams (number)
 *   occasions  daily | office | casual | party | festive | gifts
 *   style      minimal | traditional | contemporary | classic | modern
 *   badge      optional — only selected pieces carry one
 *   tags       homepage rails: trending | new | best
 */
const raw = [
  { id: 'c1', name: 'Layered Coin Necklace', type: 'necklace', metals: ['yellow'], purity: '18K', weight: 6.2, price: 68400, image: aes.mWhiteLayered, desc: 'Three fine chains with coin & crescent charms', badge: 'recommended', rating: 4.9, occasions: ['daily', 'casual'], style: 'minimal', tags: ['trending', 'best'] },
  { id: 'c2', name: 'Fine Paperclip Chain', type: 'chain', metals: ['yellow'], purity: '22K', weight: 4.1, price: 46900, image: aes.mFineChain, desc: 'A whisper-light everyday chain', rating: 4.7, occasions: ['daily', 'office'], style: 'minimal', tags: ['new'] },
  { id: 'c3', name: 'Filigree Drop Set', type: 'earrings', metals: ['yellow'], purity: '22K', weight: 5.8, price: 62300, image: aes.mWhiteNecklaceChest, desc: 'Lightweight filigree drops with matching pendant', badge: 'top', rating: 4.9, occasions: ['festive', 'party'], style: 'traditional', tags: ['best'] },
  { id: 'c4', name: 'Twisted Rope Necklace', type: 'necklace', metals: ['yellow'], purity: '22K', weight: 9.6, price: 105800, image: aes.mWhiteTee, desc: 'Layered rope chain with a sculpted pendant', rating: 4.8, occasions: ['casual', 'party'], style: 'contemporary', tags: ['trending'] },
  { id: 'c5', name: 'Sculpted Drop Earrings', type: 'earrings', metals: ['yellow'], purity: '18K', weight: 4.4, price: 48200, image: aes.mGoldDropEarring, desc: 'Polished teardrops that catch the light', badge: 'new', rating: 4.7, occasions: ['party', 'office'], style: 'modern', tags: ['new'] },
  { id: 'c6', name: 'Diamond Riviera Set', type: 'necklace', metals: ['white', 'diamond'], purity: '18K', weight: 14.8, price: 286000, image: aes.mDiamondSet, desc: 'Graduated diamond necklace with drop earrings', badge: 'exclusive', rating: 4.9, occasions: ['party', 'gifts'], style: 'classic', tags: ['best'] },
  { id: 'c7', name: 'Bold Dome Cuff', type: 'bracelet', metals: ['yellow'], purity: '22K', weight: 18.5, price: 196000, image: aes.mGoldCuff, desc: 'A sculptural statement cuff', badge: 'trending', rating: 4.8, occasions: ['party'], style: 'contemporary', tags: ['trending'] },
  { id: 'c8', name: 'Textured Twin Bangles', type: 'bangles', metals: ['yellow'], purity: '22K', weight: 16.2, price: 172500, image: aes.mBanglesWhite, desc: 'Hand-textured pair with a soft sheen', rating: 4.8, occasions: ['festive', 'daily'], style: 'traditional', tags: ['best'] },
  { id: 'c9', name: 'Signature Screw Bangle', type: 'bangles', metals: ['yellow'], purity: '18K', weight: 12.4, price: 118900, image: aes.mBangleWrist, desc: 'Slim oval bangle with screw motifs', badge: 'bestseller', rating: 4.9, occasions: ['daily', 'gifts'], style: 'modern', tags: ['best'] },
  { id: 'c10', name: 'Everyday Stacking Rings', type: 'rings', metals: ['yellow'], purity: '18K', weight: 3.2, price: 29800, image: aes.mRingsHand, desc: 'Mix-and-match bands for every finger', rating: 4.6, occasions: ['casual', 'daily'], style: 'minimal', tags: ['new'] },
  { id: 'c11', name: 'Diamond Ear Studs', type: 'earrings', metals: ['white', 'diamond'], purity: '18K', weight: 1.6, price: 38500, image: aes.mStudsPortrait, desc: 'Brilliant-cut studs with a tiny climber', rating: 4.8, occasions: ['office', 'daily', 'gifts'], style: 'classic', tags: [] },
  { id: 'c12', name: 'Slim Band Ring', type: 'rings', metals: ['yellow'], purity: '22K', weight: 2.4, price: 24600, image: aes.mRingHand, desc: 'Polished band in warm 22K gold', rating: 4.6, occasions: ['daily', 'office'], style: 'minimal', tags: [] },
  { id: 'c13', name: 'Oxidised Silver Jhumkas', type: 'earrings', metals: ['silver'], purity: null, weight: 22.0, price: 4600, image: aes.mIvoryDress, desc: 'Handcrafted silver jhumkas for everyday ethnic', rating: 4.5, occasions: ['casual', 'festive'], style: 'traditional', tags: ['trending'] },
  { id: 'c14', name: 'Lightweight Festive Necklace', type: 'necklace', metals: ['yellow'], purity: '22K', weight: 7.8, price: 79500, image: aes.mPastelFestive, desc: 'Delicate festive piece that pairs with pastels', rating: 4.6, occasions: ['festive'], style: 'traditional', tags: [] },
  { id: 'c15', name: 'Diamond Eternity Band', type: 'rings', metals: ['platinum', 'diamond'], purity: null, weight: 4.2, price: 124000, image: aes.pDiamondBand, desc: 'Crossover band set with pavé diamonds', badge: 'top', rating: 4.9, occasions: ['gifts', 'party'], style: 'classic', tags: [] },
  { id: 'c16', name: 'Emerald-cut Solitaire', type: 'rings', metals: ['yellow', 'diamond'], purity: '18K', weight: 3.8, price: 164900, image: aes.pEmeraldSolitaire, desc: 'Certified solitaire on a pavé band', badge: 'new', rating: 4.9, occasions: ['gifts', 'party'], style: 'classic', tags: ['new'] },
  { id: 'c17', name: 'Heart Charm Necklace', type: 'pendant', metals: ['yellow'], purity: '18K', weight: 2.8, price: 26400, image: aes.bHeartNecklace, desc: 'An open heart on a fine cable chain', badge: 'valentine', rating: 4.8, occasions: ['gifts', 'daily'], style: 'modern', tags: ['trending'] },
  { id: 'c18', name: 'Hammered Coin Pendant', type: 'pendant', metals: ['yellow'], purity: '24K', weight: 3.6, price: 41200, image: aes.pPendantCoin, desc: 'Pure 24K half-moon coin pendant', rating: 4.7, occasions: ['daily', 'casual'], style: 'minimal', tags: [] },
  { id: 'c19', name: 'Seashell Charm Pendant', type: 'pendant', metals: ['yellow'], purity: '18K', weight: 1.8, price: 9800, image: aes.pShellPendants, desc: 'Tiny charms on a delicate snake chain', rating: 4.5, occasions: ['casual', 'gifts'], style: 'minimal', tags: ['new'] },
  { id: 'c20', name: 'Twisted Wheat Bracelet', type: 'bracelet', metals: ['yellow'], purity: '22K', weight: 8.9, price: 96700, image: aes.pTwistBracelet, desc: 'Braided wheat-chain bracelet', rating: 4.6, occasions: ['festive', 'office'], style: 'classic', tags: [] },
  { id: 'c21', name: 'Minimal Bar Necklace & Studs', type: 'necklace', metals: ['yellow', 'diamond'], purity: '18K', weight: 3.9, price: 54600, image: aes.heroMinimalSet, desc: 'Bar pendant, studs and ring — a gift-ready set', badge: 'recommended', rating: 4.8, occasions: ['gifts', 'office'], style: 'minimal', tags: [] },
  { id: 'c22', name: 'Sterling Silver Stack Bangles', type: 'bangles', metals: ['silver'], purity: null, weight: 24.5, price: 4800, image: aes.pBanglesWhite, desc: 'Gold-finish sterling silver set of five', rating: 4.4, occasions: ['casual', 'daily'], style: 'traditional', tags: [] },
  { id: 'c23', name: 'Diamond Heart Pendant', type: 'pendant', metals: ['white', 'diamond'], purity: '18K', weight: 3.2, price: 38900, image: img.necklaceHeart, desc: 'Open heart outlined in diamonds', rating: 4.8, occasions: ['gifts'], style: 'modern', tags: [] },
  { id: 'c24', name: 'Classic Tennis Bracelet', type: 'bracelet', metals: ['platinum', 'diamond'], purity: null, weight: 9.4, price: 142300, image: img.braceletTennis, desc: 'A continuous line of diamonds', rating: 4.9, occasions: ['party', 'gifts'], style: 'classic', tags: ['best'] },
  { id: 'c25', name: 'Petite Pearl Pendant', type: 'pendant', metals: ['yellow'], purity: '18K', weight: 1.4, price: 7400, image: img.lifestylePendant, desc: 'A single pearl on a fine chain', rating: 4.6, occasions: ['daily', 'office'], style: 'minimal', tags: [] },
  { id: 'c26', name: 'Solitaire Drop Mangalsutra', type: 'mangalsutra', metals: ['yellow', 'diamond'], purity: '18K', weight: 4.3, price: 48600, image: img.lifestyleChoker, desc: 'Modern mangalsutra with a diamond drop', rating: 4.7, occasions: ['daily', 'office'], style: 'contemporary', tags: [] },
  { id: 'c27', name: 'Nakshatra Mangalsutra', type: 'mangalsutra', metals: ['yellow'], purity: '22K', weight: 6.7, price: 73900, image: img.chainLayered, desc: 'Layered black-bead chain', rating: 4.8, occasions: ['daily'], style: 'traditional', tags: ['best'] },
  { id: 'c28', name: 'Delicate Chain Bracelet', type: 'bracelet', metals: ['yellow'], purity: '18K', weight: 1.9, price: 16800, image: img.braceletWrist, desc: 'Featherlight daily-wear chain', rating: 4.5, occasions: ['daily', 'casual'], style: 'minimal', tags: [] },
  { id: 'c29', name: 'Everyday Mini Hoops', type: 'earrings', metals: ['yellow'], purity: '18K', weight: 2.1, price: 14600, image: img.earringModel, desc: 'Minimal hoops for work and play', rating: 4.6, occasions: ['office', 'casual'], style: 'minimal', tags: ['trending'] },
  { id: 'c30', name: 'Pink Sapphire Halo Ring', type: 'rings', metals: ['rose', 'diamond'], purity: '18K', weight: 4.2, price: 72300, image: img.ringPink, desc: 'Cushion sapphire in a diamond halo', rating: 4.8, occasions: ['gifts', 'party'], style: 'modern', tags: ['trending'] },
  { id: 'c31', name: 'Sterling Heart Danglers', type: 'earrings', metals: ['silver'], purity: null, weight: 2.8, price: 3200, image: img.earringBlue, desc: 'Blue crystal hearts on silver hooks', rating: 4.4, occasions: ['gifts', 'casual'], style: 'modern', tags: ['new'] },
];

const TYPE_TO_CATEGORY = {
  necklace: 'necklaces', pendant: 'necklaces', chain: 'necklaces',
  rings: 'rings', earrings: 'earrings', bangles: 'bangles', bracelet: 'bracelets', mangalsutra: 'mangalsutra',
};
const METAL_LABEL = { yellow: 'Yellow Gold', rose: 'Rose Gold', white: 'White Gold', silver: 'Sterling Silver', platinum: 'Platinum' };

/** Adds derived fields used across the app (category chips, metal label, weight text). */
export const catalogueProducts = raw.map((p) => {
  const base = p.metals.find((m) => m !== 'diamond') || 'yellow';
  const metalText = [p.purity, METAL_LABEL[base]].filter(Boolean).join(' ') + (p.metals.includes('diamond') ? ' · Diamond' : '');
  return {
    ...p,
    category: TYPE_TO_CATEGORY[p.type],
    metal: metalText,
    weightText: `${p.weight} g`,
  };
});
