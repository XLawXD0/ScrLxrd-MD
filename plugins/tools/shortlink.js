'use strict'

module.exports = {
  name: 'shortlink',
  description: 'Pendekkan link lewat restapi',
  category: 'tools',
  async run({ api, msg, reply }) {
    const input = msg.text.split(/\s+/).slice(1).join(' ')
    if (!input) return reply('Contoh: .shortlink <url>')
    const data = await api.get('/tools/shortlink', { url: input })
    const result = data.result || data.data || data
    const link = result.download || result.url || result.link || result.dl_url
    await reply(link ? `✅ ${result.title || 'shortlink'}\n${link}` : (result.answer || result.text || JSON.stringify(result, null, 2)).toString().slice(0, 1500))
  }
}
