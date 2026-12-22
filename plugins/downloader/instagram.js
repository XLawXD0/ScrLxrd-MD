'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "instagram", "cat": "downloader", "path": "/downloader/instagram", "method": "GET", "params": ["url"], "desc": "Download foto / video dari Instagram (post, reel & stories)", "status": "ready"})
