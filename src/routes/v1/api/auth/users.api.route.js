const express = require('express')
const path = require('path')
const { registerApi, loginApi } = require('../../../../controllers/v1/auth/auth.controller')
const { jwtMiddleware } = require('../../../../middlewares/v1/jwt/jwt.middleware')
const v1ApiAuthUserRouter = express.Router()

v1ApiAuthUserRouter.get('/privateJwt', jwtMiddleware, function(req, res, next) {
  res.sendFile(path.join(__dirname, '../../../../views/v1/auth/privateJwt.html'))
})

v1ApiAuthUserRouter.post('/login', loginApi)
v1ApiAuthUserRouter.post('/register', registerApi)

module.exports = v1ApiAuthUserRouter
