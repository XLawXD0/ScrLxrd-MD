let handler = async (m, { conn, text, args, usedPrefix, plugins }) => {
  if (!text) throw 'Contoh: .broadcast <text>'; await m.reply('Broadcast: ' + text)
}
handler.help = ['broadcast']
handler.tags = ['owner']
handler.command = /^broadcast$/i
handler.owner = true
module.exports = handler
