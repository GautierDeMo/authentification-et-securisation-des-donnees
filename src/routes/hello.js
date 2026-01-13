const express = require('express')
const path = require('path')
const router = express.Router()

/** GET Hello printed */
router.get('/', function(req, res, next) {
  res.sendFile(path.join(__dirname, '../public/hello.html'))
})
module.exports = router
