'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "stalktwitter", "cat": "stalk", "path": "/stalk/twitter", "method": "GET", "params": ["username"], "desc": "Lihat informasi profil Twitter/X", "status": "ready"})
