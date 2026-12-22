let handler = async (m, { conn, text, args }) => {
  const params = {}
  const keys = ["title", "artist", "cover", "appleIcon", "currentTime", "totalTime", "progress", "color1", "color2", "color3"]
  if (keys.length === 1) {
    if (!text) throw 'Contoh: .musiccard <' + keys[0] + '>'
    params[keys[0]] = text
  } else if (keys.length > 1) {
    const parts = text.includes('|') ? text.split('|').map(s => s.trim()) : args
    if (!parts[0]) throw 'Contoh: .musiccard ' + keys.map(k => '<' + k + '>').join('|')
    keys.forEach((k, i) => { if (parts[i]) params[k] = parts[i] })
  }
  
  let url = global.API('scrlxrd', '/api/maker/musiccard', params, 'apikey')
  let res = await fetch(url, { headers: { 'x-api-key': global.APIKeys[global.APIs.scrlxrd] || '' } })
  let type = res.headers.get('content-type') || ''
  if (type.startsWith('image/')) return conn.sendMessage(m.chat, { image: Buffer.from(await res.arrayBuffer()), caption: '✅ musiccard' }, { quoted: m })
  let data = type.includes('json') ? await res.json() : await res.text()
  let result = data?.result ?? data?.data ?? data
  let out = typeof result === 'string' ? result : JSON.stringify(result, null, 2)
  await m.reply(out.slice(0, 3000))
}
handler.help = ['musiccard']
handler.tags = ['maker']
handler.command = /^musiccard$/i
module.exports = handler
