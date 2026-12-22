let handler = async (m, { database }) => {
  const users = Object.entries(database.db.users)
    .filter(([, u]) => u && (u.exp > 0 || u.money > 0))
    .sort((a, b) => (b[1].level - a[1].level) || (b[1].exp - a[1].exp))
    .slice(0, 10)
  if (!users.length) return m.reply('Belum ada data leaderboard.')
  const medal = ['🥇', '🥈', '🥉']
  let lines = ['🏆 *LEADERBOARD*']
  users.forEach(([jid, u], i) => {
    lines.push(`${medal[i] || (i + 1) + '.'} ${u.name || database.num(jid)} — Lv.${u.level} | Exp ${database.fmt(u.exp)} | Money ${database.fmt(u.money)}`)
  })
  await m.reply(lines.join('\n'))
}
handler.help = ['leaderboard']
handler.tags = ['rpg']
handler.command = /^(leaderboard|lb|top)$/i
handler.register = true
module.exports = handler
