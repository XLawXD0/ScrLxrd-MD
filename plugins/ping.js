'use strict'

module.exports = {
  name: 'ping',
  aliases: ['p'],
  description: 'Cek kecepatan respon bot',
  category: 'main',
  async run({ reply }) {
    const start = Date.now()
    await reply(`🏓 Pong! ${Date.now() - start} ms`)
  }
}
