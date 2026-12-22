'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "gpt", "cat": "ai", "path": "/ai/gpt", "method": "GET", "params": ["text"], "desc": "Chat AI menggunakan GPT-3.5 via chatopenai.id", "status": "ready"})
