const express = require('express')
const path = require('path')
const publicRouter = express.Router()

publicRouter.get('/', function(req, res, next) {
  res.sendFile(path.join(__dirname, '../../views/v1/public.html'))
})

module.exports = publicRouter
