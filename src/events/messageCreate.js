const { Events } = require('discord.js');
const { addXp } = require('../utils/xp');
const { createEmbed } = require('../utils/embed');

const cooldowns = new Map();
const COOLDOWN_MS = 60_000;

module.exports = {
  name: Events.MessageCreate,
  async execute(message) {
    if (message.author.bot) return;

    const now = Date.now();
    const lastMessage = cooldowns.get(message.author.id) || 0;
    if (now - lastMessage < COOLDOWN_MS) return;

    cooldowns.set(message.author.id, now);

    const result = addXp(message.author.id);

    if (result.leveledUp) {
      const embed = createEmbed({
        title: '\ud83c\udf89 Level Up!',
        description: `Glueckwunsch ${message.author}! Du bist jetzt **Level ${result.level}**!\n\nWeiter so, du hast insgesamt **${result.xp} XP** gesammelt.`,
        footer: 'EcomBot XP-System | Bleib aktiv!',
      });

      try {
        await message.channel.send({ embeds: [embed] });
      } catch (error) {
        console.error(`Level-Up Nachricht konnte nicht gesendet werden: ${error.message}`);
      }
    }
  },
};
