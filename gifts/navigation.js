function openGift(hubId, visit) {
  const scenes = new Map(
    Array.from(document.querySelectorAll('.scene'), scene => [scene.id, scene])
  );

  function showScene(moveFocus) {
    const id = location.hash.slice(1);
    const active = scenes.get(id === 'keepsakes' ? hubId : id) ?? scenes.get('cover');

    for (const scene of scenes.values()) {
      scene.hidden = scene !== active;
    }
    if (active.classList.contains('story')) {
      const choice = document.querySelector('.choice[href="#' + active.id + '"]');
      visit(active, choice);
    }
    if (moveFocus) {
      const heading = active.querySelector('h1, h2');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  showScene(false);
  window.addEventListener('hashchange', () => showScene(true));
}
