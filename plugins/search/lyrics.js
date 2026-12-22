'use strict'

module.exports = {
  name: 'lyrics',
  description: 'Cari lirik lagu lewat restapi',
  category: 'search',
  async run({ api, msg, reply }) {
    const input = msg.text.split(/\s+/).slice(1).join(' ')
    if (!input) return reply('Contoh: .lyrics <q>')
    const data = await api.get('/search/lyrics', { q: input })
    const result = data.result || data.data || data
    const link = result.download || result.url || result.link || result.dl_url
    await reply(link ? `✅ ${result.title || 'lyrics'}\n${link}` : (result.answer || result.text || JSON.stringify(result, null, 2)).toString().slice(0, 1500))
  }
}
