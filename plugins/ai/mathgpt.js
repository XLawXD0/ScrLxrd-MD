'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "mathgpt", "cat": "ai", "path": "/ai/mathgpt", "method": "GET", "params": ["text", "image"], "desc": "AI khusus matematika, bisa soal teks & gambar", "status": "ready"})
