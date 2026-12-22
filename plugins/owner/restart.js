let handler = async (m, { conn, text, args, usedPrefix, plugins }) => {
  await m.reply('Restart...'); process.exit(0)
}
handler.help = ['restart']
handler.tags = ['owner']
handler.command = /^restart$/i
handler.owner = true
module.exports = handler
