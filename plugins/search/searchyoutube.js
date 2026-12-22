'use strict'
module.exports = require('../../lib/restapi-plugin').makePlugin({"name": "searchyoutube", "cat": "search", "path": "/search/youtube", "method": "GET", "params": ["q"], "desc": "Search video on YouTube", "status": "ready"})
