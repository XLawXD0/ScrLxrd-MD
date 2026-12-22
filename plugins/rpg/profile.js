let handler = async (m, { usedPrefix, user, isPremium, database }) => {
  const need = database.expNeeded(user.level)
  await m.reply([
    '╭─「 *PROFILE* 」',
    '│ Nama: ' + (user.name || m.pushName || '-'),
    '│ Umur: ' + (user.ageRange || user.age || '-') + ' | Gender: ' + (user.gender === 'M' ? 'Male' : user.gender === 'F' ? 'Female' : '-'),
    '│ Nomor: ' + database.num(m.sender),
    '│ Level: ' + user.level + ' (' + database.role(user.level) + ')',
    '│ Exp: ' + database.fmt(user.exp) + ' / ' + database.fmt(need),
    '│ Money: ' + database.fmt(user.money),
    '│ Limit: ' + (isPremium ? '∞ (Premium)' : user.limit),
    '│ Premium: ' + (isPremium ? '✅ ' + (user.premiumUntil > Date.now() ? 's/d ' + database.fmtDate(user.premiumUntil) : 'Aktif') : '❌'),
    '│ Terdaftar: ' + (user.registered ? '✅' : '❌ (' + usedPrefix + 'daftar nama.umur.gender)'),
    '╰─ ' + global.wm
  ].join('\n'))
}
handler.help = ['profile']
handler.tags = ['rpg']
handler.command = /^(profile|profil|me)$/i
handler.register = true
module.exports = handler
