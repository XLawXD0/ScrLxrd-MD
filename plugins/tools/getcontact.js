'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "getcontact", "cat": "tools", "path": "/tools/getcontact", "method": "GET", "params": ["phone"], "desc": "Cari nama & tags nomor telepon via GetContact (reverse lookup)", "status": "ready"})
