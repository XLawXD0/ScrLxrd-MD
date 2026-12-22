let handler = async (m, { conn, text, args, usedPrefix, plugins }) => {
  await m.reply('🏓 Pong! ' + (Date.now() - (global.timestamp?.start || Date.now())) + 'ms uptime')
}
handler.help = ['ping']
handler.tags = ['main']
handler.command = /^ping$/i
module.exports = handler
