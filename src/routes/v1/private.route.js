const express = require('express')
const path = require('path')
const xApiKeyMiddleware = require('../../middlewares/v1/apiKeySecurity.middleware')
const privateRouter = express.Router()

privateRouter.use(xApiKeyMiddleware)

privateRouter.get('/', (req, res, next) => {
  res.sendFile(path.join(__dirname, '../../views/v1/private.html'))
})

module.exports = privateRouter
