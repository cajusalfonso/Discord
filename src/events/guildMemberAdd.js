const { Events } = require('discord.js');
const { createEmbed } = require('../utils/embed');

module.exports = {
  name: Events.GuildMemberAdd,
  async execute(member) {
    const welcomeChannelId = process.env.WELCOME_CHANNEL_ID;
    if (!welcomeChannelId) return;

    const channel = member.guild.channels.cache.get(welcomeChannelId);
    if (!channel) return;

    const rulesChannelId = process.env.RULES_CHANNEL_ID;
    const rulesLink = rulesChannelId ? `<#${rulesChannelId}>` : 'dem Regeln-Channel';

    const embed = createEmbed({
      title: `\ud83d\udc4b Willkommen, ${member.user.username}!`,
      description: [
        `Hey ${member}, schoen dass du da bist! \ud83d\ude80`,
        '',
        'Willkommen in unserer **E-Commerce-Community** fuer den DACH-Raum!',
        '',
        '**Was dich hier erwartet:**',
        '\u2022 \ud83d\udca1 Austausch mit anderen E-Commerce-Unternehmern',
        '\u2022 \ud83d\udcda Wissen zu Shopify, Marketing & Steuern',
        '\u2022 \ud83d\udcc8 Aktuelle Trends und Nischen-Analysen',
        '\u2022 \ud83e\udd1d Networking und gemeinsames Wachsen',
        '',
        `**Bitte lies zuerst die Regeln in ${rulesLink}.**`,
        '',
        'Nutze `/hilfe` um alle Bot-Commands zu sehen!',
      ].join('\n'),
      footer: `Mitglied #${member.guild.memberCount} | EcomBot`,
    });

    try {
      await channel.send({ embeds: [embed] });
    } catch (error) {
      console.error(`Willkommensnachricht konnte nicht gesendet werden: ${error.message}`);
    }
  },
};
