const { createConnection, destroyConnection } = require('./connector');
const { handleAuth } = require('./auth');
const { handleParty } = require('./party');
const { detectStatus } = require('./status');
const { startMonitor } = require('./monitor');

class BedWarsBot {
  constructor(account, server, logger, getMonitored) {
    this.account = account;
    this.server = server;
    this.log = logger;
    this.getMonitored = getMonitored;
    this.bot = null;
    this.state = 'disconnected';
    this.joined = false;
    this.currentStatus = null;
    this.monitor = null;
  }

  connect() {
    if (this.bot) this.disconnect();
    this.joined = false;
    this.bot = createConnection(this.account, this.server);
    this.state = 'connecting';
    this._setupEvents();
  }

  disconnect() {
    destroyConnection(this.bot);
    this.bot = null;
    this.state = 'disconnected';
    this.joined = false;
    this.log('Disconnected.');
  }

  _setupEvents() {
    const bot = this.bot;

    handleAuth(bot, this.account, () => {});
    handleParty(bot, this.log);

    bot.on('spawn', () => {
      if (!this.joined) {
        this.joined = true;
        this.state = 'lobby';
        this.log('Joined server.');
        this.monitor = startMonitor(
          bot,
          () => this.currentStatus,
          this.getMonitored,
          this.log
        );
        detectStatus(bot, this.log, (status) => {
          this.currentStatus = status;
          if (status === 'bedwars_lobby') {
            this.monitor.start();
          } else {
            this.monitor.stop();
          }
        });
      }
    });

    bot.on('kicked', (reason) => {
      this.log(`Kicked: ${reason}`);
      this.state = 'disconnected';
    });

    bot.on('error', (err) => {
      this.log(`Error: ${err.message}`);
    });

    bot.on('end', (reason) => {
      this.log(`Disconnected: ${reason}`);
      this.state = 'disconnected';
    });
  }
}

module.exports = BedWarsBot;