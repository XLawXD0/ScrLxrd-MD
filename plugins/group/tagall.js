let handler = async (m, { conn, text, args, usedPrefix, plugins }) => {
  await m.reply(text || 'Halo semua!')
}
handler.help = ['tagall']
handler.tags = ['group']
handler.command = /^tagall$/i
handler.group = true
module.exports = handler
