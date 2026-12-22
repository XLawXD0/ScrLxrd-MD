'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "motiffile", "cat": "ai", "path": "/ai/motif-file", "method": "POST", "params": ["text", "file", "level", "conv"], "desc": "Chat dengan AI Motif sambil melampirkan file (PDF, DOCX, TXT, kode, dll). Support lanjut percakapan via conversation_id.", "status": "ready"})
