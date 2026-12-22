(function () {
  const card = document.querySelector('.thankyou-card');
  const messageEl = document.querySelector('.thankyou-message');
  if (!card || !messageEl) return;

  const rawText = messageEl.textContent.replace(/\s+/g, ' ').trim();
  if (!rawText) return;

  // Preserve clean full sentence for screen readers
  messageEl.setAttribute('aria-label', rawText);

  const words = rawText.split(' ');
  const fragment = document.createDocumentFragment();

  words.forEach((word, index) => {
    const span = document.createElement('span');
    span.className = 'ty-word';
    span.setAttribute('aria-hidden', 'true');
    span.style.setProperty('--word-i', String(index));
    span.textContent = word;
    fragment.appendChild(span);

    if (index < words.length - 1) {
      fragment.appendChild(document.createTextNode(' '));
    }
  });

  messageEl.textContent = '';
  messageEl.appendChild(fragment);

  const staggerSec = 0.045;
  const lastWordStart = 0.22 + (words.length - 1) * staggerSec;
  card.style.setProperty('--divider-delay', `${(lastWordStart + 0.05).toFixed(2)}s`);
  card.style.setProperty('--album-delay', `${(lastWordStart + 0.3).toFixed(2)}s`);

  requestAnimationFrame(() => {
    card.classList.add('is-animated');
  });
})();
