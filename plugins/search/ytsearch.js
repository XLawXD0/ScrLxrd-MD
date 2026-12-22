'use strict'

module.exports = {
  name: 'ytsearch',
  aliases: ['yts', 'searchyt'],
  description: 'Cari video YouTube lewat restapi',
  category: 'search',
  async run({ api, msg, reply }) {
    const q = msg.text.split(/\s+/).slice(1).join(' ')
    if (!q) return reply('Contoh: .ytsearch lofi hip hop')
    const data = await api.ytSearch(q)
    const list = data.result || data.data || data.results || []
    if (!Array.isArray(list) || !list.length) return reply('Tidak ada hasil.')
    const lines = list.slice(0, 10).map((v, i) => `${i + 1}. ${v.title || v.name || '-'}\n   ${v.url || v.link || ''}`)
    await reply(`🔎 Hasil pencarian: ${q}\n\n${lines.join('\n')}`)
  }
}
