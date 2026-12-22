'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "search", "cat": "downloader", "path": "/downloader/pixiv/search", "method": "GET", "params": ["word", "page", "order", "mode", "category", "type", "limit"], "desc": "Cari ilust / manga di Pixiv", "status": "ready"})
