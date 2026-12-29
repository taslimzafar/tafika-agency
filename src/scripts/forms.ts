import { haptic } from './haptic';

/**
 * Contact forms. `data-mode` comes from src/data/site.ts:
 *   send  POST to the endpoint, and say "sent" only when it answers with a 2xx status
 *   mail  open the visitor's email app with the text filled in
 *   off   say that the form is not connected
 */
/** Shown only when the endpoint has answered that it has the message. */
const TICK = '<svg class="tick" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="m3 8.5 3.5 3.5L13 4.5"/></svg>';

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const WAIT = 'Sending…';

const problem = (f: Field) => {
  if (f.required && !f.value.trim()) return f.dataset.missing ?? 'Please fill this in.';
  if (f.type === 'email' && f.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim())) return 'This email looks incomplete. It should look like name@company.com.';
  return '';
};

function mark(f: Field) {
  const text = problem(f), note = document.getElementById(`${f.id}-error`);
  if (note) { note.textContent = text; note.hidden = !text; }
  if (text) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid');
  return !text;
}

document.querySelectorAll<HTMLFormElement>('form[data-contact]').forEach((form) => {
  const { mode, email } = form.dataset;
  const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const fields = [...form.querySelectorAll<Field>('input:not([type=hidden]), select, textarea')];
  form.noValidate = true;
  button.disabled = false;

  const say = (text: string, kind: 'bad' | 'good' | 'info', link?: { href: string; text: string }) => {
    status.replaceChildren(text);
    if (link) { const a = document.createElement('a'); a.href = link.href; a.textContent = link.text; status.append(' ', a); }
    if (kind === 'good') status.insertAdjacentHTML('afterbegin', TICK);
    status.dataset.kind = kind;
    if (text !== WAIT) haptic(kind === 'bad' ? 'error' : 'sent');
  };

  // Complain only after someone has tried to send, then clear each message as it is fixed.
  form.addEventListener('input', (e) => { const f = e.target as Field; if (f.hasAttribute('aria-invalid')) mark(f); });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bad = fields.filter((f) => !mark(f));
    if (bad.length) { bad[0].focus(); haptic('error'); return; }

    const data = new FormData(form);
    if (mode === 'off') return say('Nothing was sent. This form is not connected yet.', 'bad');

    if (mode === 'mail') {
      const lines = [...data].filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${v}`).join('\r\n');
      const href = `mailto:${email}?subject=${encodeURIComponent(`A job for Tafika, from ${data.get('Name')}`)}&body=${encodeURIComponent(lines)}`;
      location.href = href;
      return say('Your email app should open with this filled in. It is not sent until you press send there. Nothing opened?', 'info', { href, text: `Write to ${email}` });
    }

    button.disabled = true;
    say(WAIT, 'info');
    try {
      const reply = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
      if (!reply.ok) throw new Error(String(reply.status));
      form.reset();
      say('Your message is with us. We will reply by email.', 'good');
    } catch {
      say('This was not sent. What you typed is still here, so you can try again.', 'bad', email ? { href: `mailto:${email}`, text: `Or write to ${email}` } : undefined);
    } finally { button.disabled = false; }
  });
});
