const express = require('express')
const indexRouter = express.Router()
const path = require('path')

indexRouter.get('/', function(req, res, next) {
  res.sendFile(path.join(__dirname, '../../views/v1/index.html'))
})

module.exports = indexRouter
