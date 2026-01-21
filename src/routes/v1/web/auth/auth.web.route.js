const express = require('express')
const v1AuthWebRouter = express.Router()

const usersRouter = require('./users.web.route')
const mfaRouter = require('./mfa.web.route')

v1AuthWebRouter.use('/users', usersRouter)
v1AuthWebRouter.use('/mfa', mfaRouter)

module.exports = v1AuthWebRouter
