function detectStatus(bot, log, onStateChange) {
  let lastState = null;

  setInterval(() => {
    const slots = bot.inventory.slots;

    const hotbar5 = slots[40];
    const hotbar9 = slots[44];
    const helmet = slots[5];
    const chest = slots[6];

    let state = null;

    if (hotbar5 && hotbar5.name === 'chest') {
      state = 'server_lobby';
    } else if (hotbar9 && hotbar9.name === 'slime_ball') {
      state = 'bedwars_lobby';
    } else if (
      helmet && helmet.name === 'leather_helmet' &&
      chest && chest.name === 'leather_chestplate'
    ) {
      state = 'in_game';
    }

    if (state && state !== lastState) {
      lastState = state;
      if (state === 'server_lobby') log('lobby');
      else if (state === 'bedwars_lobby') log('bedwars lobby');
      else if (state === 'in_game') {
        log('game');
        setTimeout(() => {
          if (lastState === 'in_game') bot.chat('/hub');
        }, 3000);
      }
      if (onStateChange) onStateChange(state);
    }
  }, 1000);
}

module.exports = { detectStatus };