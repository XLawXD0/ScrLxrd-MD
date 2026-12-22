'use strict'
const fs = require('fs')
const path = require('path')

const file = process.env.DB_FILE || path.join(__dirname, '..', 'database.json')
let db = { users: {}, chats: {}, settings: {} }
try {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'))
  if (raw && typeof raw === 'object') db = { users: {}, chats: {}, settings: {}, ...raw }
} catch {}
if (!db.users || typeof db.users !== 'object') db.users = {}

let timer = null
function save() {
  clearTimeout(timer)
  timer = setTimeout(() => {
    try {
      const tmp = file + '.tmp'
      fs.writeFileSync(tmp, JSON.stringify(db, null, 2))
      fs.renameSync(tmp, file)
    } catch (e) { console.error('[database]', e.message) }
  }, 500)
  if (timer.unref) timer.unref()
}
function saveNow() {
  clearTimeout(timer)
  const tmp = file + '.tmp'
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2))
  fs.renameSync(tmp, file)
}

const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Jakarta' })
const num = jid => String(jid || '').split('@')[0].split(':')[0].replace(/\D/g, '')

function getUser(jid) {
  const id = num(jid) ? num(jid) + '@s.whatsapp.net' : String(jid || '')
  let u = db.users[id]
  if (!u || typeof u !== 'object') u = db.users[id] = {}
  const def = {
    name: '', age: 0, gender: '', money: 0, exp: 0, level: 1,
    limit: global.limitFree ?? 25,
    premiumUntil: 0, registered: false, regTime: 0,
    lastDaily: '', lastClaim: 0, lastLimitReset: today(), warn: 0
  }
  for (const [k, v] of Object.entries(def)) if (u[k] === undefined) u[k] = v
  // reset limit harian (user gratis)
  if (u.lastLimitReset !== today()) {
    u.lastLimitReset = today()
    if (!isPremium(u, id)) u.limit = global.limitFree ?? 25
    save()
  }
  return u
}

function isPremium(user, jid) {
  const n = num(jid)
  if ((global.owner || []).includes(n) || (global.prems || []).includes(n)) return true
  return !!(user && user.premiumUntil > Date.now())
}

const expNeeded = level => Math.max(1, level) * 100
const role = level =>
  level >= 50 ? 'Legend' : level >= 30 ? 'Master' : level >= 20 ? 'Diamond' :
  level >= 15 ? 'Platinum' : level >= 10 ? 'Gold' : level >= 5 ? 'Silver' : 'Bronze'
const fmt = n => Number(n || 0).toLocaleString('id-ID')
const fmtDate = ts => ts > Date.now() * 10 ? 'Permanen' :
  new Date(ts).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', dateStyle: 'medium', timeStyle: 'short' }) + ' WIB'

module.exports = { db, file, save, saveNow, getUser, isPremium, expNeeded, role, fmt, fmtDate, today, num }
