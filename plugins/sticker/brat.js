'use strict'

module.exports = {
  name: 'brat',
  description: 'Stiker brat lewat restapi',
  category: 'sticker',
  async run({ api, msg, reply }) {
    const input = msg.text.split(/\s+/).slice(1).join(' ')
    if (!input) return reply('Contoh: .brat <text>')
    const data = await api.get('/maker/brat', { text: input })
    const result = data.result || data.data || data
    const link = result.download || result.url || result.link || result.dl_url
    await reply(link ? `✅ ${result.title || 'brat'}\n${link}` : (result.answer || result.text || JSON.stringify(result, null, 2)).toString().slice(0, 1500))
  }
}
