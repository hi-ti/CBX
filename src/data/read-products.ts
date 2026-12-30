// Reads products.csv, the spreadsheet of real products. Mistakes stop the build and name the row.
import type { Product, ProductType } from './products';

const TYPES = ['car', 'inverter', 'ups', 'combo'];
const HEADERS = ['type', 'brand', 'model', 'kind', 'ah', 'va', 'volts', 'months', 'terminal', 'size', 'weight', 'price', 'exchange_price', 'fits'];

// The client's spreadsheet uses plain headings and choices. Both sets work.
const PLAIN: Record<string, string> = {
  'ups kind': 'kind', 'battery size (ah)': 'ah', 'inverter or ups size (va)': 'va', 'voltage (v)': 'volts', 'warranty (months)': 'months',
  'positive terminal': 'terminal', 'length × width × height': 'size', 'price without exchange (₹)': 'price',
  'price with old battery (₹)': 'exchange_price', 'cars it fits': 'fits',
};
const PLAIN_TYPES: Record<string, string> = { 'car battery': 'car', 'inverter battery': 'inverter', 'inverter combo': 'combo' };

function parse(text: string) {
  const rows: string[][] = [[]];
  let cell = '', quoted = false;
  const s = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (quoted) {
      if (ch === '"' && s[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',' || ch === '\n') { rows.at(-1)!.push(cell.trim()); cell = ''; if (ch === '\n') rows.push([]); }
    else cell += ch;
  }
  rows.at(-1)!.push(cell.trim());
  return rows;
}

export const slugify = (t: string) => t.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function readProducts(text: string, makes: string[]): Product[] {
  const [head, ...rows] = parse(text);
  const names = head.map((h) => PLAIN[h.toLowerCase()] ?? h.toLowerCase().replace(/\s+/g, '_'));
  const errors: string[] = [];
  const missing = HEADERS.filter((h) => !names.includes(h));
  if (missing.length) throw new Error(`products.csv is missing these columns: ${missing.join(', ')}`);

  const seen = new Map<string, number>();
  const list = rows.flatMap((cells, i) => {
    if (cells.every((c) => !c)) return [];
    const row = i + 2;
    const bad = (m: string) => { errors.push(`Row ${row}: ${m}`); };
    const get = (h: string) => {
      const v = cells[names.indexOf(h)] ?? '';
      return h === 'type' ? PLAIN_TYPES[v.toLowerCase()] ?? v : v;
    };
    const num = (h: string) => {
      const raw = get(h).replace(/^(₹|rs\.?)\s*/i, '').replace(/,/g, '');
      if (!raw) return null;
      if (!/^\d+(\.\d+)?$/.test(raw) || +raw === 0) { bad(`"${get(h)}" in ${h} must be a number above 0`); return null; }
      return +raw;
    };
    const pick = <T extends string>(h: string, allowed: T[]) => {
      const v = get(h);
      if (!v) return undefined;
      const match = allowed.find((a) => a.toLowerCase() === v.toLowerCase());
      if (!match) bad(`"${v}" in ${h} must be ${allowed.join(' or ')}`);
      return match;
    };
    const type = pick('type', TYPES) as ProductType | undefined;
    if (!get('type')) bad('type is empty');
    for (const h of ['brand', 'model']) if (!get(h)) bad(`${h} is empty`);
    if (cells.length > names.length) bad('has too many columns. Put quotes around text that contains a comma');

    const price = num('price'), exchangePrice = num('exchange_price');
    if (price === null || exchangePrice === null) bad('needs both price and exchange_price');
    else if (exchangePrice > price) bad('exchange_price is higher than price');

    const fits = get('fits').split(';').map((f) => f.trim()).filter(Boolean).map((f) => {
      const [make, models = ''] = f.split(':').map((x) => x.trim());
      const known = makes.find((m) => m.toLowerCase() === make.toLowerCase());
      if (!known) bad(`"${make}" in fits is not a car make in makes.ts`);
      const cars = models.split(',').map((x) => x.trim()).filter(Boolean);
      if (!cars.length) bad(`fits needs models after "${make}:"`);
      return { make: known ?? make, models: cars };
    });

    const ah = num('ah');
    const slug = slugify([get('brand'), get('model'), type === 'combo' ? 'combo' : ''].join(' '));
    const key = `${type}/${slug}`;
    if (seen.has(key)) bad(`is the same brand and model as row ${seen.get(key)}`);
    seen.set(key, row);
    return [{
      type: type!, slug, brand: get('brand'), model: get('model'), kind: pick('kind', ['Battery only', 'Full system']),
      ah, va: num('va') ?? undefined, volts: num('volts') ?? undefined, months: num('months'),
      terminal: pick('terminal', ['Left side', 'Right side']), size: get('size') || undefined, weight: get('weight') || undefined,
      price, exchangePrice, fits: fits.length ? fits : undefined,
    } satisfies Product];
  });
  if (errors.length) throw new Error(`products.csv needs fixing:\n  ${errors.join('\n  ')}`);
  return list;
}
