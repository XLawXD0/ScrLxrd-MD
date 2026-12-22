'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "airemovebg", "cat": "ai", "path": "/ai/removebg", "method": "POST", "params": ["image"], "desc": "Menghapus background gambar secara otomatis menggunakan AI via upload file", "status": "ready"})
