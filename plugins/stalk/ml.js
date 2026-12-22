'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "ml", "cat": "stalk", "path": "/stalk/ml", "method": "GET", "params": ["roleId", "zoneId", "summary", "topup", "heroes"], "desc": "Lihat profil, statistik, rank, hero, dan top-up akun MLBB", "status": "ready"})
