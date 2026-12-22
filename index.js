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
  const { ConsoleLogger, createStore, WaClient } = require('scrlxrd-zapo')
  const { createSqliteStore } = require('@zapo-js/store-sqlite')

  fs.mkdirSync(path.join(__dirname, config.sessionDir), { recursive: true })

  const store = createStore({
    backends: {
      sqlite: createSqliteStore({ path: path.join(__dirname, config.sessionDir, 'state.sqlite') })
    },
    providers: {
      auth: 'sqlite',
      signal: 'sqlite',
      preKey: 'sqlite',
      session: 'sqlite',
      identity: 'sqlite',
      senderKey: 'sqlite',
      appState: 'sqlite',
      privacyToken: 'sqlite',
      messages: 'none',
      threads: 'none',
      contacts: 'none'
    }
  })

  const client = new WaClient({ store, sessionId: 'default' }, new ConsoleLogger('info'))
  const handler = createHandler({ client, config, pluginsDir: path.join(__dirname, 'plugins') })

  client.on('auth_qr', ({ qr }) => {
    if (!config.pairingNumber) console.log('[pairing] Scan QR ini di WhatsApp > Perangkat tertaut:\n' + qr)
  })

  client.on('auth_pairing_code', ({ code }) => {
    console.log(`[pairing] Kode pairing: ${code}`)
    console.log('[pairing] Masukkan di WhatsApp > Perangkat tertaut > Tautkan dengan nomor telepon')
  })

  client.on('auth_paired', ({ credentials }) => {
    console.log(`[pairing] Terhubung sebagai ${credentials.meJid}`)
  })

  client.on('connection', (event) => {
    console.log(`[connection] ${event.status}${event.reason ? ` (${event.reason})` : ''}`)
    if (event.status === 'close' && !event.isLogout) {
      console.log('[connection] Mencoba reconnect dalam 5 detik...')
      setTimeout(() => client.connect().catch((err) => console.error('[connection]', err)), 5000)
    }
  })

  client.on('message', (event) => {
    handler.onMessage(event).catch((err) => console.error('[handler]', err))
  })

  const connecting = client.connect()

  if (config.pairingNumber && !client.getState().registered) {
    await new Promise((resolve) => client.once('auth_pairing_required', resolve))
    // Kode pairing custom adalah fitur scrlxrd-zapo (argumen ketiga).
    const code = await client.auth.requestPairingCode(
      config.pairingNumber,
      true,
      config.pairingCode || undefined
    )
    console.log(`[pairing] Kode untuk ${config.pairingNumber}: ${code}`)
  }

  await connecting
  console.log(`[bot] ${config.botName} online. Prefix: ${config.prefix}`)
}

if (require.main === module) {
  main().catch((err) => {
    console.error('[bot] Gagal start:', err)
    process.exit(1)
  })
}

module.exports = { main }
