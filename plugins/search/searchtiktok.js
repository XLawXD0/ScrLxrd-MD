'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "searchtiktok", "cat": "search", "path": "/search/tiktok", "method": "GET", "params": ["query", "count", "region"], "desc": "Cari video TikTok berdasarkan keyword (return list)", "status": "ready"})
