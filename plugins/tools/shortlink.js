'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "shortlink", "cat": "tools", "path": "/tools/shortlink", "method": "GET", "params": ["url", "alias"], "desc": "Membuat shortlink custom", "status": "ready"})
