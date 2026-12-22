'use strict'

const fs = require('node:fs')
const path = require('node:path')

// Muat .env sederhana (tanpa dependensi tambahan)
try {
  for (const line of fs.readFileSync(path.join(__dirname, '.env'), 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2]
  }
} catch {}

const config = require('./config')
const { createHandler } = require('./lib/handler')

async function main() {
  // scrlxrd-baileys adalah ESM, jadi dimuat lewat dynamic import.
  const baileys = await import('scrlxrd-baileys')
  const makeWASocket = baileys.default
  const { useMultiFileAuthState, fetchLatestBaileysVersion, DisconnectReason } = baileys
  const pino = require('pino')

  const sessionPath = path.join(__dirname, config.sessionDir)
  fs.mkdirSync(sessionPath, { recursive: true })
  const { state, saveCreds } = await useMultiFileAuthState(sessionPath)
  const { version } = await fetchLatestBaileysVersion().catch(() => ({ version: undefined }))

  const sock = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: 'silent' }),
    printQRInTerminal: !config.pairingNumber,
    browser: [config.botName, 'Chrome', '1.0.0']
  })

  const handler = createHandler({ client: sock, config, pluginsDir: path.join(__dirname, 'plugins') })

  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect, qr } = update
    if (qr && !config.pairingNumber) {
      console.log('[pairing] Scan QR di WhatsApp > Perangkat tertaut')
    }
    if (connection === 'open') {
      console.log(`[bot] ${config.botName} online sebagai ${sock.user?.id || ''}. Prefix: ${config.prefix}`)
    }
    if (connection === 'close') {
      const statusCode = lastDisconnect?.error?.output?.statusCode
      const loggedOut = statusCode === DisconnectReason.loggedOut
      console.log(`[connection] close (${statusCode || 'unknown'})`)
      if (!loggedOut) {
        console.log('[connection] Mencoba reconnect dalam 5 detik...')
        setTimeout(() => main().catch((err) => console.error('[connection]', err)), 5000)
      } else {
        console.log('[connection] Logout. Hapus folder session lalu pairing ulang.')
      }
    }
  })

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return
    for (const event of messages) {
      handler.onMessage(event).catch((err) => console.error('[handler]', err))
    }
  })

  if (config.pairingNumber && !sock.authState.creds.registered) {
    // Kode pairing custom adalah fitur scrlxrd-baileys (argumen kedua).
    await new Promise((resolve) => setTimeout(resolve, 3000))
    const code = await sock.requestPairingCode(
      config.pairingNumber,
      config.pairingCode || undefined
    )
    console.log(`[pairing] Kode untuk ${config.pairingNumber}: ${code}`)
    console.log('[pairing] Masukkan di WhatsApp > Perangkat tertaut > Tautkan dengan nomor telepon')
  }

  return sock
}

if (require.main === module) {
  main().catch((err) => {
    console.error('[bot] Gagal start:', err)
    process.exit(1)
  })
}

module.exports = { main }
