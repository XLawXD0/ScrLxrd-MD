'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "key", "cat": "tools", "path": "/tools/upload/:key", "method": "DELETE", "params": ["key"], "desc": "Hapus file dari CDN berdasarkan key (DELETE /tools/upload/:key)", "status": "ready"})
