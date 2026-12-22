'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "motif", "cat": "ai", "path": "/ai/motif", "method": "GET", "params": ["text", "level", "conv"], "desc": "Chat AI dengan model Motif Tech (auto-discover, support reasoning level)", "status": "ready"})
