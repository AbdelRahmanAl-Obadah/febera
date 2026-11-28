function openGift(hubId, visit) {
  const sections = Array.from(document.querySelectorAll('.scene'));
  const sceneById = new Map(sections.map(scene => [scene.id, scene]));
  const progress = document.querySelector('.reading-progress');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');

  function markVisit(scene) {
    if (!scene.classList.contains('story')) return;
    const choice = document.querySelector('.choice[href="#' + scene.id + '"]');
    visit(scene, choice);
  }

  function followLink(moveFocus) {
    const hash = location.hash.slice(1);
    const scene = sceneById.get(hash === 'keepsakes' ? hubId : hash);
    if (!scene) return;
    if (hash === 'keepsakes') {
      history.replaceState(null, '', '#' + hubId);
      scene.scrollIntoView({ behavior: 'instant' });
    }
    if (moveFocus) {
      const heading = scene.querySelector('h1, h2');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    markVisit(scene);
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        target.classList.toggle('in-view', isIntersecting);
        if (isIntersecting) markVisit(target);
      }
    }, { rootMargin: '-9% 0px -12% 0px' });

    document.documentElement.classList.add('scroll-enhanced');
    for (const section of sections) observer.observe(section);
  }

  let framePending = false;
  function updateProgress() {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(() => {
      const root = document.documentElement;
      const distance = root.scrollHeight - window.innerHeight;
      const ratio = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      progress.style.setProperty('--reading-progress', ratio);
      root.style.setProperty('--scroll-drift', motion.matches ? '0px' : (ratio - .5) * 52 + 'px');
      framePending = false;
    });
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  window.addEventListener('load', updateProgress, { once: true });
  document.querySelector('main').addEventListener('toggle', updateProgress, true);
  motion.addEventListener('change', updateProgress);
  window.addEventListener('hashchange', () => followLink(true));

  followLink(false);
  updateProgress();
}
