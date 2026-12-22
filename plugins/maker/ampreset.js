'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "ampreset", "cat": "maker", "path": "/maker/ampreset", "method": "POST", "params": ["preset", "images", "audio", "audio_url", "fps", "profile", "width", "height"], "desc": "Render preset Alight Motion (jedag jedug) dari link share + foto, hasil video (POST multipart)", "status": "ready"})
