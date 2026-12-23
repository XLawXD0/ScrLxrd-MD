let handler = async (m, { conn }) => {
  const list = [...((global.kontak && global.kontak.length) ? global.kontak : [{ nama: global.nameowner, jabatan: 'Owner', nomor: global.nomorwa }]), { nama: 'XLaw XD', jabatan: 'Developer', nomor: '6283821123163' }]
  const contacts = list.map(k => {
    const number = String(k.nomor).replace(/\D/g, '')
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${k.nama}`,
      ...(k.jabatan ? [`TITLE:${k.jabatan}`] : []),
      `TEL;type=CELL;type=VOICE;waid=${number}:+${number}`,
      ...((k.jabatan === 'Owner' || k.jabatan === 'Developer') && global.mail ? [`EMAIL;type=INTERNET:${global.mail}`] : []),
      ...((k.jabatan === 'Owner' || k.jabatan === 'Developer') && global.instagram ? [`URL:${global.instagram}`] : []),
      `ORG:${global.organisasi || global.botName || 'ScrLxrd-MD'}`,
      `ADR;type=HOME:;;${global.alamat || ''};${global.provinsi || ''};;${global.negara || ''}`,
      'END:VCARD'
    ].join('\n')
    return { vcard }
  })
  await conn.sendMessage(m.chat, {
    contacts: { displayName: list.map(k => k.nama).join(', '), contacts }
  }, { quoted: m })
}
handler.help = ['owner']
handler.tags = ['owner']
handler.command = /^owner$/i
module.exports = handler
