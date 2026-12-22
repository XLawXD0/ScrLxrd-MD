'use strict'

module.exports = {
  name: 'broadcast',
  description: 'Broadcast ke semua chat',
  category: 'owner',
  ownerOnly: true,
  async run({ client, msg, reply }) {
    const text = msg.text.split(/\s+/).slice(1).join(' ')
    if ('broadcast' === 'restart') { await reply('Restarting...'); process.exit(0) }
    if ('broadcast' === 'eval') { try { await reply(String(eval(text)).slice(0,1500)) } catch(e) { await reply('Error: '+e.message) } return }
    await reply(text || 'Broadcast ke semua chat')
  }
}
