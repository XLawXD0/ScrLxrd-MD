let handler = async (m, { user, database }) => {
  const need = database.expNeeded(user.level)
  if (user.exp < need) return m.reply(`Exp belum cukup.\nExp: ${database.fmt(user.exp)} / ${database.fmt(need)}\nKurang ${database.fmt(need - user.exp)} exp lagi.`)
  user.exp -= need
  user.level += 1
  const reward = user.level * 200
  user.money += reward
  user.limit += 5
  database.save()
  await m.reply(`🎉 *LEVEL UP!*\nLevel ${user.level - 1} → ${user.level} (${database.role(user.level)})\nBonus: +${database.fmt(reward)} money, +5 limit`)
}
handler.help = ['levelup']
handler.tags = ['rpg']
handler.command = /^(levelup|lvlup)$/i
handler.register = true
module.exports = handler
