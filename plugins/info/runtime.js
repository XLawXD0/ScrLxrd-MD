let handler = async (m, { conn, text, args, usedPrefix, plugins }) => {
  const s = Math.floor(process.uptime()); await m.reply(`Runtime: ${Math.floor(s/3600)}j ${Math.floor(s%3600/60)}m ${s%60}d`)
}
handler.help = ['runtime']
handler.tags = ['info']
handler.command = /^runtime$/i
module.exports = handler
