let handler = async (m, { usedPrefix, user, database }) => {
  if (!user.registered) return m.reply('Kamu belum terdaftar.')
  user.registered = false
  user.name = ''
  user.age = 0
  user.gender = ''
  user.regTime = 0
  database.save()
  await m.reply('Pendaftaran dihapus. Money/exp/limit tetap tersimpan.\nDaftar lagi: *' + usedPrefix + 'daftar nama.umur.gender*')
}
handler.help = ['unreg']
handler.tags = ['rpg']
handler.command = /^(unreg|unregister)$/i
handler.register = true
module.exports = handler
