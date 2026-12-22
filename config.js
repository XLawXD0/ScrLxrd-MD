'use strict'

/**
 * Konfigurasi global ScrLxrd-MD (gaya Knightbot-MD).
 * Semua pengaturan di file ini + settings.js, tanpa .env.
 * Ganti domain restapi cukup edit global.APIs.scrlxrd di bawah.
 */
global.APIs = {
  scrlxrd: 'https://api.scrlxrd.pp.ua'
}

global.APIKeys = {
  'https://api.scrlxrd.pp.ua': '' // isi API key restapi bila perlu
}

global.botName = 'ScrLxrd-MD'
global.owner = [] // contoh: ['6281234567890']
global.prefix = '.'
global.mode = 'public' // 'public' | 'self'
global.pairingNumber = '' // contoh: '6281234567890', kosong = scan QR
global.pairingCode = '' // 8 karakter custom, kosong = acak
global.aiIcon = true
global.sessionDir = 'session'
global.WARN_COUNT = 3

module.exports = {
  APIs: global.APIs,
  APIKeys: global.APIKeys,
  WARN_COUNT: global.WARN_COUNT,
  botName: global.botName,
  owner: global.owner,
  prefix: global.prefix,
  mode: global.mode,
  pairingNumber: global.pairingNumber,
  pairingCode: global.pairingCode,
  aiIcon: global.aiIcon,
  sessionDir: global.sessionDir,
  settings: require('./settings'),
  restapi: require('./settings').restapi
}
