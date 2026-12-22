let handler = async (m, { conn, text, args, usedPrefix, plugins }) => {
  const t = Date.now(); await m.reply('Speed: ' + (Date.now()-t) + 'ms')
}
handler.help = ['speed']
handler.tags = ['info']
handler.command = /^speed$/i
module.exports = handler
