const AGE_RANGES = [
  { label: '10-12 tahun', value: '10-12', age: 11 },
  { label: '13-17 tahun', value: '13-17', age: 15 },
  { label: '18-24 tahun', value: '18-24', age: 21 },
  { label: '25-34 tahun', value: '25-34', age: 29 },
  { label: '35+ tahun', value: '35+', age: 35 }
]

async function sendButtons(conn, m, text, buttons) {
  try {
    const { sendNativeButtons } = await import('scrlxrd-baileys')
    await sendNativeButtons(conn, m.chat, text, buttons, global.wm, { quoted: m })
  } catch {
    await m.reply(text + '\n\n' + buttons.map(b => '• ' + b.id).join('\n'))
  }
}

function finish(m, user, database, usedPrefix, name, age, ageRange, gender) {
  user.name = name
  user.age = age
  user.ageRange = ageRange || ''
  user.gender = gender
  user.registered = true
  user.regTime = Date.now()
  delete user.regStep
  delete user.regAge
  delete user.regAgeRange
  user.money += 1000
  user.limit += 10
  database.save()
  return m.reply(`✅ *Pendaftaran Berhasil*\n\nNama: ${name}\nUmur: ${ageRange || age}\nGender: ${gender === 'M' ? 'Male' : 'Female'}\nBonus: +1.000 money, +10 limit\n\nCek profil: *${usedPrefix}profile*`)
}

let handler = async (m, { conn, text, command, usedPrefix, user, database }) => {
  if (user.registered) return m.reply('Kamu sudah terdaftar.\nCek profil: *' + usedPrefix + 'profile*')

  // langkah 2: pilih rentang umur dari tombol
  if (command === 'daftar-age') {
    const range = AGE_RANGES.find(r => r.value === (text || '').trim())
    if (!range) return m.reply('Pilih rentang umur dari tombol, atau daftar manual: *' + usedPrefix + 'daftar nama.umur.M*')
    user.regStep = 'gender'
    user.regAge = range.age
    user.regAgeRange = range.value
    database.save()
    return sendButtons(conn, m,
      `Halo ${m.pushName || 'kak'}, umur ${range.label} dicatat.\nTerakhir, pilih gender kamu:`,
      [
        { text: '♂️ Male (M)', id: usedPrefix + 'daftar-gender M' },
        { text: '♀️ Female (F)', id: usedPrefix + 'daftar-gender F' }
      ])
  }

  // langkah 3: pilih gender dari tombol, nama dari pushname WhatsApp
  if (command === 'daftar-gender') {
    const gender = (text || '').trim().toUpperCase()
    if (!['M', 'F'].includes(gender) || !user.regAge)
      return m.reply('Mulai dari awal ya: *' + usedPrefix + 'daftar*')
    return finish(m, user, database, usedPrefix, m.pushName || 'User', user.regAge, user.regAgeRange, gender)
  }

  // manual: .daftar nama.umur.gender
  if ((text || '').trim()) {
    let [name, age, gender] = text.split('.')
    name = (name || '').trim()
    age = parseInt(age)
    gender = (gender || '').trim().toUpperCase()
    if (!name || !age || !['M', 'F'].includes(gender))
      return m.reply('Format salah.\nContoh: *' + usedPrefix + 'daftar nama.umur.gender*\n*' + usedPrefix + 'daftar Budi.20.M*\nGender: M = Male, F = Female\n\nAtau ketik *' + usedPrefix + 'daftar* saja untuk daftar pakai tombol.')
    if (age < 5 || age > 100) return m.reply('Umur tidak valid (5-100).')
    return finish(m, user, database, usedPrefix, name, age, '', gender)
  }

  // langkah 1: .daftar tanpa argumen -> tombol rentang umur
  user.regStep = 'age'
  database.save()
  return sendButtons(conn, m,
    `Halo ${m.pushName || 'kak'}, selamat datang di *${global.botName}*!\nNama kamu diambil dari nama WhatsApp.\nPilih rentang umur kamu:`,
    AGE_RANGES.map(r => ({ text: r.label, id: usedPrefix + 'daftar-age ' + r.value })))
}
handler.help = ['daftar']
handler.tags = ['rpg']
handler.command = /^(daftar|register|reg|daftar-age|daftar-gender)$/i
module.exports = handler
