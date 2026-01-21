const express = require('express')
const path = require('path')
const helloRouter = express.Router()

helloRouter.get('/', function(req, res, next) {
  res.sendFile(path.join(__dirname, '../../../../views/v1/others/hello.html'))
})
module.exports = helloRouter
