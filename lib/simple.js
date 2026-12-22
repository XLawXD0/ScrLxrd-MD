let { proto } = {}
function smsg(conn, m) {
  if (!m || !m.key) return m
  m.id = m.key.id
  m.chat = m.key.remoteJid
  m.fromMe = m.key.fromMe
  m.isGroup = m.chat?.endsWith('@g.us')
  m.sender = m.key.participant || m.chat
  m.isOwner = (global.owner || []).some(n => m.sender?.startsWith(n)) || m.fromMe
  const msg = m.message || {}
  m.text = msg.conversation || msg.extendedTextMessage?.text || msg.imageMessage?.caption || msg.videoMessage?.caption || ''
  m.reply = async (content, opts = {}) => {
    const body = typeof content === 'string' ? { text: content } : content
    return conn.sendMessage(m.chat, body, { quoted: m, ...opts })
  }
  return m
}
module.exports = { smsg }
