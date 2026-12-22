let handler = async (m, { conn, text, args }) => {
  const params = {}
  const keys = ["video"]
  if (keys.length === 1) {
    if (!text) throw 'Contoh: .hdvideo <' + keys[0] + '>'
    params[keys[0]] = text
  } else if (keys.length > 1) {
    const parts = text.includes('|') ? text.split('|').map(s => s.trim()) : args
    if (!parts[0]) throw 'Contoh: .hdvideo ' + keys.map(k => '<' + k + '>').join('|')
    keys.forEach((k, i) => { if (parts[i]) params[k] = parts[i] })
  }
  throw 'Fitur ini butuh upload file ke restapi, kirim lewat docs restapi untuk sekarang.'
  let url = global.API('scrlxrd', '/api/ai/hdvideo', params, 'apikey')
  let res = await fetch(url, { headers: { 'x-api-key': global.APIKeys[global.APIs.scrlxrd] || '' } })
  let type = res.headers.get('content-type') || ''
  if (type.startsWith('image/')) return conn.sendMessage(m.chat, { image: Buffer.from(await res.arrayBuffer()), caption: '✅ hdvideo' }, { quoted: m })
  let data = type.includes('json') ? await res.json() : await res.text()
  let result = data?.result ?? data?.data ?? data
  let out = typeof result === 'string' ? result : JSON.stringify(result, null, 2)
  await m.reply(out.slice(0, 3000))
}
handler.help = ['hdvideo']
handler.tags = ['ai']
handler.command = /^hdvideo$/i
module.exports = handler
