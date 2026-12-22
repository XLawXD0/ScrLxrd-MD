'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "file", "cat": "downloader", "path": "/downloader/pixiv/file", "method": "GET", "params": ["id", "page", "original"], "desc": "Ambil gambar artwork Pixiv per halaman", "status": "ready"})
