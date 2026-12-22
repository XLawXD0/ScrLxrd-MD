'use strict'

/** Ambil teks dari berbagai bentuk pesan masuk. */
function extractText(message) {
  if (!message || typeof message !== 'object') return ''
  const m = unwrap(message)
  return (
    m.conversation ||
    m.extendedTextMessage?.text ||
    m.imageMessage?.caption ||
    m.videoMessage?.caption ||
    m.documentMessage?.caption ||
    m.buttonsResponseMessage?.selectedButtonId ||
    m.templateButtonReplyMessage?.selectedId ||
    m.listResponseMessage?.singleSelectReply?.selectedRowId ||
    interactiveResponseId(m) ||
    ''
  )
}

function unwrap(message) {
  let m = message
  for (let i = 0; i < 5 && m; i++) {
    const inner =
      m.ephemeralMessage?.message ||
      m.viewOnceMessage?.message ||
      m.viewOnceMessageV2?.message ||
      m.documentWithCaptionMessage?.message
    if (!inner) break
    m = inner
  }
  return m || {}
}

function interactiveResponseId(m) {
  const params = m.interactiveResponseMessage?.nativeFlowResponseMessage?.paramsJson
  if (!params) return ''
  try {
    const parsed = JSON.parse(params)
    return parsed.id || parsed.selectedId || ''
  } catch {
    return ''
  }
}

/** Normalisasi event `message` zapo jadi objek sederhana untuk plugin. */
function serialize(event, config) {
  const key = event.key || {}
  const chat = key.remoteJid || ''
  const sender = key.participant || key.remoteJid || ''
  const text = extractText(event.message).trim()
  const isGroup = chat.endsWith('@g.us')
  const senderNumber = sender.split('@')[0].split(':')[0].replace(/[^0-9]/g, '')

  let command = ''
  let args = []
  if (text.startsWith(config.prefix)) {
    const parts = text.slice(config.prefix.length).trim().split(/\s+/)
    command = (parts.shift() || '').toLowerCase()
    args = parts
  }

  return {
    event,
    key,
    chat,
    sender,
    senderNumber,
    pushName: event.pushName || '',
    isGroup,
    fromMe: Boolean(key.fromMe),
    isOwner: config.owner.includes(senderNumber),
    text,
    command,
    args,
    quotedText: text
  }
}

module.exports = { extractText, serialize }
