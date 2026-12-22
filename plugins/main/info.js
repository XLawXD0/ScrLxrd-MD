let handler = async (m, { conn, text, args, usedPrefix, plugins }) => {
  await m.reply(`*${global.botName}*\nOwner: ${global.nameowner}\nLibrary: scrlxrd-baileys\nRestapi: ${global.APIs.scrlxrd}`)
}
handler.help = ['info']
handler.tags = ['main']
handler.command = /^info$/i
module.exports = handler
