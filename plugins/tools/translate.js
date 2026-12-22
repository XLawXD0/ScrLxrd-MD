let handler = async (m, { conn, text }) => {
  if (!text) throw 'Contoh: .translate <text>'
  let url = global.API('scrlxrd', '/api/tools/translate', { text: text }, 'apikey')
  let res = await fetch(url, { headers: { 'x-api-key': global.APIKeys[global.APIs.scrlxrd] || '' } })
  let type = res.headers.get('content-type') || ''
  if (type.startsWith('image/')) return conn.sendMessage(m.chat, { image: Buffer.from(await res.arrayBuffer()), caption: '✅ translate' }, { quoted: m })
  let data = type.includes('json') ? await res.json() : await res.text()
  let result = data?.result ?? data?.data ?? data
  await m.reply((typeof result === 'string' ? result : JSON.stringify(result, null, 2)).slice(0, 3000))
}
handler.help = ['translate']
handler.tags = ['tools']
handler.command = /^translate$/i
module.exports = handler
