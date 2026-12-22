'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "pinterest", "cat": "downloader", "path": "/downloader/pinterest", "method": "GET", "params": ["url"], "desc": "Download gambar atau video dari Pinterest", "status": "ready"})
