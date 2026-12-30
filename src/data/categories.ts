import type { FieldProps } from '../components/Field.astro';
import { makes } from './makes';
import type { Product, ProductType } from './products';

type Group = { key: string; title: string; value: (p: Product) => string | undefined; order?: string[] };
type Faq = [string, string];
export type Category = {
  type: ProductType;
  path: string;
  title: string; // page heading
  one: string; // one product, used in sentences
  intro: string;
  introShort: string;
  description: string;
  finder: { title: string; intro: string; button: string; fields: Omit<FieldProps, 'id'>[] };
  groups: Group[];
  help: Faq;
  faq: Faq[];
};

const range = (n: number | null | undefined, steps: number[], unit: string) => {
  if (n == null) return undefined;
  let low = 0;
  for (const s of steps) {
    if (n <= s) return low ? `${low + 1} to ${s} ${unit}` : `Up to ${s} ${unit}`;
    low = s;
  }
  return `Over ${low} ${unit}`;
};
const labels = (steps: number[], unit: string) => [...steps.map((s, i) => (i ? `${steps[i - 1] + 1} to ${s} ${unit}` : `Up to ${s} ${unit}`)), `Over ${steps.at(-1)} ${unit}`];
const ranged = (key: string, title: string, get: (p: Product) => number | null | undefined, steps: number[], unit: string): Group =>
  ({ key, title, value: (p) => range(get(p), steps, unit), order: labels(steps, unit) });
const brand: Group = { key: 'brand', title: 'Brand', value: (p) => p.brand };

const exchangeFaq: Faq[] = [
  ['What is the price with exchange?', 'It is the lower price you pay when you hand over your old battery at fitting.'],
  ['Can I buy without giving my old battery?', 'Yes. Choose the price without exchange and keep your old battery.'],
];
const orderFaq: Faq = ['How do I order on WhatsApp?', 'Tap Order on WhatsApp on any product. The product is already filled in. Add your address and we will confirm the price and time.'];
const warrantyFaq: Faq = ['How does the warranty work?', 'Every battery comes with its maker’s warranty card. If something goes wrong, send us your bill and card and we will guide you through the claim.'];

