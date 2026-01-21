const express = require('express')
const rootRouter = express.Router()
const path = require('path')

rootRouter.get('/', function(req, res, next) {
  res.sendFile(path.join(__dirname, '../../../../views/v1/others/root.html'))
})

module.exports = rootRouter
