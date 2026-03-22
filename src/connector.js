const mineflayer = require('mineflayer');

function createConnection(account, server) {
  const bot = mineflayer.createBot({
    host: server.host,
    port: server.port,
    username: account.username,
    auth: 'offline',
    version: '1.8.9',
    hideErrors: false,
  });

  return bot;
}

function destroyConnection(bot) {
  if (!bot) return;
  bot.removeAllListeners();
  try {
    bot.quit();
  } catch (_) {}
}

module.exports = { createConnection, destroyConnection };
