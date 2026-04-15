const { Events, ActivityType } = require('discord.js');

module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    console.log(`\u2705 EcomBot ist online als ${client.user.tag}`);
    console.log(`\ud83d\udce1 Auf ${client.guilds.cache.size} Server(n) aktiv`);

    client.user.setActivity('/hilfe | E-Commerce DACH', {
      type: ActivityType.Watching,
    });
  },
};
