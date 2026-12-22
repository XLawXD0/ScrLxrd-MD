'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "claude", "cat": "ai", "path": "/ai/claude", "method": "GET", "params": ["text"], "desc": "Chat AI menggunakan Claude 3 Haiku via DeepAI", "status": "ready"})
