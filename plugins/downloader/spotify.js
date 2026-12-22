'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "spotify", "cat": "downloader", "path": "/downloader/spotify", "method": "GET", "params": ["url"], "desc": "Download audio dari Spotify", "status": "ready"})
