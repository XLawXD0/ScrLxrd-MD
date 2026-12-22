'use strict'

module.exports = {
  name: 'ytmp4',
  aliases: ['ytvideo'],
  description: 'Download video YouTube lewat restapi',
  category: 'downloader',
  async run({ api, msg, reply }) {
    const url = msg.text.split(/\s+/)[1]
    if (!url) return reply('Contoh: .ytmp4 https://youtu.be/xxxx')
    const data = await api.ytmp4(url)
    const result = data.result || data.data || data
    const link = result.download || result.url || result.link || result.dl_url
    await reply(link ? `🎬 ${result.title || 'YouTube'}\n${link}` : JSON.stringify(result, null, 2).slice(0, 1500))
  }
}
