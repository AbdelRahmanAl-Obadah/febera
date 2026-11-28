const cards = document.querySelectorAll('.gift-card');

for (const card of cards) {
  card.addEventListener('toggle', () => {
    if (card.open) card.dataset.seen = 'true';
  });
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  });
  for (const card of cards) observer.observe(card);
}
