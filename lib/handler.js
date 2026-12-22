'use strict'

const fs = require('node:fs')
const path = require('node:path')
const { serialize } = require('./serialize')
const api = require('./restapi')

/**
 * Plugin handler modular.
 * Setiap file di plugins/<kategori>/ mengekspor:
 *   { name, aliases?, description, category?, ownerOnly?, run(ctx) }
 * ctx: { client, config, msg, reply(text|content), plugins }
 */
function loadPlugins(dir) {
  const plugins = new Map()
  const files = []
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(d, e.name)
      if (e.isDirectory()) walk(full)
      else if (e.name.endsWith('.js')) files.push(path.relative(dir, full))
    }
  }
  walk(dir)
  for (const file of files) {
    const plugin = require(path.join(dir, file))
    if (!plugin.category) plugin.category = path.dirname(file) === '.' ? 'main' : path.dirname(file).split(path.sep)[0]
    if (!plugin || typeof plugin.run !== 'function' || !plugin.name) {
      console.warn(`[plugin] lewati ${file}: format tidak valid`)
      continue
    }
    plugins.set(plugin.name.toLowerCase(), plugin)
    for (const alias of plugin.aliases || []) plugins.set(alias.toLowerCase(), plugin)
    console.log(`[plugin] ${plugin.name} (${file})`)
  }
  return plugins
}

function createHandler({ client, config, pluginsDir }) {
  const plugins = loadPlugins(pluginsDir)
  const cooldown = new Map()

  async function onMessage(event) {
    const msg = serialize(event, config)
    if (!msg.command) return
    if (msg.fromMe && !msg.isOwner) return
    if (config.mode === 'self' && !msg.isOwner) return

    const plugin = plugins.get(msg.command)
    if (!plugin) return
    if (plugin.ownerOnly && !msg.isOwner) {
      await reply(client, config, msg, 'Perintah ini khusus owner.')
      return
    }

    const cdKey = `${msg.sender}:${plugin.name}`
    const now = Date.now()
    if (now - (cooldown.get(cdKey) || 0) < 1500) return
    cooldown.set(cdKey, now)

    try {
      await plugin.run({
        client,
        config,
        api,
        msg,
        plugins,
        reply: (content) => reply(client, config, msg, content)
      })
    } catch (err) {
      console.error(`[plugin] ${plugin.name} error:`, err)
      await reply(client, config, msg, `Error: ${err.message}`).catch(() => {})
    }
  }

  return { plugins, onMessage }
}

async function reply(client, config, msg, content) {
  const body = typeof content === 'string' ? { text: content } : { ...content }
  if (config.aiIcon && body.ai === undefined) body.ai = true
  return client.message.send(msg.chat, body, { quote: msg.event })
}

module.exports = { createHandler, loadPlugins }
