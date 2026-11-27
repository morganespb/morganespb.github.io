/**
 * components/contact-form.js — the contact form, without a server.
 *
 * GitHub Pages only hosts static files, so there is nowhere to send form data.
 * Instead, on "Send message" we build a mailto: link and open it: the visitor's own mail app
 * opens with the recipient, subject and message already filled in; they just press Send.
 *
 * To receive messages without the mail app step, you'd swap this for a form service
 * (Formspree, Basin…) or a small serverless function, and change only this file.
 */

/**
 * Handle the form's submit: turn the fields into a pre-filled email.
 *
 * @param {HTMLFormElement} form  the <form data-contact-form data-to="you@example.com">
 */
export function initContactForm(form) {
  form.addEventListener('submit', event => {
    // By default a form reloads the page; we don't want that.
    // (The browser has already checked the "required" fields and the email format before this runs.)
    event.preventDefault();

    // FormData reads every field by its name="…" attribute.
    const data = new FormData(form);
    const name = data.get('name').trim();
    const email = data.get('email').trim();
    const message = data.get('message').trim();
    const topic = data.get('subject'); // "A role on your team", …

    const subject = `${topic} · ${name}`;
    const body = `${message}\n\n${name}\n${email}`; // \n = new line

    // encodeURIComponent makes spaces, accents and line breaks safe inside a URL.
    window.location.href =
      `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
