'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "upscale", "cat": "ai", "path": "/ai/upscale", "method": "GET", "params": ["url", "scale"], "desc": "Upscale image resolution using AI (HD)", "status": "ready"})
