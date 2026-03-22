function handleAuth(bot, account, onAuthenticated) {
  let authenticated = false;

  bot.on('spawn', () => {
    if (authenticated || !account.serverPassword) return;
    bot.chat(`/login ${account.serverPassword}`);
    authenticated = true;
    onAuthenticated();
  });

  bot.on('message', (jsonMsg) => {
    if (authenticated || !account.serverPassword) return;

    const lower = jsonMsg.toString().replace(/§./g, '').toLowerCase();

    if (lower.includes('register')) {
      setTimeout(() => bot.chat(`/register ${account.serverPassword} ${account.serverPassword}`), 500);
      authenticated = true;
      onAuthenticated();
    } else if (lower.includes('login')) {
      setTimeout(() => bot.chat(`/login ${account.serverPassword}`), 500);
      authenticated = true;
      onAuthenticated();
    }
  });
}

module.exports = { handleAuth };