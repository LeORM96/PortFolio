'use strict';
for (const gallery of document.querySelectorAll('[data-graphic-gallery]')) {
  const filters = gallery.querySelector('.graphic-filters');
  const cards = [...gallery.querySelectorAll('.graphic-card[data-graphic-category]')];
  const buttons = [...filters.querySelectorAll('button[data-graphic-filter]')];
  const count = filters.querySelector('.graphic-count');
  if (!cards.length) continue;
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-graphic-filter]');
    if (!button || !filters.contains(button)) return;
    const active = button.dataset.graphicFilter;
    let visible = 0;
    for (const card of cards) {
      card.hidden = active !== 'all' && card.dataset.graphicCategory !== active;
      if (!card.hidden) visible++;
    }
    for (const b of buttons) b.setAttribute('aria-pressed', String(b === button));
    count.textContent = visible + (visible === 1 ? ' artwork' : ' artworks');
  });
}
