import { catalogueProducts } from './catalogueProducts';

/** Single product source for the homepage rails, catalogue, cart and wishlist. */
export const products = catalogueProducts;
export const allProducts = products;

export const byTag = (tag) => products.filter((p) => p.tags.includes(tag));
export const findProduct = (id) => products.find((p) => p.id === id);

export const formatINR = (n) =>
  '₹' + Math.round(n).toLocaleString('en-IN');

export const transactions = [
  { id: 't1', type: 'gold-buy', title: 'Digital Gold purchase', sub: '0.405 g · 24K', amount: -5000, date: '08 Dec 2026', status: 'Success' },
  { id: 't2', type: 'scheme', title: 'Scheme instalment 7/12', sub: 'Jewello Gold Scheme', amount: -1000, date: '05 Dec 2026', status: 'Success' },
  { id: 't3', type: 'order', title: 'Everyday Mini Hoops', sub: 'Order #JW20481', amount: -14600, date: '28 Nov 2026', status: 'Delivered' },
  { id: 't4', type: 'gold-sell', title: 'Digital Gold sold', sub: '0.250 g · 24K', amount: 2910, date: '19 Nov 2026', status: 'Success' },
  { id: 't5', type: 'scheme', title: 'Scheme instalment 6/12', sub: 'Jewello Gold Scheme', amount: -1000, date: '05 Nov 2026', status: 'Success' },
  { id: 't6', type: 'gold-buy', title: 'Digital Gold purchase', sub: '0.162 g · 24K', amount: -2000, date: '29 Oct 2026', status: 'Success' },
];
