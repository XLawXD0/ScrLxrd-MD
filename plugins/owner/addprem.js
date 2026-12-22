let handler = async (m, { text, usedPrefix, database }) => {
  const mentioned = m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]
  const parts = (text || '').trim().split(/\s+/)
  const targetNum = String(mentioned || parts[0] || '').replace(/\D/g, '')
  const dur = (parts[parts.length - 1] || '').toLowerCase()
  if (!targetNum || targetNum.length < 9)
    return m.reply('Format: *' + usedPrefix + 'addprem @user <durasi>*\nDurasi: 7d, 30d, 1bulan, permanen\nContoh: *' + usedPrefix + 'addprem @6281234567890 30d*')
  let ms
  if (/^(permanen|permanent|selamanya)$/.test(dur)) ms = 100 * 365 * 24 * 3600 * 1000
  else if (/^(\d+)d$/.test(dur)) ms = parseInt(dur) * 24 * 3600 * 1000
  else if (/^(\d+)bulan$/.test(dur)) ms = parseInt(dur) * 30 * 24 * 3600 * 1000
  else if (/^\d+$/.test(dur)) ms = parseInt(dur) * 24 * 3600 * 1000
  else ms = 30 * 24 * 3600 * 1000
  const target = database.getUser(targetNum + '@s.whatsapp.net')
  const base = Math.max(Date.now(), target.premiumUntil || 0)
  target.premiumUntil = base + ms
  database.save()
  await m.reply(`✅ Premium untuk ${target.name || targetNum} aktif s/d ${database.fmtDate(target.premiumUntil)}`)
}
handler.help = ['addprem @user <durasi>']
handler.tags = ['owner']
handler.command = /^addprem$/i
handler.owner = true
module.exports = handler
