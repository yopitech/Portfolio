'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const form      = document.getElementById('contact-form');
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const originalText    = submitBtn.textContent;
    submitBtn.textContent = 'Envoi…';
    submitBtn.disabled    = true;

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body:   new FormData(form),
      });

      const data = await response.json();

      if (response.ok) {
        showFeedback('Message envoyé ! Je vous répondrai dès que possible.', 'success');
        form.reset();
      } else {
        showFeedback('Erreur : ' + data.message, 'error');
      }
    } catch {
      showFeedback('Une erreur est survenue. Contactez-moi directement par e-mail.', 'error');
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled    = false;
    }
  });

  function showFeedback(message, type) {
    const old = form.querySelector('.feedback');
    if (old) old.remove();

    const el = document.createElement('p');
    el.className  = 'feedback';
    el.textContent = message;
    el.style.cssText = `
      margin-top: .75rem;
      padding: .6rem 1rem;
      border-radius: 6px;
      font-size: .9rem;
      background: ${type === 'success' ? '#d1fae5' : '#fee2e2'};
      color:      ${type === 'success' ? '#065f46' : '#991b1b'};
      border-left: 3px solid ${type === 'success' ? '#10b981' : '#ef4444'};
    `;

    form.appendChild(el);
    setTimeout(() => el.remove(), 5000);
  }
});
