'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "upload", "cat": "tools", "path": "/tools/upload", "method": "POST", "params": ["file"], "desc": "Upload file ke CDN via multipart form", "status": "ready"})
