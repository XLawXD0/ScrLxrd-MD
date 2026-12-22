'use strict'

const fs = require('node:fs')
const path = require('node:path')
const { serialize } = require('./serialize')
const api = require('./restapi')

/**
 * Plugin handler modular.
 * Setiap file di plugins/ mengekspor:
 *   { name, aliases?, description, category?, ownerOnly?, run(ctx) }
 * ctx: { client, config, msg, reply(text|content), plugins }
 */
function loadPlugins(dir) {
  const plugins = new Map()
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort()) {
    const plugin = require(path.join(dir, file))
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
