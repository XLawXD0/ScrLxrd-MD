'use strict'

module.exports = {
  name: 'hidetag',
  description: 'Tag semua anggota grup (admin)',
  category: 'group',
  ownerOnly: false, groupOnly: true,
  async run({ client, msg, reply }) {
    const text = msg.text.split(/\s+/).slice(1).join(' ')
    if ('hidetag' === 'restart') { await reply('Restarting...'); process.exit(0) }
    if ('hidetag' === 'eval') { try { await reply(String(eval(text)).slice(0,1500)) } catch(e) { await reply('Error: '+e.message) } return }
    await reply(text || 'Tag semua anggota grup (admin)')
  }
}
