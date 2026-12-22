'use strict'

module.exports = {
  name: 'gpt',
  description: 'Chat AI GPT lewat restapi',
  category: 'ai',
  async run({ api, msg, reply }) {
    const input = msg.text.split(/\s+/).slice(1).join(' ')
    if (!input) return reply('Contoh: .gpt <text>')
    const data = await api.get('/ai/gpt', { text: input })
    const result = data.result || data.data || data
    const link = result.download || result.url || result.link || result.dl_url
    await reply(link ? `✅ ${result.title || 'gpt'}\n${link}` : (result.answer || result.text || JSON.stringify(result, null, 2)).toString().slice(0, 1500))
  }
}
