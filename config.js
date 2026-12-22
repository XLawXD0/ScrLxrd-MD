'use strict'

/**
 * Konfigurasi global ScrLxrd-MD.
 * Semua pengaturan di file ini + settings.js, tanpa .env.
 * Ganti domain restapi cukup edit global.APIs.scrlxrd.
 */
global.owner = ['6283821123163']
global.mods = ['6283852553128']
global.prems = ['6283821123163']
global.nameowner = 'XLaw XD'
global.nomorwa = '6283821123163'
global.numberowner = '6283821123163'
global.mail = 'scrlxrd-md@ccmail.uk'
global.gc = '' // link grup WhatsApp
global.instagram = 'https://instagram.com/dirgasa.xd'
global.wm = '© ScrLxrd-MD'
global.wait = '_*Loading, Please wait...*_'
global.eror = '_*Server Error bang:(*_'
global.stiker_wait = '*Stiker sedang dibuat...*'
global.packname = 'Join us : lynk.id/scrlxrd'
global.author = '© ScrLxrd MD'
global.maxwarn = '2'
global.cdfree = 45
global.cdprem = 20
global.thumb = 'https://files.catbox.moe/jfmbnh.jpg'

global.botName = 'ScrLxrd-MD'
global.prefix = '.'
global.mode = 'public' // 'public' | 'self'
global.pairingNumber = '' // contoh: '6281234567890', kosong = scan QR
global.pairingCode = '' // 8 karakter custom, kosong = acak
global.aiIcon = true
global.sessionDir = 'session'

global.APIs = {
  scrlxrd: 'https://api.scrlxrd.pp.ua'
}
global.APIKeys = {
  'https://api.scrlxrd.pp.ua': '' // isi API key restapi bila perlu
}

// Konfigurasi QRIS (isi string QRIS statis sendiri)
global.qris = {
  static: ''
}

// Harga Umum (Premium/VIP/Sewa Bot)
global.prices = {
  premium: { monthly: 5000, permanent: 30000 },
  vip: { monthly: 7500, permanent: 40000 },
  sewabot: { monthly: 10000, permanent: 50000 }
}

global.alvip = {
  durasiMap: { '1bulan': '', '3bulan': '', '1tahun': '' },
  hargaMap: { '1bulan': 1000, '3bulan': 3000, '1tahun': 10000 }
}

module.exports = {
  owner: global.owner,
  botName: global.botName,
  prefix: global.prefix,
  mode: global.mode,
  pairingNumber: global.pairingNumber,
  pairingCode: global.pairingCode,
  aiIcon: global.aiIcon,
  sessionDir: global.sessionDir,
  APIs: global.APIs,
  APIKeys: global.APIKeys,
  WARN_COUNT: Number(global.maxwarn) || 3,
  settings: require('./settings'),
  restapi: require('./settings').restapi
}

// Auto-reload config saat file diubah
const fs = require('fs')
const file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log("Update 'config.js'")
  delete require.cache[file]
  require(file)
})
