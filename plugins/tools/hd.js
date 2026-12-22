'use strict'

module.exports = {
  name: 'hd',
  description: 'HD-kan gambar lewat restapi',
  category: 'tools',
  async run({ api, msg, reply }) {
    const input = msg.text.split(/\s+/).slice(1).join(' ')
    if (!input) return reply('Contoh: .hd <url>')
    const data = await api.get('/tools/hd', { url: input })
    const result = data.result || data.data || data
    const link = result.download || result.url || result.link || result.dl_url
    await reply(link ? `✅ ${result.title || 'hd'}\n${link}` : (result.answer || result.text || JSON.stringify(result, null, 2)).toString().slice(0, 1500))
  }
}
