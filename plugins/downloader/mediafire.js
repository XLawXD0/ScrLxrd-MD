'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "mediafire", "cat": "downloader", "path": "/downloader/mediafire", "method": "GET", "params": ["url"], "desc": "Download file dari Mediafire", "status": "ready"})
