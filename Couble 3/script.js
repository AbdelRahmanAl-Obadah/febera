const passcode = '1234';
const field = document.querySelector('#passcode');
const lockMessage = document.querySelector('#lock-message');
const scenes = [...document.querySelectorAll('.scene')];
const player = document.querySelector('#player');
const search = document.querySelector('#search');
const query = document.querySelector('#query');
const results = document.querySelector('#results');
const searchAgain = document.querySelector('#search-again');
const searchStatus = document.querySelector('#search-status');
const confetti = document.querySelector('#confetti');
let birthdayTimer;

function showScene(id) {
  clearTimeout(birthdayTimer);
  for (const scene of scenes) scene.hidden = scene.id !== id;
  player.replaceChildren();
  confetti.replaceChildren();

  if (id === 'music') {
    const video = document.createElement('iframe');
    video.src = 'https://www.youtube.com/embed/viimfQi_pUw';
    video.title = 'Billie Eilish — Ocean Eyes (Official Music Video)';
    video.allow = 'encrypted-media; picture-in-picture; fullscreen';
    video.allowFullscreen = true;
    video.referrerPolicy = 'strict-origin-when-cross-origin';
    player.append(video);
  }
  if (id === 'memories') resetSearch();
  if (id === 'birthday' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let i = 0; i < 58; i += 1) {
      const piece = document.createElement('span');
      if (i % 4 === 0) {
        piece.className = 'heart';
        piece.textContent = '♡';
      }
      piece.style.setProperty('--x', `${(i * 37) % 100}%`);
      piece.style.setProperty('--delay', `${(i % 11) * 0.08}s`);
      piece.style.setProperty('--hue', [29, 48, 263, 292, 338][i % 5]);
      confetti.append(piece);
    }
  }
  document.querySelector(`#${id} h1`).focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

document.querySelector('#unlock').addEventListener('submit', event => {
  event.preventDefault();
  if (field.value === passcode) {
    field.value = '';
    clearInterval(counterTimer);
    showScene('invite');
    return;
  }
  lockMessage.textContent = 'That code didn’t match. Try again ♡';
  field.setAttribute('aria-invalid', 'true');
  field.select();
});

function clearLockError() {
  lockMessage.textContent = '';
  field.removeAttribute('aria-invalid');
}

field.addEventListener('input', () => {
  field.value = field.value.replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, digit => String(digit.charCodeAt(0) - 0x6f0))
    .replace(/[^0-9]/g, '').slice(0, 4);
  clearLockError();
});

document.querySelector('.keypad').addEventListener('click', event => {
  const key = event.target.closest('[data-key]')?.dataset.key;
  if (!key) return;
  if (key === 'delete') field.value = field.value.slice(0, -1);
  else if (field.value.length < 4) field.value += key;
  clearLockError();
});

for (const button of document.querySelectorAll('[data-go]')) {
  button.addEventListener('click', () => {
    const openBirthday = button.closest('#invite') && button.dataset.go === 'birthday';
    showScene(button.dataset.go);
    if (openBirthday) birthdayTimer = setTimeout(() => showScene('gifts'), 5500);
  });
}

function resetSearch() {
  search.reset();
  search.hidden = false;
  results.hidden = true;
  searchAgain.hidden = true;
  searchStatus.textContent = '';
}

for (const button of document.querySelectorAll('[data-query]')) {
  button.addEventListener('click', () => {
    query.value = button.dataset.query;
    query.focus();
  });
}

search.addEventListener('submit', event => {
  event.preventDefault();
  search.hidden = true;
  results.hidden = false;
  searchAgain.hidden = false;
  searchStatus.textContent = 'Three memories found.';
  searchAgain.focus({ preventScroll: true });
});

searchAgain.addEventListener('click', () => {
  resetSearch();
  query.focus();
});

const counterFields = ['years', 'days', 'hours', 'minutes', 'seconds']
  .map(id => document.getElementById(id));
const startYear = 2022;

function updateCounter() {
  const now = new Date();
  const year = Math.max(startYear, now.getUTCFullYear());
  const elapsed = Math.max(0, Math.floor((now - Date.UTC(year, 0, 1)) / 1000));
  const values = [
    year - startYear,
    Math.floor(elapsed / 86400),
    Math.floor(elapsed / 3600) % 24,
    Math.floor(elapsed / 60) % 60,
    elapsed % 60,
  ];
  counterFields.forEach((field, index) => {
    field.textContent = String(values[index]).padStart(index >= 2 ? 2 : 1, '0');
  });
}

updateCounter();
const counterTimer = setInterval(updateCounter, 1000);

const cakePopup = document.querySelector('#cake-popup');
const cakeMessage = document.querySelector('#cake-popup-message');

for (const cake of document.querySelectorAll('[data-cake-message]')) {
  cake.addEventListener('click', () => {
    cakeMessage.textContent = cake.dataset.cakeMessage;
    cakePopup.showModal();
  });
}
