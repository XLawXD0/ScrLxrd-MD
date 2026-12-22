'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "terabox", "cat": "downloader", "path": "/downloader/terabox", "method": "GET", "params": ["url"], "desc": "Download file dari TeraBox (1024terabox)", "status": "ready"})
