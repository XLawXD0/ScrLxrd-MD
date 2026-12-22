'use strict'
try { require('dotenv').config() } catch {}

/**
 * Konfigurasi global ScrLxrd-MD (gaya Knightbot-MD).
 * Ganti domain restapi cukup di sini / .env, plugin tidak edit satu-satu.
 */
global.APIs = {
  scrlxrd: process.env.RESTAPI_BASE_URL || 'https://api.scrlxrd.pp.ua'
}

global.APIKeys = {
  [global.APIs.scrlxrd]: process.env.RESTAPI_API_KEY || ''
}

global.botName = process.env.BOT_NAME || 'ScrLxrd-MD'
global.owner = (process.env.OWNER || '').split(',').map(n=>n.replace(/[^0-9]/g,'')).filter(Boolean)
global.prefix = process.env.PREFIX || '.'
global.mode = process.env.MODE || 'public'
global.pairingNumber = (process.env.PAIRING_NUMBER || '').replace(/[^0-9]/g,'')
global.pairingCode = (process.env.PAIRING_CODE || '').replace(/[^A-Za-z0-9]/g,'').toUpperCase().slice(0,8)
global.aiIcon = process.env.AI_ICON !== 'false'
global.sessionDir = process.env.SESSION_DIR || 'session'
global.WARN_COUNT = 3

const settings = {
  restapi: {
    baseUrl: global.APIs.scrlxrd.replace(/\/$/,''),
    apiKey: global.APIKeys[global.APIs.scrlxrd],
    timeoutMs: Number(process.env.RESTAPI_TIMEOUT_MS || 60000)
  }
}

module.exports = {
  settings,
  restapi: settings.restapi,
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
  sessionDir: global.sessionDir
}
