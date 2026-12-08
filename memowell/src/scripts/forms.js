// Form sending (2026-12-08, client: "submissions must be emailed"). Forms with data-endpoint post their fields to the
// form service (FormSubmit), which emails them to the destination address as a table, Reply-To set to the visitor's
// email. The visitor sees what actually happened: "Sending…", then the sent message, or the failure message with a
// link that opens their email app with the message composed (the earlier mailto behaviour, kept as the fallback).
// Never fakes success. Without JavaScript the form posts to the service's plain endpoint (its own thank-you page).
// Any service that takes a JSON POST works: FormSubmit (keyless; https://formsubmit.co/<email>), Web3Forms
// (https://api.web3forms.com/submit with the access key set in Settings → forms) or Formspree (https://formspree.io/f/<id>).
// Forms with only data-mailto (no service) keep composing the message in the visitor's email app.

const composed = (form) => {
  const fields = [...form.querySelectorAll('[data-label]')].filter((f) => f.type !== 'checkbox' && f.value.trim());
  const body = fields.map((f) => `${f.dataset.label}:\n${f.value.trim()}`).join('\n\n');
  const to = form.dataset.mailto || form.dataset.to;
  const subject = form.dataset.subject || document.title;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

const ajaxUrl = (endpoint) => endpoint.replace(/^https:\/\/formsubmit\.co\/(?!ajax\/)/, 'https://formsubmit.co/ajax/');

function say(form, kind, text) {
  const box = form.querySelector('[data-form-state]');
  if (!box) return;
  box.hidden = false;
  box.dataset.kind = kind;
  box.textContent = '';
  const p = document.createElement('p');
  p.textContent = text;
  box.append(p);
  if (kind === 'failed' && (form.dataset.mailto || form.dataset.to)) {
    const a = document.createElement('a');
    a.href = composed(form);
    a.textContent = form.dataset.fallbackLabel || 'Open in your email app';
    box.append(a);
  }
  box.focus({ preventScroll: false });
}

document.querySelectorAll('form[data-endpoint]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.dataset.busy) return;
    if (!form.reportValidity()) return;
    const btn = form.querySelector('[type="submit"]');
    const label = btn?.textContent;
    form.dataset.busy = '1';
    form.setAttribute('aria-busy', 'true');
    if (btn) { btn.disabled = true; btn.textContent = form.dataset.sending || label; }
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch(ajaxUrl(form.dataset.endpoint), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      // FormSubmit and Web3Forms answer { success: true | "true" }; Formspree answers { ok: true }.
      const ok = res.ok && (String(json.success) === 'true' || json.ok === true);
      if (!ok) throw new Error(json.message || `HTTP ${res.status}`);
      form.reset();
      form.classList.add('is-sent');
      say(form, 'sent', form.dataset.sent);
    } catch {
      say(form, 'failed', form.dataset.failed);
    } finally {
      delete form.dataset.busy;
      form.removeAttribute('aria-busy');
      if (btn) { btn.disabled = false; btn.textContent = label; }
    }
  });
});

document.querySelectorAll('form[data-mailto]:not([data-endpoint])').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    window.location.href = composed(form);
    const done = form.querySelector('.form__done');
    if (done) done.hidden = false;
  });
});
