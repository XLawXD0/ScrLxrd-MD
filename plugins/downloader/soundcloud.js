'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "soundcloud", "cat": "downloader", "path": "/downloader/soundcloud", "method": "GET", "params": ["query"], "desc": "Download audio dari SoundCloud (1 hasil terbaik)", "status": "ready"})
