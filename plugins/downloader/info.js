'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "info", "cat": "downloader", "path": "/downloader/pixiv/info", "method": "GET", "params": ["id"], "desc": "Detail artwork Pixiv (judul, user, likes, tags, halaman)", "status": "ready"})
