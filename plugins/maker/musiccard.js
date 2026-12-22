'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "musiccard", "cat": "maker", "path": "/maker/musiccard", "method": "GET", "params": ["title", "artist", "cover", "appleIcon", "currentTime", "totalTime", "progress", "color1", "color2", "color3"], "desc": "Buat kartu now-playing ala Apple Music dengan cover, judul, artis, dan progress bar", "status": "ready"})
