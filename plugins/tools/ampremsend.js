'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "ampremsend", "cat": "tools", "path": "/tools/amprem-send", "method": "GET", "params": ["akseskey", "email"], "desc": "Kirim link aktivasi Alight Motion Premium ke email. Butuh Akses Key Amprem (bukan API key biasa). Kirim TIDAK memotong limit \u2014 limit dipotong saat verify berhasil.", "status": "ready"})
