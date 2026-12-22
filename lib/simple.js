let { proto } = {}
function smsg(conn, m) {
  if (!m || !m.key) return m
  m.id = m.key.id
  m.chat = m.key.remoteJid
  m.fromMe = m.key.fromMe
  m.isGroup = m.chat?.endsWith('@g.us')
  const rawSender = m.key.participant || m.chat
  // LID: resolve to phone JID via alt fields when present, never display raw LID
  const alt = m.key.participantAlt || m.key.remoteJidAlt || m.participantAlt || ''
  m.lid = rawSender?.endsWith('@lid') ? rawSender : ''
  m.sender = (m.lid && alt?.endsWith('@s.whatsapp.net')) ? alt : rawSender
  m.pushName = m.pushName || ''
  m.name = m.pushName
  m.isOwner = (global.owner || []).some(n => m.sender?.startsWith(n)) || m.fromMe
  const msg = m.message || {}
  m.text = msg.conversation || msg.extendedTextMessage?.text || msg.imageMessage?.caption || msg.videoMessage?.caption || ''
  if (!m.text) {
    const nf = msg.interactiveResponseMessage?.nativeFlowResponseMessage
    if (nf?.paramsJson) { try { m.text = JSON.parse(nf.paramsJson).id || '' } catch {} }
    m.text = m.text || msg.buttonsResponseMessage?.selectedButtonId || msg.templateButtonReplyMessage?.selectedId || msg.listResponseMessage?.singleSelectReply?.selectedRowId || ''
  }
  m.reply = async (content, opts = {}) => {
    const body = typeof content === 'string' ? { text: content } : content
    return conn.sendMessage(m.chat, body, { quoted: m, ...opts })
  }
  return m
}
module.exports = { smsg }
