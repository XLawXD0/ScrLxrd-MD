'use strict'
function makePlugin(spec) {
  return {
    name: spec.name,
    description: spec.desc || spec.path,
    category: spec.cat,
    async run({ api, msg, reply }) {
      const input = msg.text.split(/\s+/).slice(1).join(' ').trim()
      const params = {}
      if (spec.params.length === 1) {
        if (!input) return reply(`Contoh: .${spec.name} <${spec.params[0]}>`)
        params[spec.params[0]] = input
      } else if (spec.params.length > 1) {
        const parts = input.includes('|') ? input.split('|').map(s => s.trim()) : input.split(/\s+/)
        if (!parts[0]) return reply(`Contoh: .${spec.name} ${spec.params.map(p => `<${p}>`).join('|')}`)
        spec.params.forEach((p, idx) => { if (parts[idx]) params[p] = parts[idx] })
      }
      if (spec.method !== 'GET') return reply(`Fitur .${spec.name} butuh upload file ke restapi (${spec.method} ${spec.path}), kirim lewat web/docs restapi untuk sekarang.`)
      const data = await api.get(spec.path, params)
      if (Buffer.isBuffer(data)) return reply({ image: data, caption: `✅ ${spec.name}` })
      const result = (data && (data.result ?? data.data)) ?? data
      const text = typeof result === 'string' ? result : JSON.stringify(result, null, 2)
      const url = result && typeof result === 'object' ? (result.url || result.download || result.link || result.dl_url || result.image || result.result) : null
      if (typeof url === 'string' && /^https?:\/\//.test(url) && /\.(jpe?g|png|webp)(\?|$)/i.test(url)) return reply({ image: { url }, caption: `✅ ${spec.name}` })
      await reply(text.toString().slice(0, 3000))
    }
  }
}
module.exports = { makePlugin }
