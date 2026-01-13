const express = require('express')
const path = require('path')
const router = express.Router()

/** GET Public route */
router.get('/', function(req, res, next) {
  res.sendFile(path.join(__dirname, '../public/public.html'))
})
module.exports = router
