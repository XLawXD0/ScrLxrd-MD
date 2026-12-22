'use strict'

/**
 * Settings terpusat ScrLxrd-MD.
 *
 * SEMUA domain restapi cukup diganti DI SINI (atau lewat .env),
 * plugin tidak pernah menulis domain sendiri — plugin selalu
 * memanggil lib/restapi.js yang membaca base URL dari file ini.
 */
module.exports = {
  // Base URL restapi. Ganti domain = edit baris ini / set RESTAPI_BASE_URL di .env.
  restapi: {
    baseUrl: (process.env.RESTAPI_BASE_URL || 'https://api.scrlxrd.pp.ua').replace(/\/$/, ''),
    // API key restapi (kalau endpoint membutuhkannya), isi lewat .env
    apiKey: process.env.RESTAPI_API_KEY || '',
    timeoutMs: Number(process.env.RESTAPI_TIMEOUT_MS || 60000)
  }
}
