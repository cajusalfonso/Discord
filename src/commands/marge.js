const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../utils/embed');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('marge')
    .setDescription('Berechne Gewinnmarge, ROI und empfohlenen Verkaufspreis')
    .addNumberOption(option =>
      option
        .setName('einkaufspreis')
        .setDescription('Dein Einkaufspreis in EUR')
        .setRequired(true)
        .setMinValue(0.01)
    )
    .addNumberOption(option =>
      option
        .setName('verkaufspreis')
        .setDescription('Dein Verkaufspreis in EUR')
        .setRequired(true)
        .setMinValue(0.01)
    ),

  async execute(interaction) {
    const ek = interaction.options.getNumber('einkaufspreis');
    const vk = interaction.options.getNumber('verkaufspreis');

    const gewinn = vk - ek;
    const marge = ((gewinn / vk) * 100).toFixed(1);
    const roi = ((gewinn / ek) * 100).toFixed(1);
    const markup3x = (ek * 3).toFixed(2);

    const margeEmoji = marge >= 50 ? '\u2705' : marge >= 30 ? '\u26a0\ufe0f' : '\u274c';
    const bewertung =
      marge >= 50
        ? 'Ausgezeichnete Marge! Weiter so.'
        : marge >= 30
          ? 'Solide Marge. Achte auf Werbekosten.'
          : 'Niedrige Marge. Verhandle bessere EK-Preise oder erhoehe den VK.';

    const embed = createEmbed({
      title: '\ud83d\udcb0 Margen-Rechner',
      description: `Analyse fuer **EK ${ek.toFixed(2)} EUR** \u2192 **VK ${vk.toFixed(2)} EUR**`,
      fields: [
        { name: '\ud83d\udcb5 Gewinn pro Stueck', value: `${gewinn.toFixed(2)} EUR`, inline: true },
        { name: `${margeEmoji} Gewinnmarge`, value: `${marge}%`, inline: true },
        { name: '\ud83d\udcc8 ROI', value: `${roi}%`, inline: true },
        { name: '\ud83c\udfaf Empfohlener VK (3x Markup)', value: `${markup3x} EUR`, inline: true },
        { name: '\ud83d\udca1 Bewertung', value: bewertung, inline: false },
        {
          name: '\ud83d\udcca Schnellrechnung mit Ads',
          value: `Bei 20% Werbekosten (${(vk * 0.2).toFixed(2)} EUR) bleiben **${(gewinn - vk * 0.2).toFixed(2)} EUR** Nettogewinn.`,
          inline: false,
        },
      ],
      footer: 'EcomBot | Alle Angaben ohne Gewaehr',
    });

    await interaction.reply({ embeds: [embed] });
  },
};
