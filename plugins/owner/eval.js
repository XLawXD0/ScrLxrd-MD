'use strict'

module.exports = {
  name: 'eval',
  description: 'Evaluasi kode (owner)',
  category: 'owner',
  ownerOnly: true,
  async run({ client, msg, reply }) {
    const text = msg.text.split(/\s+/).slice(1).join(' ')
    if ('eval' === 'restart') { await reply('Restarting...'); process.exit(0) }
    if ('eval' === 'eval') { try { await reply(String(eval(text)).slice(0,1500)) } catch(e) { await reply('Error: '+e.message) } return }
    await reply(text || 'Evaluasi kode (owner)')
  }
}
