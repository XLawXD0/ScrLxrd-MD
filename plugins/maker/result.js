'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "result", "cat": "maker", "path": "/maker/ampreset/result", "method": "GET", "params": ["job_id"], "desc": "Cek hasil render yang belum selesai (job async)", "status": "ready"})
