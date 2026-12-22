let fs = require('fs')
let path = require('path')
let simple = require('./lib/simple')
let database = require('./lib/database')

global.plugins = {}
function loadPlugins() {
  global.plugins = {}
  const dir = path.join(__dirname, 'plugins')
  const walk = d => {
    for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a,b)=>a.name.localeCompare(b.name))) {
      const full = path.join(d, e.name)
      if (e.isDirectory()) walk(full)
      else if (e.name.endsWith('.js')) {
        try { global.plugins[path.relative(dir, full)] = require(full) }
        catch (err) { console.error('[plugin]', full, err.message) }
      }
    }
  }
  walk(dir)
  console.log('[plugin] total', Object.keys(global.plugins).length)
  return global.plugins
}

// kategori yang kena limit secara default (plugin.limit bisa override, false = gratis)
const LIMIT_CATEGORIES = ['ai', 'downloader', 'tools', 'sticker', 'maker', 'search', 'cecan', 'stalk', 'random']

module.exports = {
  loadPlugins,
  async handler(chatUpdate) {
    const conn = this
    const m = simple.smsg(conn, chatUpdate.messages?.[0] || chatUpdate)
    if (!m || !m.text) return
    const prefix = global.prefix || '.'
    // sesi daftar per pengirim (JID): balasan teks biasa = nama manual, maks 5 menit
    let command, text, args = []
    const regUser = !m.text.startsWith(prefix) ? database.getUser(m.sender) : null
    if (regUser && regUser.regStep === 'name' && !regUser.registered) {
      if (Date.now() - (regUser.regStepAt || 0) > 5 * 60 * 1000) {
        delete regUser.regStep; delete regUser.regStepAt; database.save()
        return
      }
      command = 'daftar-name'; text = m.text.trim()
    } else {
      if (!m.text.startsWith(prefix)) return
      const [cmd, ...rest] = m.text.slice(prefix.length).trim().split(/\s+/)
      args = rest
      command = (cmd || '').toLowerCase()
      text = args.join(' ')
    }
    m.command = command
    const user = database.getUser(m.sender)
    m.user = user
    m.isPremium = database.isPremium(user, m.sender)
    for (const [file, plugin] of Object.entries(global.plugins)) {
      const cmds = plugin.command instanceof RegExp ? (plugin.command.test(command) ? [command] : []) : [].concat(plugin.command || [])
      if (!cmds.map(c=>String(c).toLowerCase()).includes(command)) continue
      if (plugin.owner && !m.isOwner) return m.reply('Perintah ini khusus owner.')
      if (plugin.group && !m.isGroup) return m.reply('Perintah ini khusus grup.')
      const category0 = file.split(path.sep)[0]
      const exempt = plugin.register === false || category0 === 'owner' ||
        ['menu','daftar','daftar-name','daftar-age','daftar-gender','info','ping','owner'].includes(command)
      if (!exempt && plugin.register !== false && !user.registered && !m.isOwner)
        return m.reply(`Kamu belum terdaftar.\nDaftar dulu, ketik: *${prefix}daftar*\nAtau manual: *${prefix}daftar nama.umur.gender*`)
      if (plugin.premium && !m.isPremium)
        return m.reply(`Fitur ini khusus *Premium*.\nCek info: *${prefix}premium*`)
      const category = file.split(path.sep)[0]
      let cost = plugin.limit === false ? 0
        : plugin.limit === true ? 1
        : typeof plugin.limit === 'number' ? plugin.limit
        : LIMIT_CATEGORIES.includes(category) ? 1 : 0
      if (m.isPremium || m.isOwner) cost = 0
      if (cost > 0 && user.limit < cost)
        return m.reply(`Limit kamu habis.\nBeli limit pakai money: *${prefix}buylimit <jumlah>*\nAtau upgrade Premium (limit tanpa batas): *${prefix}premium*`)
      if (cost > 0) { user.limit -= cost; database.save() }
      try {
        await plugin(m, { conn, args, text, command, usedPrefix: prefix, plugins: global.plugins, user, isPremium: m.isPremium, database })
        const gain = typeof plugin.exp === 'number' ? plugin.exp : (global.expPerCommand ?? 5)
        if (gain > 0) { user.exp += gain; database.save() }
      } catch (err) {
        if (cost > 0) { user.limit += cost; database.save() }
        console.error('[plugin]', file, err)
        await m.reply('Error: ' + err.message).catch(()=>{})
      }
      break
    }
  }
}
