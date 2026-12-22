'use strict'

module.exports = {
  name: 'instagram',
  description: 'Download Instagram lewat restapi',
  category: 'downloader',
  async run({ api, msg, reply }) {
    const input = msg.text.split(/\s+/).slice(1).join(' ')
    if (!input) return reply('Contoh: .instagram <url>')
    const data = await api.get('/downloader/instagram', { url: input })
    const result = data.result || data.data || data
    const link = result.download || result.url || result.link || result.dl_url
    await reply(link ? `✅ ${result.title || 'instagram'}\n${link}` : (result.answer || result.text || JSON.stringify(result, null, 2)).toString().slice(0, 1500))
  }
}
