'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "tenorgif", "cat": "downloader", "path": "/downloader/tenor-gif", "method": "GET", "params": ["q", "limit"], "desc": "Search & ambil GIF dari Tenor", "status": "ready"})
