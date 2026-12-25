document.querySelectorAll('.vote').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.getAttribute('aria-pressed') === 'true') return;
    const card = btn.closest('.review-actions');
    const yes = card.querySelector('.vote[data-vote="yes"]');
    const no  = card.querySelector('.vote[data-vote="no"]');
    btn.setAttribute('aria-pressed', 'true');
    (btn.dataset.vote === 'yes' ? no : yes).setAttribute('aria-pressed', 'false');
    const b = btn.querySelector('b');
    b.textContent = Number(b.textContent) + 1;
  });
});

const loadMoreBtn = document.getElementById('loadMoreBtn');
const hidden = document.querySelectorAll('.review-card[hidden]');
let shown = 0;

if (loadMoreBtn) {
  if (hidden.length === 0) loadMoreBtn.style.display = 'none';
  loadMoreBtn.addEventListener('click', () => {
    const batch = Array.from(hidden).slice(shown, shown + 3);
    batch.forEach(c => c.removeAttribute('hidden'));
    shown += batch.length;
    if (shown >= hidden.length) loadMoreBtn.style.display = 'none';
  });
}