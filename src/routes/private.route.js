const express = require('express')
const path = require('path')
const middleware = require('../middlewares/api-key.middleware')
const router = express.Router()

router.use('/', middleware)
/** GET a Private route */
router.get('/', (req, res, next) => {
  res.sendFile(path.join(__dirname, '../public/private.html'))
})

module.exports = router
