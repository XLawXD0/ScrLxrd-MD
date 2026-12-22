'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "makerinfo", "cat": "maker", "path": "/maker/ampreset/info", "method": "GET", "params": ["preset"], "desc": "Cek jumlah slot foto & info preset Alight Motion sebelum render", "status": "ready"})
