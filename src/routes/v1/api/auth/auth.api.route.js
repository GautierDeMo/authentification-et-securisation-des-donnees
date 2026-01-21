const express = require('express')
const v1ApiAuthRouter = express.Router()

const usersRouter = require('./users.api.route')

v1ApiAuthRouter.use('/users', usersRouter)

module.exports = v1ApiAuthRouter
