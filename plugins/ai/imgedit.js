'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "imgedit", "cat": "ai", "path": "/ai/imgedit", "method": "POST", "params": ["image", "prompt"], "desc": "Edit gambar menggunakan AI (upload file, kasih prompt)", "status": "ready"})
