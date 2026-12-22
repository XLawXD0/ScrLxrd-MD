'use strict'

/**
 * Konfigurasi bot. Semua bisa dioverride lewat environment variable,
 * jadi tidak perlu edit file ini di server.
 */
const settings = require('./settings')

module.exports = {
  settings,
  restapi: settings.restapi,

  // Nama bot yang tampil di menu & info
  botName: process.env.BOT_NAME || 'ScrLxrd-MD',

  // Prefix command, contoh: .menu .ping .info
  prefix: process.env.PREFIX || '.',

  // Nomor owner (format internasional tanpa +, pisah koma untuk banyak owner)
  // contoh: OWNER=6281234567890,6289876543210
  owner: (process.env.OWNER || '')
    .split(',')
    .map((n) => n.replace(/[^0-9]/g, ''))
    .filter(Boolean),

  // Nomor bot untuk pairing code (kosongkan untuk scan QR)
  // contoh: PAIRING_NUMBER=6281234567890
  pairingNumber: (process.env.PAIRING_NUMBER || '').replace(/[^0-9]/g, ''),

  // Kode pairing custom 8 karakter (fitur scrlxrd-baileys), contoh: ZAPOPRO1
  // Kosongkan untuk kode acak dari server.
  pairingCode: (process.env.PAIRING_CODE || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 8),

  // Mode bot: 'public' semua orang bisa pakai, 'self' hanya owner
  mode: process.env.MODE || 'public',

  // Ikon AI di balasan bot (fitur scrlxrd-baileys)
  aiIcon: process.env.AI_ICON !== 'false',

  // Folder sesi (creds Baileys disimpan di sini)
  sessionDir: process.env.SESSION_DIR || 'session'
}