export const categories: Category[] = [
  {
    type: 'car', path: 'car-batteries', title: 'Car batteries', one: 'car battery',
    intro: 'Pick your car to see what fits, or filter by brand and size. Every battery shows a price with and without exchange.',
    introShort: 'Every battery shows a price with and without exchange.',
    description: 'Car batteries delivered and fitted in Delhi. Filter by brand, size and warranty, and see the price with and without your old battery.',
    finder: { title: 'Find the battery for your car', intro: 'I need a car battery.', button: 'Show what fits', fields: [
      { name: 'make', label: 'Car make', hint: 'Select make', options: [...makes.map((m) => m.name), 'Another make'], required: true },
      { name: 'model', label: 'Car model', hint: 'Select model', options: [], required: true },
      { name: 'fuel', label: 'Fuel type (optional)', hint: 'Petrol, diesel, CNG', options: ['Petrol', 'Diesel', 'CNG'] },
    ] },
    groups: [brand, ranged('capacity', 'Capacity', (p) => p.ah, [40, 60, 80], 'Ah'), ranged('warranty', 'Warranty', (p) => p.months, [36, 60], 'months'), { key: 'terminal', title: 'Positive terminal', value: (p) => p.terminal, order: ['Left side', 'Right side'] }],
    help: ['Not sure which one fits?', 'Send a photo of the label on your old battery. We will confirm the match before you pay.'],
    faq: [['Which battery fits my car?', 'Choose your make and model at the top of this page, or send us a photo of the label on your old battery. We confirm the match before you pay.'], ...exchangeFaq, orderFaq, warrantyFaq],
  },
  {
    type: 'inverter', path: 'inverter-batteries', title: 'Inverter batteries', one: 'inverter battery',
    intro: 'Filter by brand and size, or tell us about your inverter and we will suggest a battery.',
    introShort: 'Every battery shows a price with and without exchange.',
    description: 'Inverter batteries for homes, shops and offices in Delhi, delivered and fitted. See the price with and without your old battery.',
    finder: { title: 'Help me choose', intro: 'I need an inverter battery.', button: 'Help me choose', fields: [
      { name: 'brand', label: 'Inverter brand (optional)', hint: 'For example Luminous' },
      { name: 'size', label: 'Inverter size (optional)', hint: 'For example 850 VA' },
      { name: 'use', label: 'Used at', hint: 'Home or business', options: ['Home', 'Business'], required: true },
    ] },
    groups: [brand, ranged('capacity', 'Capacity', (p) => p.ah, [120, 150], 'Ah'), ranged('warranty', 'Warranty', (p) => p.months, [36, 60], 'months')],
    help: ['Not sure what size you need?', 'Send a photo of the label on your inverter and tell us what you want to keep running.'],
    faq: [['What size battery do I need?', 'It depends on your inverter and how long you want backup to last. Tell us what you run in a power cut and we will suggest a size.'], ['Will it work with my inverter?', 'Send us a photo of the inverter label. We check the voltage and size before you pay.'], ...exchangeFaq, orderFaq, warrantyFaq],
  },
  {
    type: 'ups', path: 'ups', title: 'UPS', one: 'UPS product',
    intro: 'A new battery for the UPS you have, or a complete system for your computer, shop or office.',
    introShort: 'A new battery for your UPS, or a complete system.',
    description: 'UPS batteries and complete UPS systems for computers, shops and offices in Delhi, delivered and fitted.',
    finder: { title: 'Help me choose', intro: 'I need help with a UPS.', button: 'Help me choose', fields: [
      { name: 'need', label: 'What do you need?', hint: 'Battery or full system', options: ['Battery only', 'Full UPS system'], required: true },
      { name: 'size', label: 'UPS size (optional)', hint: 'For example 600 VA' },
      { name: 'use', label: 'Used for', hint: 'Computer, shop, office', options: ['Computer', 'Shop', 'Office', 'Something else'], required: true },
    ] },
    groups: [{ key: 'kind', title: 'What you need', value: (p) => p.kind, order: ['Battery only', 'Full system'] }, brand, ranged('warranty', 'Warranty', (p) => p.months, [12, 24], 'months')],
    help: ['Not sure if you need a new UPS?', 'Send a photo of the UPS label. We will tell you if a new battery is enough.'],
    faq: [['Do I need a new UPS or just a battery?', 'Often a new battery is enough. If the UPS turns on but backup lasts only a short time, ask us to check the battery first.'], ...exchangeFaq, orderFaq, warrantyFaq],
  },
  {
    type: 'combo', path: 'combos', title: 'Inverter combos', one: 'inverter and battery combo',
    intro: 'An inverter and a battery that work together, delivered and fitted in one visit.',
    introShort: 'An inverter and battery that work together.',
    description: 'Inverter and battery combos for homes and shops in Delhi, delivered and fitted together.',
    finder: { title: 'Help me choose', intro: 'I need an inverter and battery.', button: 'Help me choose', fields: [
      { name: 'place', label: 'Where is it for?', hint: 'Select one', options: ['1 to 2 BHK', '2 to 3 BHK', '3 to 4 BHK', 'Shop or office', 'Clinic', 'Restaurant'], required: true },
      { name: 'run', label: 'What must stay on? (optional)', hint: 'For example lights, fans and a TV' },
      { name: 'pincode', label: 'Pincode or area (optional)', hint: 'For example 110001' },
    ] },
    groups: [brand, ranged('inverter', 'Inverter size', (p) => p.va, [900, 1200], 'VA'), ranged('capacity', 'Battery size', (p) => p.ah, [120, 150], 'Ah')],
    help: ['Not sure what size you need?', 'List the lights, fans and machines you want to keep on. We will suggest a combo.'],
    faq: [['What size combo do I need?', 'Tell us how many lights, fans and other machines must stay on, and for how long. We will suggest a size.'], ['Do you fit it?', 'Yes. We connect the inverter and battery and check that backup works before we leave.'], ...exchangeFaq, orderFaq, warrantyFaq],
  },
];
export const categoryOf = (p: Product) => categories.find((c) => c.type === p.type)!;
export const productUrl = (p: Product) => `/${categoryOf(p).path}/${p.slug}/`;
