const { EmbedBuilder } = require('discord.js');

const BRAND_COLOR = 0x6C63FF;

function createEmbed({ title, description, fields, footer, thumbnail, url }) {
  const embed = new EmbedBuilder().setColor(BRAND_COLOR).setTimestamp();

  if (title) embed.setTitle(title);
  if (description) embed.setDescription(description);
  if (fields) embed.addFields(fields);
  if (footer) embed.setFooter({ text: footer });
  if (thumbnail) embed.setThumbnail(thumbnail);
  if (url) embed.setURL(url);

  return embed;
}

module.exports = { createEmbed, BRAND_COLOR };
