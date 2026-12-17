// Page behaviour for the whole site, loaded once by BaseLayout.
// Every handler is delegated on `document`, so it keeps working after
// <ClientRouter /> swaps in a new page and is ready before the page's own
// content is interactive.

// ---- certificate dialogs (experience.astro) ----
  // Certificate dialogs: open on click; close on backdrop click.
  // Delegated on document so it survives client-side navigation.
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const opener = target.closest<HTMLElement>('[data-cert]');
    if (opener) {
      const dialog = document.getElementById(opener.dataset.cert ?? '');
      if (!(dialog instanceof HTMLDialogElement)) return;
      dialog.showModal();
      return;
    }
    if (target instanceof HTMLDialogElement && target.classList.contains('aw-dialog')) target.close();
  });

// ---- project filter (projects.astro) ----
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const button = target.closest<HTMLButtonElement>('.aw-filter');
    if (!button) return;
    const key = button.dataset.filter;
    document.querySelectorAll<HTMLButtonElement>('.aw-filter').forEach((b) => {
      const on = b === button;
      b.classList.toggle('is-primary', on);
      b.setAttribute('aria-pressed', String(on));
    });
    document.querySelectorAll<HTMLElement>('[data-kind]').forEach((col) => {
      if (col.classList.contains('column')) col.hidden = key !== 'all' && col.dataset.kind !== key;
    });
  });

// ---- contact form and copy button (contact.astro) ----
  // The site is static, so the form composes an email in the visitor's mail
  // app instead of posting to a backend. Delegated so it survives navigation.
  // Capture phase, so this runs before <ClientRouter />'s own submit handler,
  // which would otherwise turn the form into a GET navigation (putting the
  // visitor's details in the URL). The form also carries data-astro-reload.
  document.addEventListener(
    'submit',
    (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || form.id !== 'contact-form') return;
    event.preventDefault();
    event.stopImmediatePropagation();

    const data = new FormData(form);
    const name = String(data.get('name') ?? '');
    const from = String(data.get('email') ?? '');
    const company = String(data.get('company') ?? '');
    const topic = String(data.get('topic') ?? '');
    const message = String(data.get('message') ?? '');

    const subject = encodeURIComponent(`Portfolio: ${topic}`);
    const signature = `${name}${company ? `, ${company}` : ''} (${from})`;
    const body = encodeURIComponent(`${message}\n\n— ${signature}`);
    window.location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;

    const status = document.getElementById('contact-form-status');
    if (status) status.textContent = form.dataset.opening ?? '';
    },
    true,
  );

  document.addEventListener('click', async (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const button = target.closest<HTMLButtonElement>('[data-copy]');
    if (!button) return;
    const label = button.textContent;
    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? '');
      button.textContent = button.dataset.done ?? label;
    } catch {
      return;
    }
    setTimeout(() => (button.textContent = label), 1800);
  });
