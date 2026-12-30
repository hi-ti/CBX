// Every <form data-wa="First line"> is checked, then opens WhatsApp with the answers filled in.
import { makes } from '../data/makes';
import { site } from '../data/site';
import { track } from './track';

type Control = HTMLInputElement | HTMLSelectElement;
const controls = (form: HTMLFormElement) => [...form.querySelectorAll<Control>('select, input')];

export function setError(field: Control, message: string) {
  const error = document.getElementById(`${field.id}-error`)!;
  error.textContent = message;
  error.hidden = !message;
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
}

export function validate(form: HTMLFormElement) {
  const wrong = controls(form).filter((f) => {
    const v = f.value.trim();
    let message = '';
    if (f.required && !v) message = f.tagName === 'SELECT' ? 'Choose one to continue' : 'Fill this in to continue';
    else if (f.name === 'pincode' && /^\d+$/.test(v) && v.length !== 6) message = 'A pincode has 6 digits';
    setError(f, message);
    return message;
  });
  (wrong.find((f) => !f.disabled) ?? wrong[0])?.focus();
  return !wrong.length;
}

// `form` names the form for tracking. The answers themselves are never tracked.
export const openWhatsApp = (text: string, form: string) => {
  track('whatsapp_form', { form });
  window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
};

export const answers = (form: HTMLFormElement) =>
  controls(form).filter((f) => f.value.trim()).map((f) => `${f.labels![0].textContent!.replace(' (optional)', '')}: ${f.value.trim()}`);

document.querySelectorAll('form').forEach((form) => {
  // Car model choices depend on the make
  const make = form.querySelector<HTMLSelectElement>('select[name=make]');
  const model = form.querySelector<HTMLSelectElement>('select[name=model]');
  if (make && model) {
    const fill = () => {
      const list = make.value ? [...(makes.find((m) => m.name === make.value)?.models ?? []), 'Another model'] : [];
      model.replaceChildren(new Option('Select model', ''), ...list.map((m) => new Option(m)));
      model.disabled = !make.value;
    };
    fill();
    make.addEventListener('change', fill);
  }
  if (form.dataset.wa === undefined) return;
  form.addEventListener('input', (e) => setError(e.target as Control, ''));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validate(form)) openWhatsApp(['Hello Car Battery Xpress.', form.dataset.wa, ...answers(form)].join('\n'), form.dataset.wa!);
  });
});
