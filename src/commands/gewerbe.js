const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../utils/embed');
const gewerbeData = require('../data/gewerbe.json');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('gewerbe')
    .setDescription('Schritt-fuer-Schritt Anleitung zur Gewerbeanmeldung')
    .addStringOption(option =>
      option
        .setName('land')
        .setDescription('In welchem Land moechtest du gruenden?')
        .setRequired(true)
        .addChoices(
          { name: 'Deutschland', value: 'DE' },
          { name: 'Oesterreich', value: 'AT' },
          { name: 'Schweiz', value: 'CH' }
        )
    ),

  async execute(interaction) {
    const land = interaction.options.getString('land');
    const data = gewerbeData[land];

    const embed = createEmbed({
      title: `${data.emoji} ${data.titel}`,
      description: 'Hier ist deine Schritt-fuer-Schritt Anleitung:',
      fields: data.schritte.map(schritt => ({
        name: schritt.name,
        value: schritt.value,
        inline: false,
      })),
      footer: 'EcomBot | Dies ist keine Rechtsberatung. Bitte konsultiere einen Steuerberater.',
    });

    await interaction.reply({ embeds: [embed] });
  },
};
