'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "ampremstats", "cat": "tools", "path": "/tools/amprem-stats", "method": "GET", "params": ["akseskey"], "desc": "Lihat statistik global penggunaan AM Premium (total & hari ini). Tidak butuh akses key.", "status": "ready"})
