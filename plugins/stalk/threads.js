'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "threads", "cat": "stalk", "path": "/stalk/threads", "method": "GET", "params": ["username"], "desc": "Lihat informasi profil Threads", "status": "ready"})
