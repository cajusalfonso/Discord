const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../utils/embed');
const nischenData = require('../data/nischen.json');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('nische')
    .setDescription('Einschaetzung zu einer E-Commerce-Nische')
    .addStringOption(option =>
      option
        .setName('keyword')
        .setDescription('Nischen-Keyword (z.B. pet, fitness, beauty, gaming, home, tech, baby, nachhaltigkeit)')
        .setRequired(true)
    ),

  async execute(interaction) {
    const keyword = interaction.options.getString('keyword').toLowerCase();

    const nische = nischenData.nischen[keyword];

    if (!nische) {
      const verfuegbar = Object.entries(nischenData.nischen)
        .map(([key, val]) => `\u2022 \`${key}\` - ${val.name}`)
        .join('\n');

      const embed = createEmbed({
        title: '\ud83d\udd0d Nische nicht gefunden',
        description: `Zu **"${keyword}"** habe ich keine Daten.\n\n**Verfuegbare Nischen:**\n${verfuegbar}`,
        footer: 'EcomBot | Nischen-Analyse',
      });
      return interaction.reply({ embeds: [embed], ephemeral: true });
    }

    const wettbewerbEmoji = {
      'Sehr hoch': '\ud83d\udd34',
      Hoch: '\ud83d\udfe0',
      Mittel: '\ud83d\udfe1',
      Niedrig: '\ud83d\udfe2',
      'Niedrig bis Mittel': '\ud83d\udfe2',
    };

    const embed = createEmbed({
      title: `\ud83c\udfaf Nischen-Analyse: ${nische.name}`,
      description: nische.potenzial,
      fields: [
        {
          name: `${wettbewerbEmoji[nische.wettbewerb] || '\ud83d\udfe1'} Wettbewerb`,
          value: nische.wettbewerb,
          inline: true,
        },
        {
          name: '\ud83d\udcb0 Marge-Potenzial',
          value: nische.marge,
          inline: true,
        },
        {
          name: '\ud83d\udca1 Tipps zum Einstieg',
          value: nische.tipps.map(t => `\u2022 ${t}`).join('\n'),
          inline: false,
        },
        {
          name: '\ud83c\udfa8 Content-Ideen',
          value: nische.content_ideen.map(c => `\u2022 ${c}`).join('\n'),
          inline: false,
        },
      ],
      footer: 'EcomBot | Nischen-Analyse',
    });

    await interaction.reply({ embeds: [embed] });
  },
};
