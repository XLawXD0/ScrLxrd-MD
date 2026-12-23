'use strict'

/**
 * Konfigurasi global ScrLxrd-MD.
 * Semua pengaturan di file ini + settings.js, tanpa .env.
 * Ganti domain restapi cukup edit global.APIs.scrlxrd.
 */
global.owner = ['6285138784860','6283821123163']
global.mods = ['6283852553128']
global.prems = ['6283821123163']
global.nameowner = 'XLaw XD'
global.nomorwa = '6283821123163'
global.numberowner = '6283821123163'
global.mail = 'scrlxrd-md@ccmail.uk'
global.gc = '' // link grup WhatsApp
global.instagram = 'https://instagram.com/dirgasa.n'
global.alamat = 'Cimahi'
global.provinsi = 'Jawa Barat'
global.negara = 'Indonesia'
global.organisasi = 'ScrLxrd-MD'
global.kontak = [
  { nama: 'XLaw XD', jabatan: 'Owner', nomor: '6285138784860' },
  { nama: 'Moderator', jabatan: 'Moderator', nomor: '6283852553128' }
]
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
global.pairingNumber = '6285138784860' // contoh: '6281234567890', kosong = scan QR
global.pairingCode = 'SC4RLXRD' // 8 karakter custom, kosong = acak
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

// Sistem money/exp/limit/premium
global.limitFree = 25 // limit harian user gratis
global.limitPrice = 500 // harga 1 limit (money)
global.expPerCommand = 5 // exp per perintah berhasil
