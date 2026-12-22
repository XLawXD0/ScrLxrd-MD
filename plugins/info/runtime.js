'use strict'

module.exports = {
  name: 'runtime',
  description: 'Runtime bot',
  category: 'info',
  async run({ reply }) {
    const up = Math.floor(process.uptime())
    await reply(`⏱️ Uptime: ${Math.floor(up/3600)}j ${Math.floor(up%3600/60)}m ${up%60}d`)
  }
}
