function startMonitor(bot, getState, getMonitored, log) {
  let interval = null;
  let timeout = null;

  function stop() {
    if (interval) { clearInterval(interval); interval = null; }
    if (timeout) { clearTimeout(timeout); timeout = null; }
  }

  function check() {
    const monitored = getMonitored();
    if (monitored.length === 0) return;

    const players = Object.keys(bot.players || {});
    const missing = monitored.filter(p => !players.map(x => x.toLowerCase()).includes(p.toLowerCase()));

    if (missing.length > 0) {
      missing.forEach(p => log(`missing player: ${p}`));
      bot.chat('/hub');
      stop();
    }
  }

  function start() {
    stop();
    timeout = setTimeout(() => {
      interval = setInterval(check, 100);
    }, 5000);
  }

  return { start, stop };
}

module.exports = { startMonitor };