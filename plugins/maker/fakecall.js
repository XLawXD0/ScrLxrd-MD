'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "fakecall", "cat": "maker", "path": "/maker/fakecall", "method": "GET", "params": ["avatar", "name", "duration"], "desc": "Buat gambar fake call ala WhatsApp dengan foto profil, nama, dan durasi kustom", "status": "ready"})
