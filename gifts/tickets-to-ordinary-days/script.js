openGift('tickets', (scene, ticket) => {
  ticket.classList.add('is-punched');
  scene.classList.add('ticket-redeemed');
});
