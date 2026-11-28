openGift('film', (scene, frame) => {
  const sheet = frame.parentElement;
  const previous = sheet.querySelector('[aria-current="true"]');
  previous?.removeAttribute('aria-current');
  frame.setAttribute('aria-current', 'true');
});
