let handler = async (m, { text, usedPrefix, user, database }) => {
  if (user.registered) return m.reply('Kamu sudah terdaftar.\nCek profil: *' + usedPrefix + 'profile*')
  let [name, age, gender] = (text || '').split('.')
  name = (name || '').trim()
  age = parseInt(age)
  gender = (gender || '').trim().toUpperCase()
  if (!name || !age || !['L','P'].includes(gender)) return m.reply('Format salah.\nContoh: *' + usedPrefix + 'daftar nama.umur.gender*\n*' + usedPrefix + 'daftar Budi.20.L*\nGender: L = Laki-laki, P = Perempuan')
  if (age < 5 || age > 100) return m.reply('Umur tidak valid (5-100).')
  user.name = name
  user.age = age
  user.gender = gender
  user.registered = true
  user.regTime = Date.now()
  user.money += 1000
  user.limit += 10
  database.save()
  await m.reply(`✅ *Pendaftaran Berhasil*\n\nNama: ${name}\nUmur: ${age}\nGender: ${gender === 'L' ? 'Laki-laki' : 'Perempuan'}\nBonus: +1.000 money, +10 limit\n\nCek profil: *${usedPrefix}profile*`)
}
handler.help = ['daftar nama.umur.gender']
handler.tags = ['rpg']
handler.command = /^(daftar|register|reg)$/i
module.exports = handler
