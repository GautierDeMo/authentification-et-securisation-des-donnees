const express = require('express')
const v1Router = express.Router()

const v1ApiRouter = require('./api/index.api.route')
const v1WebRouter = require('./web/index.web.route')

v1Router.use('/api', v1ApiRouter)
v1Router.use('/', v1WebRouter)

module.exports = v1Router
