let handler = async (m, { conn, text }) => {
  if (!text) throw 'Contoh: .removebg <url>'
  let url = global.API('scrlxrd', '/api/ai/removebg', { url: text }, 'apikey')
  let res = await fetch(url, { headers: { 'x-api-key': global.APIKeys[global.APIs.scrlxrd] || '' } })
  let type = res.headers.get('content-type') || ''
  if (type.startsWith('image/')) return conn.sendMessage(m.chat, { image: Buffer.from(await res.arrayBuffer()), caption: '✅ removebg' }, { quoted: m })
  let data = type.includes('json') ? await res.json() : await res.text()
  let result = data?.result ?? data?.data ?? data
  await m.reply((typeof result === 'string' ? result : JSON.stringify(result, null, 2)).slice(0, 3000))
}
handler.help = ['removebg']
handler.tags = ['tools']
handler.command = /^removebg$/i
module.exports = handler
