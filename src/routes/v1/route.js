const express = require('express')
const v1Router = express.Router()

const hello = require('./hello.route')
const index = require('./index.route')
const private = require('./private.route')
const public = require('./public.route')
const users = require('./users.route')

v1Router.use('/', index)
v1Router.use('/hello', hello)
v1Router.use('/private', private)
v1Router.use('/public', public)
v1Router.use('/users', users)

module.exports = v1Router
