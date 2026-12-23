let database = require('../../lib/database')
let handler = async (m, { conn, text, args, usedPrefix, plugins, user, isPremium }) => {
  user = user || database.getUser(m.sender)
  isPremium = isPremium ?? database.isPremium(user, m.sender)
  const groups = {}
  for (const [file, p] of Object.entries(plugins)) for (const h of [].concat(p.help || [])) (groups[(p.tags || ['main'])[0]] ||= []).push(h)
  const cats = Object.keys(groups).sort()
  const ikon = { ai:'🤖', cecan:'💖', downloader:'⬇️', game:'🎮', group:'👥', info:'ℹ️', main:'🏠', maker:'🎨', owner:'👑', random:'🎲', rpg:'⚔️', search:'🔎', stalk:'🕵️', sticker:'🖼️', tools:'🧰', premium:'💎' }
  const info = [
    `Halo, ${user.name || m.pushName || 'Kak'}`,
    ``,
    `┌≡ [ *${global.botName}* ]`,
    `│ Level: ${user.level} (${database.role(user.level)})`,
    `│ Exp: ${database.fmt(user.exp)}/${database.fmt(database.expNeeded(user.level))}`,
    `│ Money: ${database.fmt(user.money)}`,
    `│ Limit: ${isPremium ? '∞' : user.limit}`,
    `│ Premium: ${isPremium ? '✅' : '❌'}`,
    `│ Terdaftar: ${user.registered ? '✅ ' + new Date(user.regTime).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '❌ ' + usedPrefix + 'daftar'}`,
    `│ Prefix: ${usedPrefix}`,
    `└≡`
  ].join('\n')
  const cat = (args[0] || '').toLowerCase()
  if (cat === 'all') {
    const lines = [info]
    for (const c of cats) { lines.push(``, `├─「 ${(ikon[c] || '✨')} *${c.toUpperCase()}* 」`); for (const h of groups[c].sort()) lines.push(`│ ${usedPrefix}${h}`) }
    lines.push('╰─ ' + global.wm)
    return m.reply(lines.join('\n'))
  }
  if (cat && groups[cat]) {
    const lines = [info, ``, `├─「 *${cat.toUpperCase()}* 」`]
    for (const h of groups[cat].sort()) lines.push(`│ ${usedPrefix}${h}`)
    lines.push('╰─ ' + global.wm)
    return m.reply(lines.join('\n'))
  }
  try {
    const { sendSideButtons } = await import('scrlxrd-baileys')
    return await sendSideButtons(conn, m.chat, info, [
      { text: '👑 owner', id: usedPrefix + 'owner' },
      { text: '📋 pilih menu', sections: [{ title: `✦ PILIH KATEGORI (${cats.length}) ✦`, rows: [{ id: usedPrefix + 'menu all', title: '🌐 All Menu', description: '✦ tampilkan semua command' }, ...cats.map(c => ({ id: usedPrefix + 'menu ' + c, title: (ikon[c] || '✨') + ' ' + c.charAt(0).toUpperCase() + c.slice(1), description: '✦ ' + groups[c].length + ' command tersedia' }))] }] }
    ], global.wm, { quoted: m, jpegThumbnail: require('../../lib/thumbnail')() })
  } catch {
    const lines = [info]
    for (const c of cats) { lines.push(`├─「 *${c.toUpperCase()}* 」`); for (const h of groups[c].sort()) lines.push(`│ ${usedPrefix}${h}`) }
    lines.push('╰─ ' + global.wm)
    return m.reply(lines.join('\n'))
  }
}
handler.help = ['menu']
handler.tags = ['main']
handler.command = /^menu$/i
module.exports = handler
