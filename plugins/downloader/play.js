'use strict'

module.exports = {
  name: 'play',
  description: 'Cari & download lagu lewat restapi',
  category: 'downloader',
  async run({ api, msg, reply }) {
    const input = msg.text.split(/\s+/).slice(1).join(' ')
    if (!input) return reply('Contoh: .play <query>')
    const data = await api.get('/downloader/play', { query: input })
    const result = data.result || data.data || data
    const link = result.download || result.url || result.link || result.dl_url
    await reply(link ? `✅ ${result.title || 'play'}\n${link}` : (result.answer || result.text || JSON.stringify(result, null, 2)).toString().slice(0, 1500))
  }
}
