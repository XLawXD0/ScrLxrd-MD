'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "bilibili", "cat": "downloader", "path": "/downloader/bilibili", "method": "GET", "params": ["url"], "desc": "Download video dari Bilibili", "status": "ready"})
