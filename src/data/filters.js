/** Catalogue filter definitions. Options within a group are OR-ed; groups are AND-ed. */

export const priceRanges = [
  { id: 'p1', label: 'Below ₹5,000', min: 0, max: 5000 },
  { id: 'p2', label: '₹5,000 – ₹10,000', min: 5000, max: 10000 },
  { id: 'p3', label: '₹10,000 – ₹25,000', min: 10000, max: 25000 },
  { id: 'p4', label: '₹25,000 – ₹50,000', min: 25000, max: 50000 },
  { id: 'p5', label: '₹50,000 – ₹1,00,000', min: 50000, max: 100000 },
  { id: 'p6', label: 'Above ₹1,00,000', min: 100000, max: Infinity },
];

export const weightRanges = [
  { id: 'w1', label: 'Below 2 g', min: 0, max: 2 },
  { id: 'w2', label: '2 g – 5 g', min: 2, max: 5 },
  { id: 'w3', label: '5 g – 10 g', min: 5, max: 10 },
  { id: 'w4', label: '10 g – 20 g', min: 10, max: 20 },
  { id: 'w5', label: 'Above 20 g', min: 20, max: Infinity },
];

export const optionGroups = [
  {
    key: 'types', title: 'Item Type', field: 'type',
    options: [
      { id: 'necklace', label: 'Necklace' }, { id: 'pendant', label: 'Pendant' }, { id: 'earrings', label: 'Earrings' },
      { id: 'rings', label: 'Rings' }, { id: 'bangles', label: 'Bangles' }, { id: 'bracelet', label: 'Bracelet' },
      { id: 'chain', label: 'Chain' }, { id: 'mangalsutra', label: 'Mangalsutra' },
    ],
  },
  {
    key: 'metals', title: 'Metal Type', field: 'metals',
    options: [
      { id: 'yellow', label: 'Yellow Gold' }, { id: 'rose', label: 'Rose Gold' }, { id: 'white', label: 'White Gold' },
      { id: 'diamond', label: 'Diamond' }, { id: 'silver', label: 'Silver' }, { id: 'platinum', label: 'Platinum' },
    ],
  },
  {
    key: 'purity', title: 'Purity', field: 'purity',
    options: [{ id: '18K', label: '18K' }, { id: '22K', label: '22K' }, { id: '24K', label: '24K' }],
  },
  {
    key: 'occasions', title: 'Occasion', field: 'occasions',
    options: [
      { id: 'daily', label: 'Daily Wear' }, { id: 'office', label: 'Office Wear' }, { id: 'casual', label: 'Casual Wear' },
      { id: 'party', label: 'Party Wear' }, { id: 'festive', label: 'Festive Wear' }, { id: 'gifts', label: 'Special Gifts' },
    ],
  },
  {
    key: 'styles', title: 'Style', field: 'style',
    options: [
      { id: 'minimal', label: 'Minimal' }, { id: 'traditional', label: 'Traditional' }, { id: 'contemporary', label: 'Contemporary' },
      { id: 'classic', label: 'Classic' }, { id: 'modern', label: 'Modern' },
    ],
  },
];

export const ratingOptions = [
  { id: 4, label: '4★ & above' },
  { id: 3, label: '3★ & above' },
];

export const emptyFilters = () => ({
  prices: [], priceMin: '', priceMax: '',
  weights: [],
  types: [], metals: [], purity: [], occasions: [], styles: [],
  rating: null,
});

/** Number of active selections (for the "Filters (n)" badge). */
export function countFilters(f) {
  return (
    f.prices.length + f.weights.length + f.types.length + f.metals.length + f.purity.length +
    f.occasions.length + f.styles.length + (f.rating ? 1 : 0) + (f.priceMin !== '' || f.priceMax !== '' ? 1 : 0)
  );
}

const inRanges = (value, ids, ranges) =>
  ids.length === 0 || ids.some((id) => {
    const r = ranges.find((x) => x.id === id);
    return value >= r.min && value < r.max;
  });

const matchesGroup = (product, field, selected) => {
  if (!selected.length) return true;
  const v = product[field];
  return Array.isArray(v) ? v.some((x) => selected.includes(x)) : selected.includes(v);
};

export function applyFilters(list, f) {
  const min = f.priceMin === '' ? 0 : Number(f.priceMin);
  const max = f.priceMax === '' ? Infinity : Number(f.priceMax);
  return list.filter((p) =>
    inRanges(p.price, f.prices, priceRanges) &&
    p.price >= min && p.price <= max &&
    inRanges(p.weight, f.weights, weightRanges) &&
    optionGroups.every((g) => matchesGroup(p, g.field, f[g.key])) &&
    (!f.rating || p.rating >= f.rating)
  );
}

/** Short labels for the active-filter chips under the toolbar. */
export function activeFilterChips(f) {
  const chips = [];
  f.prices.forEach((id) => chips.push({ group: 'prices', id, label: priceRanges.find((r) => r.id === id).label }));
  if (f.priceMin !== '' || f.priceMax !== '') {
    chips.push({ group: 'priceCustom', id: 'custom', label: `₹${f.priceMin || 0} – ${f.priceMax ? '₹' + f.priceMax : 'any'}` });
  }
  f.weights.forEach((id) => chips.push({ group: 'weights', id, label: weightRanges.find((r) => r.id === id).label }));
  optionGroups.forEach((g) => f[g.key].forEach((id) => chips.push({ group: g.key, id, label: g.options.find((o) => o.id === id).label })));
  if (f.rating) chips.push({ group: 'rating', id: f.rating, label: `${f.rating}★ & above` });
  return chips;
}
