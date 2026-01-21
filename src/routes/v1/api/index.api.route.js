const express = require('express')
const v1ApiRouter = express.Router()

const authRouter = require('./auth/auth.api.route')

v1ApiRouter.use('/auth', authRouter)

module.exports = v1ApiRouter
