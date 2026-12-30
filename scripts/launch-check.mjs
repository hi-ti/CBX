// Runs after every build. Lists placeholder content still on the site.
// Once `live` is true in src/data/site.ts, anything on the list stops the build.
import { globSync, readFileSync } from 'node:fs';

const checks = [
  ['Sample products', /Sample model/, 'src/data/products.csv'],
  ['Prices or charges', /₹0,000|₹000/, 'src/data/products.csv and site.ts'],
  ['Cars each battery fits', /Model name/, 'fits column in products.csv'],
  ['Shop address', /Shop address to be added/, 'address in site.ts'],
  ['Map', /Map goes here/, 'mapEmbed in site.ts'],
  ['Delivery areas', /Area name/, 'zones in site.ts'],
  ['Last order time', /00:00 pm/, 'deliveryFacts in site.ts'],
  ['Batteries fitted', /0,000\+/, 'stats in site.ts'],
  ['Google rating', />0\.0</, 'rating in site.ts'],
  ['Google reviews', /Customer review goes here|000 Google reviews/, 'reviews in site.ts'],
  ['About the shop', /Add two or three sentences here/, 'about in site.ts'],
  ['Shop photos', /Photo of the (team|counter)</, 'src/assets/shop/'],
  ['Shopfront photo (now a mockup)', /shopfront-mockup/, 'src/assets/shop/shopfront.jpg'],
  ['Policy dates and limits', /date to be added|\b00 (days|months)/, 'src/data/policies.ts'],
];

const files = globSync('dist/**/*.html');
const pages = files.map((f) => [f.replaceAll('\\', '/').replace('dist', '').replace('index.html', ''), readFileSync(f, 'utf8')]);
const home = pages.find(([p]) => p === '/')?.[1];
if (!home) { console.error('No finished site in dist. Run npm run build first.'); process.exit(1); }
const live = !home.includes('name="robots" content="noindex');

const found = checks.map(([name, test, where]) => ({ name, where, on: pages.filter(([, html]) => test.test(html)).map(([p]) => p) })).filter((c) => c.on.length);
if (!home.includes('rel="canonical"')) found.push({ name: 'Domain', where: 'domain in site.ts', on: ['every page'] });

if (!found.length) console.log(`\nLaunch check: no placeholders left.${live ? '' : ' Set live to true in src/data/site.ts when the client approves.'}\n`);
else {
  console.log(`\nLaunch check: ${found.length} things still to add\n`);
  for (const f of found) console.log(`  - ${f.name}\n      add in: ${f.where}\n      seen on: ${f.on[0]}${f.on.length > 1 ? ` and ${f.on.length - 1} more` : ''}`);
  console.log(live ? '\nThe site is set to live, so the build stops here.\n' : '\nFine for a preview. These stop the build once live is true.\n');
  if (live) process.exit(1);
}
