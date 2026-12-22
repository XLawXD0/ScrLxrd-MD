'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "ytmp4", "cat": "downloader", "path": "/downloader/ytmp4", "method": "GET", "params": ["url", "quality", "redirect"], "desc": "Download video dari YouTube dalam format MP4", "status": "ready"})
