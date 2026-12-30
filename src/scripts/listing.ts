// Category pages: filters, sorting, "Show more" and the car search.
import { answers, openWhatsApp, setError, validate } from './forms';

const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
const all = <T extends HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
const PAGE = 9;

const dialog = $<HTMLDialogElement>('dialog.filters');
const form = $<HTMLFormElement>('#filters');
const fit = $<HTMLFormElement>('#fit');
const sort = $<HTMLSelectElement>('#sort');
const grid = $('.listing-grid');
const help = $('.listing-grid .help');
const empty = $('.empty');
const more = $('.listing-more');
const chips = $('.applied-chips');
const isCarPage = fit.dataset.wa === undefined;

const cards = all('[data-card]').map((el) => ({
  el,
  order: +el.dataset.order!, ah: +el.dataset.ah!, months: +el.dataset.months!,
  price: el.dataset.price ? +el.dataset.price : null,
  values: JSON.parse(el.dataset.values!) as Record<string, string>,
  fits: JSON.parse(el.dataset.fits ?? '[]') as { make: string; models: string[] }[],
}));
type Card = (typeof cards)[number];

let shown = PAGE;
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;
let car: { make: string; model: string } | null = null;

const byPrice = (sign: number) => (a: Card, b: Card) => (a.price === null ? 1 : b.price === null ? -1 : sign * (a.price - b.price));
const sorts: Record<string, (a: Card, b: Card) => number> = {
  popular: (a, b) => a.order - b.order,
  low: byPrice(1), high: byPrice(-1),
  small: (a, b) => a.ah - b.ah, large: (a, b) => b.ah - a.ah, warranty: (a, b) => b.months - a.months,
};
const amount = (name: string) => {
  const digits = form.querySelector<HTMLInputElement>(`[name=${name}]`)?.value.replace(/\D/g, '');
  return digits ? +digits : null;
};

function chip(label: string, remove: () => void) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'applied-chip';
  b.textContent = label;
  b.setAttribute('aria-label', `Remove ${label}`);
  b.addEventListener('click', () => { remove(); reset(); (chips.querySelector('button') ?? sort).focus(); });
  chips.append(b);
}

function render() {
  const checked = [...form.querySelectorAll<HTMLInputElement>('input:checked')];
  const wanted: Record<string, string[]> = {};
  for (const c of checked) (wanted[c.name] ??= []).push(c.value);
  const from = amount('from'), to = amount('to');

  const matches = cards
    .filter((c) => Object.entries(wanted).every(([k, v]) => v.includes(c.values[k])))
    .filter((c) => (from === null && to === null) || (c.price !== null && c.price >= (from ?? 0) && c.price <= (to ?? Infinity)))
    .filter((c) => !car || c.fits.some((f) => f.make === car!.make && f.models.includes(car!.model)))
    .sort(sorts[sort.value]);
  const visible = matches.slice(0, shown);

  cards.forEach((c) => (c.el.hidden = !visible.includes(c)));
  visible.forEach((c) => grid.append(c.el));
  if (visible.length > 6) visible[5].el.after(help); else grid.append(help);
  grid.hidden = !matches.length;

  empty.hidden = !!matches.length;
  empty.querySelector('p')!.textContent = car
    ? `We have not listed a battery for the ${car.make} ${car.model} here. Send us the details and we will tell you what fits.`
    : 'Nothing matches these filters. Remove one, or tell us what you need.';

  more.hidden = matches.length <= shown;
  more.querySelector('p')!.textContent = `Showing ${visible.length} of ${matches.length}`;
  all('.total').forEach((t) => (t.textContent = String(matches.length)));
  const noun = $('.noun');
  noun.textContent = (matches.length === 1 ? noun.dataset.one : noun.dataset.many)!;

  chips.replaceChildren();
  if (car) chip(`${car.make} ${car.model}`, () => { car = null; });
  checked.forEach((c) => chip(c.value, () => { c.checked = false; }));
  if (from !== null || to !== null) chip(from === null ? `Up to ${inr(to!)}` : to === null ? `From ${inr(from)}` : `${inr(from)} to ${inr(to)}`, () => form.querySelectorAll<HTMLInputElement>('[name=from], [name=to]').forEach((i) => (i.value = '')));
  const active = chips.childElementCount;
  $('.active-count').textContent = active ? ` (${active})` : '';
  document.body.classList.toggle('has-filters', !!active);

  // Keep the choices in the address, so Back and shared links work
  const query = new URLSearchParams(checked.map((c) => [c.name, c.value]));
  if (car) { query.set('make', car.make); query.set('model', car.model); }
  if (from !== null) query.set('from', String(from));
  if (to !== null) query.set('to', String(to));
  if (sort.value !== 'popular') query.set('sort', sort.value);
  history.replaceState(null, '', query.size ? `?${query}` : location.pathname);
}
const reset = () => { shown = PAGE; render(); };

form.addEventListener('input', reset);
form.addEventListener('submit', (e) => { e.preventDefault(); if (dialog.open) dialog.close(); });
sort.addEventListener('change', reset);
all('.clear').forEach((b) => b.addEventListener('click', () => { form.reset(); car = null; reset(); }));
more.querySelector('button')!.addEventListener('click', () => {
  const next = shown;
  shown += PAGE;
  render();
  grid.querySelectorAll<HTMLElement>('[data-card]:not([hidden]) h3 a')[next]?.focus();
});
empty.querySelector('.empty-ask')!.addEventListener('click', () =>
  openWhatsApp(['Hello Car Battery Xpress.', `I could not find a match on your website: ${document.querySelector('h1')!.textContent}.`, ...(car ? answers(fit) : [...chips.children].map((c) => c.textContent!))].join('\n'), 'No match in search'));

// Filters are a side panel on desktop and a full screen sheet on smaller screens
$('.filters-open').addEventListener('click', () => dialog.showModal());
$('.filters-close').addEventListener('click', () => dialog.close());
matchMedia('(min-width: 1180px)').addEventListener('change', () => dialog.open && dialog.close());

const toggle = $('.fit-toggle');
toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', String(fit.classList.toggle('open'))));

if (isCarPage) {
  fit.addEventListener('input', (e) => setError(e.target as HTMLSelectElement, ''));
  fit.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(fit)) return;
    const data = new FormData(fit);
    car = { make: String(data.get('make')), model: String(data.get('model')) };
    reset();
    $('#listing').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}

// Restore choices from the address
const query = new URLSearchParams(location.search);
form.querySelectorAll<HTMLInputElement>('input').forEach((i) => {
  if (i.type === 'checkbox') i.checked = query.getAll(i.name).includes(i.value);
  else i.value = query.get(i.name) ?? '';
});
if ([...sort.options].some((o) => o.value === query.get('sort'))) sort.value = query.get('sort')!;
if (isCarPage && query.get('make') && query.get('model')) {
  car = { make: query.get('make')!, model: query.get('model')! };
  const make = fit.querySelector<HTMLSelectElement>('[name=make]')!;
  make.value = car.make;
  make.dispatchEvent(new Event('change'));
  fit.querySelector<HTMLSelectElement>('[name=model]')!.value = car.model;
}
render();
