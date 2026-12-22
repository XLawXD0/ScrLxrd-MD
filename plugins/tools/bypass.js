'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "bypass", "cat": "tools", "path": "/tools/bypass", "method": "GET", "params": ["url"], "desc": "Bypass link shortener (Linkvertise, Safelink, dll)", "status": "ready"})
