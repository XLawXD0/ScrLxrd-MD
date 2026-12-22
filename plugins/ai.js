'use strict'

module.exports = {
  name: 'ai',
  aliases: ['gpt', 'ask'],
  description: 'Tanya AI lewat restapi',
  category: 'ai',
  async run({ api, msg, reply }) {
    const text = msg.text.split(/\s+/).slice(1).join(' ')
    if (!text) return reply('Contoh: .ai halo, apa kabar?')
    const data = await api.ai(text)
    const answer = data.result || data.data || data.answer || data.message || JSON.stringify(data)
    await reply(String(answer))
  }
}
