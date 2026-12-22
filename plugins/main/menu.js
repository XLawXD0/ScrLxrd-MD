let database = require('../../lib/database')
let handler = async (m, { conn, text, args, usedPrefix, plugins, user, isPremium }) => {
  user = user || database.getUser(m.sender)
  isPremium = isPremium ?? database.isPremium(user, m.sender)
  const groups = {}
  for (const [file, p] of Object.entries(plugins)) for (const h of [].concat(p.help || [])) (groups[(p.tags || ['main'])[0]] ||= []).push(h)
  let lines = [
    `╭─「 *${global.botName}* 」`,
    `│ Halo, ${user.name || database.num(m.sender)}`,
    `│ Level: ${user.level} (${database.role(user.level)}) | Exp: ${database.fmt(user.exp)}/${database.fmt(database.expNeeded(user.level))}`,
    `│ Money: ${database.fmt(user.money)} | Limit: ${isPremium ? '∞' : user.limit}`,
    `│ Premium: ${isPremium ? '✅' : '❌'} | Terdaftar: ${user.registered ? '✅' : '❌ ' + usedPrefix + 'daftar nama.umur.gender'}`,
    `│ Prefix: ${usedPrefix}`
  ]
  for (const cat of Object.keys(groups).sort()) { lines.push(`├─「 *${cat.toUpperCase()}* 」`); for (const h of groups[cat].sort()) lines.push(`│ ${usedPrefix}${h}`) }
  lines.push('╰─ ' + global.wm)
  await m.reply(lines.join('\n'))
}
handler.help = ['menu']
handler.tags = ['main']
handler.command = /^menu$/i
module.exports = handler
