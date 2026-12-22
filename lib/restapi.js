'use strict'

const settings = require('../settings')

/**
 * Client restapi ScrLxrd.
 * Plugin WAJIB lewat sini, jangan fetch domain langsung,
 * supaya ganti domain cukup di config.js (global.APIs.scrlxrd).
 */
function buildUrl(path, params = {}) {
  const p = path.startsWith('/api/') ? path : `/api${path.startsWith('/') ? path : `/${path}`}`
  const url = new URL(p, settings.restapi.baseUrl)
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, v)
  }
  return url
}

async function request(path, params = {}, options = {}) {
  const url = buildUrl(path, params)
  const headers = { accept: 'application/json', ...(options.headers || {}) }
  if (settings.restapi.apiKey) headers['x-api-key'] = settings.restapi.apiKey
  const res = await fetch(url, {
    method: options.method || 'GET',
    headers,
    body: options.body,
    signal: AbortSignal.timeout(settings.restapi.timeoutMs)
  })
  const type = res.headers.get('content-type') || ''
  const data = type.includes('application/json') ? await res.json() : type.startsWith('image/') ? Buffer.from(await res.arrayBuffer()) : await res.text()
  if (!res.ok) throw new Error(`restapi ${res.status}: ${typeof data === 'string' ? data.slice(0, 120) : data.error || data.message || 'error'}`)
  return data
}

const api = {
  baseUrl: settings.restapi.baseUrl,
  get: (path, params) => request(path, params),
  post: (path, params, body) => request(path, params, { method: 'POST', body }),

  // Helper endpoint restapi ScrLxrd (path relatif, domain dari settings)
  ai: (text) => request('/ai/gpt', { text }),
  ytSearch: (q) => request('/search/youtube', { q }),
  ytmp4: (url, quality) => request('/downloader/ytmp4', { url, quality }),
  ytmp3: (url) => request('/downloader/ytmp3', { url }),
  tiktok: (url) => request('/downloader/tiktok', { url }),
  play: (query) => request('/downloader/play', { query })
}

module.exports = api
