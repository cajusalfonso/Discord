require('dotenv').config();

const fs = require('fs');
const path = require('path');
const { Client, Collection, GatewayIntentBits, REST, Routes } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// Commands laden
client.commands = new Collection();
const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));
  if (command.data && command.execute) {
    client.commands.set(command.data.name, command);
    console.log(`\ud83d\udce6 Command geladen: /${command.data.name}`);
  }
}

// Events laden
const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(file => file.endsWith('.js'));

for (const file of eventFiles) {
  const event = require(path.join(eventsPath, file));
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args));
  } else {
    client.on(event.name, (...args) => event.execute(...args));
  }
  console.log(`\ud83d\udce1 Event geladen: ${event.name}`);
}

// XP-Datei initialisieren
const xpFile = path.join(__dirname, 'data', 'xp.json');
if (!fs.existsSync(xpFile)) {
  fs.writeFileSync(xpFile, JSON.stringify({}, null, 2));
}

// Slash-Commands automatisch bei Discord registrieren
async function registerCommands() {
  const token = process.env.DISCORD_TOKEN;
  const clientId = process.env.CLIENT_ID;
  const guildId = process.env.GUILD_ID;

  if (!clientId) {
    console.warn('\u26a0\ufe0f CLIENT_ID nicht gesetzt - Commands werden nicht registriert.');
    return;
  }

  const rest = new REST().setToken(token);
  const commandData = [...client.commands.values()].map(c => c.data.toJSON());

  try {
    if (guildId) {
      await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: commandData });
      console.log(`\u2705 ${commandData.length} Commands fuer Guild ${guildId} registriert.`);
    } else {
      await rest.put(Routes.applicationCommands(clientId), { body: commandData });
      console.log(`\u2705 ${commandData.length} globale Commands registriert.`);
    }
  } catch (error) {
    console.error('\u274c Fehler beim Registrieren der Commands:', error);
  }
}

// Bot starten
const token = process.env.DISCORD_TOKEN;
if (!token) {
  console.error('\u274c DISCORD_TOKEN nicht in .env gefunden!');
  process.exit(1);
}

(async () => {
  await registerCommands();
  await client.login(token);
})();
