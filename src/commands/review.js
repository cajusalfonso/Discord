const { SlashCommandBuilder } = require('discord.js');
const { createEmbed } = require('../utils/embed');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('review')
    .setDescription('Schneller Shop-Check mit Verbesserungsvorschlaegen')
    .addStringOption(option =>
      option
        .setName('url')
        .setDescription('Deine Shop-URL (z.B. https://meinshop.de)')
        .setRequired(true)
    ),

  async execute(interaction) {
    const url = interaction.options.getString('url');

    const urlPattern = /^https?:\/\/.+\..+/;
    if (!urlPattern.test(url)) {
      return interaction.reply({
        content: '\u274c Bitte gib eine gueltige URL an (z.B. https://meinshop.de)',
        ephemeral: true,
      });
    }

    await interaction.deferReply();

    const checks = [
      {
        name: '\ud83d\udce1 SSL-Zertifikat',
        passed: url.startsWith('https'),
        good: 'Dein Shop nutzt HTTPS - sehr gut!',
        bad: 'Dein Shop nutzt kein HTTPS! Das ist ein absolutes Muss fuer Vertrauen und SEO.',
      },
      {
        name: '\ud83d\udcf1 Mobile-Freundlichkeit',
        tip: 'Stelle sicher, dass dein Shop mobil-optimiert ist. Ueber 70% der E-Commerce-Kaeufe im DACH-Raum kommen von Mobilgeraeten.',
      },
      {
        name: '\u2696\ufe0f Impressum',
        tip: 'Ein vollstaendiges Impressum ist in DE/AT/CH Pflicht. Pruefe: Name, Anschrift, Kontakt, Handelsregister-Nr., USt-IdNr.',
      },
      {
        name: '\ud83d\udd12 Datenschutzerklaerung',
        tip: 'DSGVO-konforme Datenschutzerklaerung ist Pflicht. Nutze einen Generator wie e-recht24.de oder janolaw.',
      },
      {
        name: '\u26a1 Ladegeschwindigkeit',
        tip: 'Teste deine Ladezeit auf PageSpeed Insights (pagespeed.web.dev). Ziel: unter 3 Sekunden. Bilder komprimieren und unnoetige Apps entfernen.',
      },
      {
        name: '\ud83d\udcb3 Zahlungsmethoden',
        tip: 'Im DACH-Raum beliebt: PayPal, Klarna, Kreditkarte, SOFORT. Biete mindestens 3 Optionen an.',
      },
      {
        name: '\ud83d\udce6 Versandinformationen',
        tip: 'Zeige Versandkosten und Lieferzeiten prominent an. Kostenloser Versand ab einem Mindestbestellwert erhoht den AOV.',
      },
      {
        name: '\u2b50 Trust-Elemente',
        tip: 'Trusted Shops Siegel, Kundenbewertungen, Gaeste-Checkout und klare Rueckgabebedingungen erhoehen die Conversion Rate.',
      },
    ];

    const fields = checks.map(check => {
      if (check.passed !== undefined) {
        return {
          name: `${check.passed ? '\u2705' : '\u274c'} ${check.name}`,
          value: check.passed ? check.good : check.bad,
          inline: false,
        };
      }
      return {
        name: `\ud83d\udcdd ${check.name}`,
        value: check.tip,
        inline: false,
      };
    });

    const embed = createEmbed({
      title: '\ud83d\udd0d Shop-Review',
      description: `Analyse fuer **${url}**\n\nHier sind die wichtigsten Punkte fuer deinen Shop:`,
      fields,
      footer: 'EcomBot | Fuer eine detaillierte Analyse empfehlen wir professionelle Tools',
    });

    await interaction.editReply({ embeds: [embed] });
  },
};
