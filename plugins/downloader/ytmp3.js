'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "ytmp3", "cat": "downloader", "path": "/downloader/ytmp3", "method": "GET", "params": ["url", "redirect"], "desc": "Download audio dari YouTube dalam format MP3", "status": "ready"})
