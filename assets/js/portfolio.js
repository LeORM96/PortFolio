'use strict';

// Keep the public page fully usable without JavaScript; enhance theme and filters.
const themeControl = document.querySelector('.theme-toggle');
const root = document.documentElement;
if (themeControl) {
  const reflectTheme = () => {
    const dark = root.dataset.theme === 'dark';
    themeControl.setAttribute('aria-pressed', String(dark));
    themeControl.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#0d1415' : '#f5f5f1';
  };
  themeControl.hidden = false;
  reflectTheme();
  themeControl.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch {}
    reflectTheme();
  });
}

// Accessible filters use native buttons, stable cards and an announced result count.
const filters = document.querySelector('.filters');
const projects = [...document.querySelectorAll('.project[data-categories]')];
if (filters && projects.length) {
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const selected = event.target.closest('button[data-filter]');
    if (!selected) return;
    const category = selected.dataset.filter;
    let count = 0;
    for (const card of projects) {
      card.hidden = category !== 'all' && !card.dataset.categories.split(' ').includes(category);
      if (!card.hidden) count += 1;
    }
    for (const button of filters.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    filters.querySelector('.filter-count').textContent = count + (count === 1 ? ' project' : ' projects');
  });
}

// Show the active reading section without replacing ordinary anchor navigation.
const links = [...document.querySelectorAll('nav a[data-section]')];
if ('IntersectionObserver' in window) {
  const sections = links.map(link => document.getElementById(link.dataset.section));
  const visible = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target.id);
      else visible.delete(entry.target.id);
    }
    const active = sections.find(section => visible.has(section.id))?.id;
    for (const link of links) {
      if (link.dataset.section === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }, { rootMargin: '-20% 0px -55% 0px' });
  for (const section of sections) if (section) observer.observe(section);
}
