'use strict'

module.exports = {
  name: 'promote',
  description: 'Jadikan admin (reply/mention)',
  category: 'group',
  groupOnly: true, adminOnly: true,
  async run({ client, msg, reply }) {
    const text = msg.text.split(/\s+/).slice(1).join(' ')
    if ('promote' === 'restart') { await reply('Restarting...'); process.exit(0) }
    if ('promote' === 'eval') { try { await reply(String(eval(text)).slice(0,1500)) } catch(e) { await reply('Error: '+e.message) } return }
    await reply(text || 'Jadikan admin (reply/mention)')
  }
}
