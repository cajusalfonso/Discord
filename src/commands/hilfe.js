const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../utils/embed');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('hilfe')
    .setDescription('Uebersicht aller Bot-Commands'),

  async execute(interaction) {
    const embed = createEmbed({
      title: '\ud83e\udd16 EcomBot - Alle Commands',
      description: 'Dein E-Commerce-Assistent fuer die DACH-Community. Hier sind alle verfuegbaren Befehle:',
      fields: [
        {
          name: '\ud83d\udcb0 /marge [einkaufspreis] [verkaufspreis]',
          value: 'Berechnet Gewinnmarge, ROI und empfohlenen Verkaufspreis bei 3x Markup. Inklusive Ads-Schnellrechnung.',
          inline: false,
        },
        {
          name: '\ud83c\udfe2 /gewerbe [land]',
          value: 'Schritt-fuer-Schritt Anleitung zur Gewerbeanmeldung in Deutschland, Oesterreich oder der Schweiz.',
          inline: false,
        },
        {
          name: '\ud83d\udcda /steuern [frage]',
          value: 'Beantwortet grundlegende Steuerfragen: Kleinunternehmerregelung, Umsatzsteuer, Betriebsausgaben, Rechnungen und mehr.',
          inline: false,
        },
        {
          name: '\ud83d\udcc8 /trend',
          value: 'Zeigt 3 aktuell trendende Produktkategorien mit Beschreibung und Potenzial-Einschaetzung. Wird taeglich aktualisiert.',
          inline: false,
        },
        {
          name: '\ud83d\udd0d /review [url]',
          value: 'Schneller Shop-Check: SSL, Impressum, Ladezeit, Mobile-Freundlichkeit und Trust-Elemente mit konkreten Tipps.',
          inline: false,
        },
        {
          name: '\ud83c\udfaf /nische [keyword]',
          value: 'Nischen-Analyse mit Wettbewerb, Marge-Potenzial, Einstiegstipps und Content-Ideen. Keywords: pet, fitness, beauty, gaming, home, tech, baby, nachhaltigkeit.',
          inline: false,
        },
        {
          name: '\u2753 /hilfe',
          value: 'Zeigt diese Uebersicht an.',
          inline: false,
        },
        {
          name: '\u2b50 XP-System',
          value: 'Du erhaeltst 1-5 XP pro Nachricht. Alle 100 XP steigst du ein Level auf. Sei aktiv und steige in der Community auf!',
          inline: false,
        },
      ],
      footer: 'EcomBot v1.0 | Dein E-Commerce-Assistent',
    });

    await interaction.reply({ embeds: [embed] });
  },
};
