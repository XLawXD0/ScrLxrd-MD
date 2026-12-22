let handler = async (m, { conn, text, args, usedPrefix, plugins }) => {
  await m.reply(String(eval(text)).slice(0,2000))
}
handler.help = ['eval']
handler.tags = ['owner']
handler.command = /^eval$/i
handler.owner = true
module.exports = handler
