import { aes } from './aestheticImages';
import { img } from './images';

export const categories = [
  { id: 'necklaces', name: 'Necklaces', image: aes.mWhiteLayered },
  { id: 'rings', name: 'Rings', image: aes.mRingsHand },
  { id: 'earrings', name: 'Earrings', image: aes.mGoldDropEarring },
  { id: 'bangles', name: 'Bangles', image: aes.mBangleWrist },
  { id: 'bracelets', name: 'Bracelets', image: aes.mGoldCuff },
  { id: 'mangalsutra', name: 'Mangalsutra', image: img.lifestyleChoker },
];

/** Shop by Occasion — `id` matches the catalogue's occasion filter. */
export const occasions = [
  { id: 'daily', name: 'Daily Wear', note: 'Delicate gold for every day', image: aes.mWhiteLayered },
  { id: 'office', name: 'Office Wear', note: 'Minimal pendants & studs', image: aes.mBeigeTop },
  { id: 'casual', name: 'Casual Wear', note: 'Easy, effortless gold', image: aes.mWhiteTee },
  { id: 'festive', name: 'Festive Wear', note: 'Lightweight celebration pieces', image: aes.mPastelFestive },
  { id: 'party', name: 'Party Wear', note: 'Diamonds that sparkle', image: aes.mDiamondSet },
  { id: 'gifts', name: 'Special Gifts', note: 'Gift-ready treasures', image: aes.pRingBox },
];
