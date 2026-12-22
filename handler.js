let fs = require('fs')
let path = require('path')
let simple = require('./lib/simple')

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

module.exports = {
  loadPlugins,
  async handler(chatUpdate) {
    const conn = this
    const m = simple.smsg(conn, chatUpdate.messages?.[0] || chatUpdate)
    if (!m || !m.text) return
    const prefix = global.prefix || '.'
    if (!m.text.startsWith(prefix)) return
    const [cmd, ...args] = m.text.slice(prefix.length).trim().split(/\s+/)
    const command = (cmd || '').toLowerCase()
    const text = args.join(' ')
    m.command = command
    for (const [file, plugin] of Object.entries(global.plugins)) {
      const cmds = plugin.command instanceof RegExp ? (plugin.command.test(command) ? [command] : []) : [].concat(plugin.command || [])
      if (!cmds.map(c=>String(c).toLowerCase()).includes(command)) continue
      if (plugin.owner && !m.isOwner) return m.reply('Perintah ini khusus owner.')
      if (plugin.group && !m.isGroup) return m.reply('Perintah ini khusus grup.')
      try { await plugin(m, { conn, args, text, command, usedPrefix: prefix, plugins: global.plugins }) }
      catch (err) { console.error('[plugin]', file, err); await m.reply('Error: ' + err.message).catch(()=>{}) }
      break
    }
  }
}
