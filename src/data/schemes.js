import { img } from './images';
import { aes } from './aestheticImages';

/**
 * Saving schemes — illustrative demo values. Edit `monthly`, `months` and `bonus`;
 * totals and maturity are derived so they always stay consistent.
 */
export const schemes = [
  {
    id: 'gold',
    name: 'Jewello Gold Scheme',
    tagline: 'Our most popular starter plan',
    months: 12,
    type: 'Cash',
    monthly: 1000,
    bonus: 1000,
    image: aes.mFineChain,
    tone: 'gold',
    highlight: 'Most Popular',
  },
  {
    id: 'silver',
    name: 'Jewello Silver Scheme',
    tagline: 'Steady savings over two years',
    months: 24,
    type: 'Cash',
    monthly: 1000,
    bonus: 2000,
    image: img.braceletTennis,
    tone: 'silver',
  },
  {
    id: 'premium',
    name: 'Jewello Premium Scheme',
    tagline: 'Plan ahead for bridal & heirloom pieces',
    months: 36,
    type: 'Cash',
    monthly: 2000,
    bonus: 6000,
    image: aes.bDiamondRings,
    tone: 'premium',
    highlight: 'Highest Bonus',
  },
];

export const findScheme = (id) => schemes.find((s) => s.id === id);

export function schemeTotals(s) {
  const total = s.monthly * s.months;
  return { total, maturity: total + s.bonus };
}

/**
 * Benefits shown in the "Show Benefits" sheet. Built from each scheme's own values;
 * add a `benefits` array to a scheme above to override them.
 */
export function schemeBenefits(s) {
  if (s.benefits) return s.benefits;
  const { total, maturity } = schemeTotals(s);
  const inr = (n) => '₹' + n.toLocaleString('en-IN');
  return [
    { icon: 'calendar', title: 'Monthly Savings', lines: [`Save a fixed ${inr(s.monthly)} every month.`] },
    { icon: 'gift', title: 'Jeweller Bonus', lines: [`Receive an additional ${inr(s.bonus)} bonus after successful completion of the ${s.months}-month scheme.`] },
    {
      icon: 'maturity',
      title: 'Maturity Benefit',
      lines: [`Total customer contribution: ${inr(total)}.`, `Additional jeweller bonus: ${inr(s.bonus)}.`, `Total maturity benefit: ${inr(maturity)}.`],
    },
    { icon: 'gem', title: 'Jewellery Purchase', lines: ['Use the maturity benefit towards eligible jewellery purchases.'] },
    { icon: 'bag', title: 'Flexible Shopping', lines: ['Explore jewellery collections and select eligible products.'] },
    { icon: 'history', title: 'Dedicated Scheme History', lines: ['View your scheme details and payment history in the application.'] },
  ];
}

/** Sample demonstration terms — configurable. */
export const schemeTerms = [
  'Monthly instalments must be paid according to the scheme schedule.',
  'Bonus eligibility depends on successful completion of the scheme.',
  'Premature closure may affect bonus eligibility.',
  "Maturity benefits are subject to the jeweller's scheme rules.",
  'Actual jewellery purchase eligibility and redemption conditions must be confirmed by the jeweller.',
];

/** The demo user's existing enrolment, shown on the Schemes page. */
export const activeEnrolment = { schemeId: 'gold', paid: 7, nextDue: '05 Jan 2027' };
