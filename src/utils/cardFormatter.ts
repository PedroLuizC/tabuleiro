import { CardData } from '../store/useGameStore';

export const formatCardToMarkdown = (card: CardData): string => {
  let text = `**[${card.type}] ${card.name}**`;
  
  const subInfo = [];
  if (card.clan) subInfo.push(card.clan);
  if (card.tier) subInfo.push(`Tier ${card.tier}`);
  if (card.toolType) subInfo.push(card.toolType);
  if (subInfo.length > 0) text += ` *(${subInfo.join(' • ')})*\n`;
  else text += `\n`;

  if (card.stats) {
    const s = card.stats;
    text += `❤️ HP: ${s.hp || 0} | 💧 MP: ${s.mana || 0} | 🧠 INT: ${s.int || 0} | ⚔️ POD: ${s.pod || 0} | 🛡️ DEF: ${s.def || 0} | 👟 AGI: ${s.agi || 0}\n`;
  }
  
  if (card.uses) text += `⚙️ **Usos:** ${card.uses}\n`;
  if (card.attackType) text += `🎯 **Ataque:** ${card.attackType}\n`;
  if (card.isUnion) text += `👥 **União:** Requer ${card.unionReq} Peças\n`;

  text += `---\n`;

  if (card.abilities && card.abilities.length > 0) {
    card.abilities.forEach(ab => {
      text += `🔹 **${ab.name}** [${ab.type}]: ${ab.description}\n`;
    });
  } else if (card.description) {
    text += `📜 ${card.description}\n`;
  }

  if (card.lore) {
    text += `\n*"${card.lore}"*`;
  }

  return text;
};