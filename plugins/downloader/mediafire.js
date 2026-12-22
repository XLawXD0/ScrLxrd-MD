'use strict'

module.exports = {
  name: 'mediafire',
  description: 'Download MediaFire lewat restapi',
  category: 'downloader',
  async run({ api, msg, reply }) {
    const input = msg.text.split(/\s+/).slice(1).join(' ')
    if (!input) return reply('Contoh: .mediafire <url>')
    const data = await api.get('/downloader/mediafire', { url: input })
    const result = data.result || data.data || data
    const link = result.download || result.url || result.link || result.dl_url
    await reply(link ? `✅ ${result.title || 'mediafire'}\n${link}` : (result.answer || result.text || JSON.stringify(result, null, 2)).toString().slice(0, 1500))
  }
}
