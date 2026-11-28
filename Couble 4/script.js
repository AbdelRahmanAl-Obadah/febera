const scenes = new Map(
  Array.from(document.querySelectorAll('.scene'), scene => [scene.id, scene])
);
const song = document.querySelector('#song');
const envelope = document.querySelector('[data-open-envelope]');
const photoDialog = document.querySelector('.photo-dialog');
const previewPhoto = photoDialog.querySelector('img');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let openingTimer;

function showScene(moveFocus) {
  const id = location.hash.slice(1);
  const active = scenes.get(id === 'soundtrack' ? 'mail' : id) ?? scenes.get('cover');
  for (const scene of scenes.values()) {
    scene.hidden = scene !== active;
  }
  if (moveFocus) {
    window.scrollTo(0, 0);
    active.querySelector('h1').focus({ preventScroll: true });
  }
}

function playBackground() {
  if (song.paused) song.play().catch(() => {});
}

envelope.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  playBackground();
  if (reduceMotion.matches) return;

  event.preventDefault();
  if (openingTimer) return;
  envelope.classList.add('is-opening');
  openingTimer = window.setTimeout(() => {
    location.hash = 'mail';
    envelope.classList.remove('is-opening');
    openingTimer = undefined;
  }, 580);
});

document.querySelector('main').addEventListener('click', event => {
  const photo = event.target.closest('.photo-slot')?.querySelector('img');
  if (photo) {
    previewPhoto.src = photo.currentSrc || photo.src;
    previewPhoto.alt = photo.alt;
    photoDialog.showModal();
  }
  if (location.hash && location.hash !== '#cover') playBackground();
});

photoDialog.addEventListener('click', event => {
  if (event.target === photoDialog) photoDialog.close();
});

showScene(false);
window.addEventListener('hashchange', () => showScene(true));
