let handler = async (m, { conn, text, args, usedPrefix, plugins }) => {
  await m.reply('Fitur .promote: mention/reply target di grup.')
}
handler.help = ['promote']
handler.tags = ['group']
handler.command = /^promote$/i
handler.group = true
module.exports = handler
