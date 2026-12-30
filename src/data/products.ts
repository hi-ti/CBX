// Real products go in products.csv. The row order there is the "Most popular" order.
// While that file has no rows, the made-up SAMPLES below are shown so the pages can be tried out.
// The site refuses to build with `live: true` while samples remain.
import { makes } from './makes';
import csv from './products.csv?raw';
import { readProducts } from './read-products';
import { site } from './site';

export type ProductType = 'car' | 'inverter' | 'ups' | 'combo';
export type Product = {
  type: ProductType;
  slug: string; // used in the page address and for photo names, see README
  brand: string;
  model: string;
  kind?: 'Battery only' | 'Full system'; // UPS only
  ah: number | null; // battery size
  va?: number; // inverter or UPS size
  volts?: number;
  months: number | null; // warranty
  terminal?: 'Left side' | 'Right side';
  size?: string;
  weight?: string;
  price: number | null; // without exchange, in rupees. null shows as ₹0,000
  exchangePrice: number | null;
  fits?: { make: string; models: string[] }[]; // car only, names as in makes.ts
  sample?: boolean;
};

const sampleFits = makes.slice(0, 5).map((m) => ({ make: m.name, models: ['Model name', 'Model name'] }));
const sample = (type: ProductType, n: number, brand: string, ah: number, months: number, more: Partial<Product> = {}): Product => ({
  type, brand, ah, months, slug: `${brand.toLowerCase().replace(/\s/g, '-')}-${type}-sample-${n}`, model: `Sample model ${n}`,
  size: '000 × 000 × 000 mm', weight: '00 kg', price: null, exchangePrice: null, sample: true,
  ...(type === 'car' ? { fits: sampleFits, volts: 12 } : {}), ...more,
});
const L = { terminal: 'Left side' } as const;
const R = { terminal: 'Right side' } as const;

const samples: Product[] = [
  sample('car', 1, 'Exide', 35, 36, L), sample('car', 2, 'Amaron', 35, 48, R), sample('car', 3, 'SF Sonic', 45, 36, L), sample('car', 4, 'Livguard', 50, 48, R),
  sample('car', 5, 'Exide', 45, 48, R), sample('car', 6, 'Amaron', 50, 60, L), sample('car', 7, 'SF Sonic', 65, 48, R), sample('car', 8, 'Livguard', 35, 36, L),
  sample('car', 9, 'Exide', 65, 60, L), sample('car', 10, 'Amaron', 80, 60, R), sample('car', 11, 'SF Sonic', 90, 36, L), sample('car', 12, 'Livguard', 74, 66, R),
  sample('inverter', 1, 'Luminous', 150, 36), sample('inverter', 2, 'Exide', 150, 48), sample('inverter', 3, 'Livguard', 200, 60), sample('inverter', 4, 'Okaya', 120, 36),
  sample('inverter', 5, 'Luminous', 200, 60), sample('inverter', 6, 'Amaron', 150, 48), sample('inverter', 7, 'Microtek', 100, 36), sample('inverter', 8, 'Exide', 220, 66),
  sample('ups', 1, 'Exide', 7, 12, { kind: 'Battery only' }), sample('ups', 2, 'Luminous', 7, 24, { kind: 'Full system', va: 600 }), sample('ups', 3, 'Amaron', 26, 24, { kind: 'Battery only' }), sample('ups', 4, 'Microtek', 7, 24, { kind: 'Full system', va: 1000 }),
  sample('combo', 1, 'Luminous', 150, 36, { va: 900 }), sample('combo', 2, 'Exide', 150, 48, { va: 1050 }), sample('combo', 3, 'Livguard', 200, 60, { va: 1500 }), sample('combo', 4, 'Microtek', 150, 36, { va: 900 }),
];

const real = readProducts(csv, makes.map((m) => m.name));
export const products = real.length ? real : samples;

if (site.live && products.some((p) => p.sample)) {
  throw new Error('Sample products are still in src/data/products.ts. Add the real ones to products.csv before setting live to true.');
}

export const rupees = (n: number | null) => (n === null ? '₹0,000' : `₹${n.toLocaleString('en-IN')}`);
export const specs = (p: Product) =>
  [p.va && `${p.va} VA`, p.ah && `${p.ah} Ah`, p.months && `${p.months} months warranty`].filter(Boolean).join(', ');
export const fullName = (p: Product) => `${p.brand} ${p.model}`;
export const art = (p: Product) => (p.type === 'inverter' || p.type === 'combo' ? 'battery-inverter' : 'battery-car') as 'battery-inverter' | 'battery-car';
