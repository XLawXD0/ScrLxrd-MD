'use strict'

/**
 * Settings terpusat ScrLxrd-MD.
 * Domain restapi diambil dari config.js (global.APIs.scrlxrd),
 * plugin selalu lewat lib/restapi.js, tidak menulis domain sendiri.
 */
const config = () => global.APIs ? global : require('./config')

module.exports = {
  restapi: {
    get baseUrl() { return (config().APIs.scrlxrd || 'https://api.scrlxrd.pp.ua').replace(/\/$/, '') },
    get apiKey() { return config().APIKeys[config().APIs.scrlxrd] || '' },
    timeoutMs: 60000
  }
}
