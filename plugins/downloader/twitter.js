'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "twitter", "cat": "downloader", "path": "/downloader/twitter", "method": "GET", "params": ["url"], "desc": "Download gambar atau video dari tweet Twitter/X", "status": "ready"})
