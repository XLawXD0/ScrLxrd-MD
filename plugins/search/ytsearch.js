let handler = async (m, { conn, text }) => {
  if (!text) throw 'Contoh: .ytsearch <q>'
  let url = global.API('scrlxrd', '/api/search/youtube', { q: text }, 'apikey')
  let res = await fetch(url, { headers: { 'x-api-key': global.APIKeys[global.APIs.scrlxrd] || '' } })
  let type = res.headers.get('content-type') || ''
  if (type.startsWith('image/')) return conn.sendMessage(m.chat, { image: Buffer.from(await res.arrayBuffer()), caption: '✅ ytsearch' }, { quoted: m })
  let data = type.includes('json') ? await res.json() : await res.text()
  let result = data?.result ?? data?.data ?? data
  await m.reply((typeof result === 'string' ? result : JSON.stringify(result, null, 2)).slice(0, 3000))
}
handler.help = ['ytsearch']
handler.tags = ['search']
handler.command = /^ytsearch$/i
module.exports = handler
