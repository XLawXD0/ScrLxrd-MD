let handler = async (m, { conn, text, args, usedPrefix, plugins }) => {
  await m.reply('Fitur .kick: mention/reply target di grup.')
}
handler.help = ['kick']
handler.tags = ['group']
handler.command = /^kick$/i
handler.group = true
module.exports = handler
