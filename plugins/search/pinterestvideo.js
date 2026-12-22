'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "pinterestvideo", "cat": "search", "path": "/search/pinterest-video", "method": "GET", "params": ["query", "limit"], "desc": "Search video dari Pinterest (tanpa download)", "status": "ready"})
