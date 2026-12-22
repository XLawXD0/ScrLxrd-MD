const AGE_SECTIONS = [
  { title: 'Anak & Remaja', rows: [
    { label: '5-9 tahun', value: '5-9', age: 7 },
    { label: '10-12 tahun', value: '10-12', age: 11 },
    { label: '13-15 tahun', value: '13-15', age: 14 },
    { label: '16-17 tahun', value: '16-17', age: 16 }
  ] },
  { title: 'Dewasa', rows: [
    { label: '18-20 tahun', value: '18-20', age: 19 },
    { label: '21-24 tahun', value: '21-24', age: 22 },
    { label: '25-29 tahun', value: '25-29', age: 27 },
    { label: '30-34 tahun', value: '30-34', age: 32 },
    { label: '35-39 tahun', value: '35-39', age: 37 },
    { label: '40-49 tahun', value: '40-49', age: 44 },
    { label: '50+ tahun', value: '50+', age: 50 }
  ] }
]
const AGE_RANGES = AGE_SECTIONS.flatMap(sec => sec.rows)

async function sendList(conn, m, text, buttonText, sections) {
  try {
    const { sendListMessage } = await import('scrlxrd-baileys')
    await sendListMessage(conn, m.chat, text, buttonText, sections, global.wm, { quoted: m })
  } catch {
    const rows = sections.flatMap(sec => sec.rows)
    await m.reply(text + '\n\n' + rows.map(r => '• ' + r.id).join('\n'))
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
  delete user.regName
  delete user.regAge
  delete user.regAgeRange
  delete user.regStepAt
  user.money += 1000
  user.limit += 10
  database.save()
  return m.reply(`✅ *Pendaftaran Berhasil*\n\nNama: ${name}\nUmur: ${ageRange || age}\nGender: ${gender === 'M' ? 'Male' : 'Female'}\nBonus: +1.000 money, +10 limit\n\nCek profil: *${usedPrefix}profile*`)
}

let handler = async (m, { conn, text, command, usedPrefix, user, database }) => {
  if (user.registered) return m.reply('Kamu sudah terdaftar.\nCek profil: *' + usedPrefix + 'profile*')

  // langkah 2: nama manual dari balasan teks
  if (command === 'daftar-name') {
    if (user.regStep !== 'name') return
    const name = (text || '').split('\n')[0].trim().replace(/\s+/g, ' ')
    if (name.length < 2 || name.length > 30)
      return m.reply('Nama harus 2-30 karakter.\nKetik nama kamu lagi ya:')
    user.regName = name
    user.regStep = 'age'
    user.regStepAt = Date.now()
    database.save()
    return sendList(conn, m,
      `Halo ${name}, nama dicatat.\nPencet tombol di bawah untuk memilih umur kamu:`,
      'Pilih Umur',
      AGE_SECTIONS.map(sec => ({ title: sec.title, rows: sec.rows.map(r => ({ id: usedPrefix + 'daftar-age ' + r.value, title: r.label, description: 'Umur ' + r.value + ' tahun' })) })))
  }

  // langkah 3: pilih rentang umur dari tombol
  if (command === 'daftar-age') {
    if (!user.regName || user.regStep !== 'age') return
    const range = AGE_RANGES.find(r => r.value === (text || '').trim())
    if (!range) return m.reply('Pilih umur dari daftar, atau daftar manual: *' + usedPrefix + 'daftar nama.umur.M*')
    user.regStep = 'gender'
    user.regStepAt = Date.now()
    user.regAge = range.age
    user.regAgeRange = range.value
    database.save()
    return sendList(conn, m,
      `Halo ${user.regName}, umur ${range.label} dicatat.\nTerakhir, pencet tombol di bawah untuk memilih gender kamu:`,
      'Pilih Gender',
      [{ title: 'Gender', rows: [
        { id: usedPrefix + 'daftar-gender M', title: '♂️ Male (M)', description: 'Laki-laki' },
        { id: usedPrefix + 'daftar-gender F', title: '♀️ Female (F)', description: 'Perempuan' }
      ] }])
  }

  // langkah 4: pilih gender dari tombol, nama dari isian manual
  if (command === 'daftar-gender') {
    const gender = (text || '').trim().toUpperCase()
    if (!['M', 'F'].includes(gender) || !user.regAge || !user.regName || user.regStep !== 'gender') return
    return finish(m, user, database, usedPrefix, user.regName, user.regAge, user.regAgeRange, gender)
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

  // langkah 1: .daftar tanpa argumen -> tanya nama (manual), lalu tombol umur & gender
  user.regStep = 'name'
  user.regStepAt = Date.now()
  delete user.regName
  delete user.regAge
  delete user.regAgeRange
  database.save()
  return m.reply(`Halo kak, selamat datang di *${global.botName}*!\n\nSiapa nama kamu?\nKetik nama kamu, contoh: *Budi*`)
}
handler.help = ['daftar']
handler.tags = ['rpg']
handler.command = /^(daftar|register|reg|daftar-name|daftar-age|daftar-gender)$/i
module.exports = handler
