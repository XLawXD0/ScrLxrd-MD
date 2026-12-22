'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "spotifyplay", "cat": "downloader", "path": "/downloader/spotifyplay", "method": "GET", "params": ["text"], "desc": "Download metadata lagu dari Spotify / cari judul lagu", "status": "ready"})
