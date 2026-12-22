let handler = async (m, { user, isPremium, database }) => {
  await m.reply(`💰 *Balance*\nMoney: ${database.fmt(user.money)}\nExp: ${database.fmt(user.exp)} (Level ${user.level})\nLimit: ${isPremium ? '∞ (Premium)' : user.limit}`)
}
handler.help = ['balance']
handler.tags = ['rpg']
handler.command = /^(balance|bal|money|dompet)$/i
handler.register = true
module.exports = handler
