let handler = async (m, { conn, text, args, usedPrefix, plugins }) => {
  await m.reply('Owner: ' + global.nameowner + '\nwa.me/' + global.nomorwa)
}
handler.help = ['owner']
handler.tags = ['owner']
handler.command = /^owner$/i
module.exports = handler
