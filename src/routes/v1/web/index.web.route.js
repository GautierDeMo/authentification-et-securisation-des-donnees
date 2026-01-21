const express = require('express')
const v1WebRouter = express.Router()

const helloRouter = require('./others/hello.web.route')
const rootRouter = require('./others/root.web.route')
const privateRouter = require('./others/private.web.route')
const publicRouter = require('./others/public.web.route')
const authRouter = require('./auth/auth.web.route')

v1WebRouter.use('/', rootRouter)
v1WebRouter.use('/hello', helloRouter)
v1WebRouter.use('/private', privateRouter)
v1WebRouter.use('/public', publicRouter)
v1WebRouter.use('/auth', authRouter)

module.exports = v1WebRouter
