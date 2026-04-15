const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../utils/embed');
const trendData = require('../data/trends.json');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('trend')
    .setDescription('Zeigt 3 aktuell trendende Produktkategorien'),

  async execute(interaction) {
    const today = new Date();
    const dayOfYear = Math.floor(
      (today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24)
    );
    const index = dayOfYear % trendData.trends.length;
    const trends = trendData.trends[index];

    const potenzialEmoji = {
      'Sehr Hoch': '\ud83d\ude80',
      Hoch: '\ud83d\udd25',
      'Mittel-Hoch': '\ud83d\udcc8',
      Mittel: '\u2705',
      Niedrig: '\u26a0\ufe0f',
    };

    const fields = trends.flatMap((trend, i) => [
      {
        name: `${['1\ufe0f\u20e3', '2\ufe0f\u20e3', '3\ufe0f\u20e3'][i]} ${trend.name}`,
        value: trend.beschreibung,
        inline: false,
      },
      {
        name: 'Potenzial',
        value: `${potenzialEmoji[trend.potenzial] || '\u2705'} ${trend.potenzial}`,
        inline: true,
      },
    ]);

    const embed = createEmbed({
      title: '\ud83d\udcc8 Heutige Trend-Produkte',
      description: `Hier sind die Top 3 Produkttrends fuer heute (**${today.toLocaleDateString('de-DE')}**):`,
      fields,
      footer: 'EcomBot | Trends werden taeglich aktualisiert',
    });

    await interaction.reply({ embeds: [embed] });
  },
};
