let handler = async (m, { text, usedPrefix, user, database }) => {
  const mentioned = m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]
  const parts = (text || '').trim().split(/\s+/)
  const amount = parseInt(parts[parts.length - 1])
  const targetRaw = mentioned || (parts[0] || '')
  const targetNum = String(targetRaw).replace(/\D/g, '')
  if (!targetNum || targetNum.length < 9 || !amount || amount < 1)
    return m.reply('Format: *' + usedPrefix + 'transfer @user <jumlah>*\nContoh: *' + usedPrefix + 'transfer @6281234567890 500*')
  if (targetNum === database.num(m.sender)) return m.reply('Tidak bisa transfer ke diri sendiri.')
  if (user.money < amount) return m.reply('Money tidak cukup. Money kamu: ' + database.fmt(user.money))
  const target = database.getUser(targetNum + '@s.whatsapp.net')
  user.money -= amount
  target.money += amount
  database.save()
  await m.reply(`✅ Transfer ${database.fmt(amount)} money ke ${target.name || targetNum} berhasil.\nMoney tersisa: ${database.fmt(user.money)}`)
}
handler.help = ['transfer @user <jumlah>']
handler.tags = ['rpg']
handler.command = /^(transfer|tf)$/i
handler.register = true
module.exports = handler
