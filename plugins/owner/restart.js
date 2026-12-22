'use strict'

module.exports = {
  name: 'restart',
  description: 'Restart bot',
  category: 'owner',
  ownerOnly: true,
  async run({ client, msg, reply }) {
    const text = msg.text.split(/\s+/).slice(1).join(' ')
    if ('restart' === 'restart') { await reply('Restarting...'); process.exit(0) }
    if ('restart' === 'eval') { try { await reply(String(eval(text)).slice(0,1500)) } catch(e) { await reply('Error: '+e.message) } return }
    await reply(text || 'Restart bot')
  }
}
