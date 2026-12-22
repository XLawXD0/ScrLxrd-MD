'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "grok", "cat": "ai", "path": "/ai/grok", "method": "GET", "params": ["text"], "desc": "Chat AI menggunakan model Grok (fast)", "status": "ready"})
