'use strict'

module.exports = {
  name: 'owner',
  aliases: ['creator'],
  description: 'Kontak owner bot',
  category: 'owner',
  async run({ config, reply }) {
    if (!config.owner.length) {
      await reply('Owner belum diatur. Isi global.owner di config.js dulu ya.')
      return
    }
    await reply({
      text: `Owner *${config.botName}*:\n${config.owner.map((n) => `• wa.me/${n}`).join('\n')}`,
      footer: config.botName,
      buttons: config.owner.slice(0, 3).map((n) => ({
        type: 'url',
        text: `💬 Chat ${n}`,
        url: `https://wa.me/${n}`
      }))
    })
  }
}
