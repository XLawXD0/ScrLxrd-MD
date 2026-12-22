'use strict'

const os = require('node:os')

function runtime(ms) {
  const s = Math.floor(ms / 1000)
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  return `${h} jam ${m} menit ${s % 60} detik`
}

module.exports = {
  name: 'info',
  aliases: ['botinfo', 'runtime'],
  description: 'Info bot & server',
  category: 'main',
  async run({ config, plugins, reply }) {
    const unique = new Set([...plugins.values()].map((p) => p.name)).size
    await reply(
      [
        `*${config.botName}*`,
        `• Library: scrlxrd-baileys (fork Baileys)`,
        `• Node.js: ${process.version}`,
        `• Platform: ${os.platform()} ${os.arch()}`,
        `• Runtime: ${runtime(process.uptime() * 1000)}`,
        `• RAM: ${Math.round(process.memoryUsage().rss / 1024 / 1024)} MB`,
        `• Plugin: ${unique}`,
        `• Mode: ${config.mode}`,
        `• Prefix: ${config.prefix}`
      ].join('\n')
    )
  }
}
