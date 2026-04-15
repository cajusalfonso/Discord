const fs = require('fs');
const path = require('path');

const XP_FILE = path.join(__dirname, '..', 'data', 'xp.json');

function loadXpData() {
  if (!fs.existsSync(XP_FILE)) {
    fs.writeFileSync(XP_FILE, JSON.stringify({}, null, 2));
    return {};
  }
  return JSON.parse(fs.readFileSync(XP_FILE, 'utf-8'));
}

function saveXpData(data) {
  fs.writeFileSync(XP_FILE, JSON.stringify(data, null, 2));
}

function addXp(userId) {
  const data = loadXpData();
  if (!data[userId]) {
    data[userId] = { xp: 0, level: 0 };
  }

  const gained = Math.floor(Math.random() * 5) + 1;
  data[userId].xp += gained;

  const newLevel = Math.floor(data[userId].xp / 100);
  const leveledUp = newLevel > data[userId].level;
  data[userId].level = newLevel;

  saveXpData(data);

  return { xp: data[userId].xp, level: newLevel, leveledUp, gained };
}

function getXp(userId) {
  const data = loadXpData();
  return data[userId] || { xp: 0, level: 0 };
}

module.exports = { addXp, getXp };
