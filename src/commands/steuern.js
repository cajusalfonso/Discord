const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../utils/embed');
const steuerData = require('../data/steuern.json');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('steuern')
    .setDescription('Grundlegende Steuerfragen fuer E-Commerce')
    .addStringOption(option =>
      option
        .setName('frage')
        .setDescription('Deine Steuerfrage (z.B. Kleinunternehmer, USt, Betriebsausgaben)')
        .setRequired(true)
    ),

  async execute(interaction) {
    const frage = interaction.options.getString('frage').toLowerCase();

    const treffer = steuerData.faq.find(entry =>
      entry.keywords.some(keyword => frage.includes(keyword))
    );

    if (!treffer) {
      const themen = steuerData.faq.map(e => `\u2022 ${e.frage}`).join('\n');
      const embed = createEmbed({
        title: '\ud83d\udcda Steuern FAQ',
        description: `Zu deiner Frage habe ich leider keine passende Antwort gefunden.\n\n**Verfuegbare Themen:**\n${themen}\n\nVersuche es mit einem der oben genannten Stichwoerter!`,
        footer: 'EcomBot | Dies ist keine Steuerberatung.',
      });
      return interaction.reply({ embeds: [embed], ephemeral: true });
    }

    const embed = createEmbed({
      title: `\ud83d\udcda ${treffer.frage}`,
      description: treffer.antwort,
      fields: [
        {
          name: '\u26a0\ufe0f Wichtiger Hinweis',
          value: 'Dies ist **keine Steuerberatung**. Die Informationen dienen nur zur allgemeinen Orientierung. Bitte konsultiere einen Steuerberater fuer deine individuelle Situation.',
          inline: false,
        },
      ],
      footer: 'EcomBot | Keine Steuerberatung',
    });

    await interaction.reply({ embeds: [embed] });
  },
};
