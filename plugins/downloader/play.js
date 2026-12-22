'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "play", "cat": "downloader", "path": "/downloader/play", "method": "GET", "params": ["query"], "desc": "Cari dan putar lagu dari YouTube (audio 128kbps)", "status": "ready"})
