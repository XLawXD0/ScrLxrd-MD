'use strict'

module.exports = {
  name: 'menu',
  aliases: ['help', 'start'],
  description: 'Tampilkan menu bot',
  category: 'main',
  async run({ config, msg, plugins, reply }) {
    const unique = [...new Map([...plugins.values()].map((p) => [p.name, p])).values()]
    const groups = {}
    for (const p of unique) (groups[p.category || 'main'] ||= []).push(p)
    const lines = []
    for (const cat of Object.keys(groups).sort()) {
      lines.push(`├─「 *${cat.toUpperCase()}* 」`)
      for (const p of groups[cat]) lines.push(`│ ${config.prefix}${p.name}${p.ownerOnly ? ' (owner)' : ''} — ${p.description || ''}`)
    }
    const text = [
      `╭─「 *${config.botName}* 」`,
      `│ Halo ${msg.pushName || 'kak'}!`,
      `│ Prefix: ${config.prefix}`,
      ...lines,
      '╰─ scrlxrd-baileys'
    ].join('\n')

    await reply({
      text,
      footer: config.botName,
      buttons: [
        { type: 'reply', text: '🏓 Ping', id: `${config.prefix}ping` },
        { type: 'reply', text: 'ℹ️ Info', id: `${config.prefix}info` }
      ]
    })
  }
}
