function findClickCommand(jsonMsg, keyword) {
  const json = jsonMsg.json || jsonMsg;
  if (json.clickEvent && (json.clickEvent.action === 'run_command' || json.clickEvent.action === 'suggest_command')) {
    const text = (json.text || '').replace(/§./g, '');
    if (text.toLowerCase().includes(keyword.toLowerCase())) {
      return json.clickEvent.value;
    }
  }
  if (json.extra) {
    for (const part of json.extra) {
      const result = findClickCommand(part, keyword);
      if (result) return result;
    }
  }
  if (json.with) {
    for (const part of json.with) {
      const result = findClickCommand(part, keyword);
      if (result) return result;
    }
  }
  return null;
}

function handleParty(bot, log) {
  bot.on('message', (jsonMsg) => {
    const clean = jsonMsg.toString().replace(/§./g, '');
    const lower = clean.toLowerCase();

    if (lower.includes('party') && (lower.includes('invite') || lower.includes('accept') || lower.includes('new party request'))) {
      log('joined party.');
      const acceptCmd = findClickCommand(jsonMsg, 'accept');
      if (acceptCmd) {
        bot.chat(acceptCmd);
        return;
      }
      const match = clean.match(/(\w+) has invited you/i) || clean.match(/from (\w+)/i);
      if (match) {
        bot.chat(`/party accept ${match[1]}`);
        return;
      }
      bot.chat('/party accept');
    }
  });
}

module.exports = { handleParty };