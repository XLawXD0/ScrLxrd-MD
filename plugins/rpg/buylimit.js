let handler = async (m, { args, usedPrefix, user, isPremium, database }) => {
  if (isPremium) return m.reply('Kamu Premium, limit tanpa batas. Tidak perlu beli limit.')
  const price = global.limitPrice ?? 500
  const amount = Math.max(1, parseInt(args[0]) || 1)
  const total = price * amount
  if (user.money < total) return m.reply(`Money tidak cukup.\nHarga: ${database.fmt(price)} money/limit\n${amount} limit = ${database.fmt(total)} money\nMoney kamu: ${database.fmt(user.money)}\n\nContoh: *${usedPrefix}buylimit 5*`)
  user.money -= total
  user.limit += amount
  database.save()
  await m.reply(`✅ Beli ${amount} limit seharga ${database.fmt(total)} money.\nLimit sekarang: ${user.limit}\nMoney tersisa: ${database.fmt(user.money)}`)
}
handler.help = ['buylimit <jumlah>']
handler.tags = ['rpg']
handler.command = /^(buylimit|belilimit)$/i
handler.register = true
module.exports = handler
