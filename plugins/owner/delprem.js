let handler = async (m, { text, usedPrefix, database }) => {
  const mentioned = m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]
  const targetNum = String(mentioned || (text || '').trim().split(/\s+/)[0] || '').replace(/\D/g, '')
  if (!targetNum || targetNum.length < 9)
    return m.reply('Format: *' + usedPrefix + 'delprem @user*')
  const target = database.getUser(targetNum + '@s.whatsapp.net')
  target.premiumUntil = 0
  database.save()
  await m.reply('✅ Premium ' + (target.name || targetNum) + ' dihapus.')
}
handler.help = ['delprem @user']
handler.tags = ['owner']
handler.command = /^delprem$/i
handler.owner = true
module.exports = handler
