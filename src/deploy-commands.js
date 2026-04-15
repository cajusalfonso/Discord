require('dotenv').config();

const fs = require('fs');
const path = require('path');
const { REST, Routes } = require('discord.js');

const commands = [];
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));
  if (command.data) {
    commands.push(command.data.toJSON());
  }
}

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.CLIENT_ID;
const guildId = process.env.GUILD_ID;

if (!token || !clientId) {
  console.error('\u274c DISCORD_TOKEN und CLIENT_ID muessen in .env gesetzt sein!');
  process.exit(1);
}

const rest = new REST().setToken(token);

(async () => {
  try {
    console.log(`\ud83d\udd04 ${commands.length} Slash-Commands werden registriert...`);

    if (guildId) {
      // Guild-spezifisch (sofort verfuegbar, gut zum Testen)
      await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: commands });
      console.log(`\u2705 ${commands.length} Commands fuer Guild ${guildId} registriert!`);
    } else {
      // Global (kann bis zu 1 Stunde dauern)
      await rest.put(Routes.applicationCommands(clientId), { body: commands });
      console.log(`\u2705 ${commands.length} globale Commands registriert! (Kann bis zu 1h dauern)`);
    }
  } catch (error) {
    console.error('\u274c Fehler beim Registrieren der Commands:', error);
  }
})();
