'use strict'

module.exports = {
  name: 'tiktok',
  aliases: ['tt', 'ttdl'],
  description: 'Download TikTok lewat restapi',
  category: 'downloader',
  async run({ api, msg, reply }) {
    const url = msg.text.split(/\s+/)[1]
    if (!url) return reply('Contoh: .tiktok https://vt.tiktok.com/xxxx')
    const data = await api.tiktok(url)
    const result = data.result || data.data || data
    const link = result.video || result.download || result.url || result.nowm || result.link
    await reply(link ? `🎵 ${result.title || 'TikTok'}\n${link}` : JSON.stringify(result, null, 2).slice(0, 1500))
  }
}
