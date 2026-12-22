'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "ampremverify", "cat": "tools", "path": "/tools/amprem-verify", "method": "GET", "params": ["akseskey", "email", "link"], "desc": "Verifikasi link dari email untuk mengaktifkan AM Premium. Berhasil = potong 1 limit (1 email = 1 limit).", "status": "ready"})
