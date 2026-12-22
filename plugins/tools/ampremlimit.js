'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "ampremlimit", "cat": "tools", "path": "/tools/amprem-limit", "method": "GET", "params": ["akseskey"], "desc": "Cek pemakaian limit harian AM Premium kamu (terpakai, sisa, total aktivasi, dan waktu reset).", "status": "ready"})
