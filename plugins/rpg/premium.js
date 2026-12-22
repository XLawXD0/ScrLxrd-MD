let handler = async (m, { user, isPremium, database }) => {
  const p = (global.prices || {}).premium || {}
  let lines = ['👑 *PREMIUM*', '']
  if (isPremium) {
    lines.push('Status: ✅ Premium aktif')
    if (user.premiumUntil > Date.now()) lines.push('Berakhir: ' + database.fmtDate(user.premiumUntil))
  } else lines.push('Status: ❌ Belum Premium')
  lines.push('', 'Keuntungan Premium:', '• Limit tanpa batas', '• Daily & claim 2x', '• Fitur khusus Premium', '')
  if (p.monthly) lines.push('Harga: Rp' + database.fmt(p.monthly) + '/bulan' + (p.permanent ? ', Rp' + database.fmt(p.permanent) + ' permanen' : ''))
  lines.push('Beli hubungi owner: wa.me/' + (global.nomorwa || ''))
  await m.reply(lines.join('\n'))
}
handler.help = ['premium']
handler.tags = ['rpg']
handler.command = /^(premium|cekprem|prem)$/i
module.exports = handler
