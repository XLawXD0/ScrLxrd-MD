'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "waquote", "cat": "maker", "path": "/maker/waquote", "method": "GET", "params": ["username", "phone", "tag", "pp", "text", "image", "mode"], "desc": "Buat gambar quote WhatsApp dengan avatar, nama, dan pesan", "status": "ready"})
