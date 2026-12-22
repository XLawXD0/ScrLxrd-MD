let handler = async (m, { user, isPremium, database }) => {
  const cd = 60 * 60 * 1000
  const left = user.lastClaim + cd - Date.now()
  if (left > 0) return m.reply('Claim lagi dalam ' + Math.ceil(left / 60000) + ' menit.')
  user.lastClaim = Date.now()
  const money = (isPremium ? 400 : 200) + Math.floor(Math.random() * 100)
  const exp = 20
  user.money += money
  user.exp += exp
  database.save()
  await m.reply(`🎁 *Claim*\n+${database.fmt(money)} money\n+${exp} exp`)
}
handler.help = ['claim']
handler.tags = ['rpg']
handler.command = /^(claim|klaim)$/i
handler.register = true
module.exports = handler
