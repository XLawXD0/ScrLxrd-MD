let handler = async (m, { conn, text, args, usedPrefix, plugins }) => {
  await m.reply(text || 'Halo semua!')
}
handler.help = ['hidetag']
handler.tags = ['group']
handler.command = /^hidetag$/i
handler.group = true
module.exports = handler
