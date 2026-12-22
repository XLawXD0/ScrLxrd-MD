let handler = async (m, { user, isPremium, database }) => {
  const today = database.today()
  if (user.lastDaily === today) return m.reply('Kamu sudah klaim daily hari ini. Balik lagi besok ya.')
  user.lastDaily = today
  const money = (isPremium ? 2000 : 1000) + user.level * 50
  const exp = isPremium ? 100 : 50
  user.money += money
  user.exp += exp
  database.save()
  await m.reply(`🎁 *Daily Claim*\n+${database.fmt(money)} money\n+${exp} exp${isPremium ? '\n(Bonus Premium 2x)' : ''}`)
}
handler.help = ['daily']
handler.tags = ['rpg']
handler.command = /^(daily|harian)$/i
handler.register = true
module.exports = handler
