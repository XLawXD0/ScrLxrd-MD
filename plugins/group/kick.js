'use strict'

module.exports = {
  name: 'kick',
  description: 'Keluarkan anggota (reply/mention)',
  category: 'group',
  groupOnly: true, adminOnly: true,
  async run({ client, msg, reply }) {
    const text = msg.text.split(/\s+/).slice(1).join(' ')
    if ('kick' === 'restart') { await reply('Restarting...'); process.exit(0) }
    if ('kick' === 'eval') { try { await reply(String(eval(text)).slice(0,1500)) } catch(e) { await reply('Error: '+e.message) } return }
    await reply(text || 'Keluarkan anggota (reply/mention)')
  }
}
