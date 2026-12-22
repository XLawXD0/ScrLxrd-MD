'use strict'

module.exports = {
  name: 'menu',
  aliases: ['help', 'start'],
  description: 'Tampilkan menu bot',
  category: 'main',
  async run({ config, msg, plugins, reply }) {
    const unique = [...new Map([...plugins.values()].map((p) => [p.name, p])).values()]
    const lines = unique.map(
      (p) => `│ ${config.prefix}${p.name}${p.ownerOnly ? ' (owner)' : ''} — ${p.description || ''}`
    )
    const text = [
      `╭─「 *${config.botName}* 」`,
      `│ Halo ${msg.pushName || 'kak'}!`,
      `│ Prefix: ${config.prefix}`,
      '├─「 *Menu* 」',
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
