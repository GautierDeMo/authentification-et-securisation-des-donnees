const express = require('express')
const path = require('path')
const { registerWeb, loginWeb, logout } = require('../../../../controllers/v1/auth/auth.controller')
const { isAuthenticated } = require('../../../../middlewares/v1/auth/isAuthenticated.middleware')
const v1UsersWebRouter = express.Router()

v1UsersWebRouter.get('/', function(req, res, next) {
  res.json({ error: 'respond with a resource' })
})
v1UsersWebRouter.get('/register', function(req, res, next) {
  res.sendFile(path.join(__dirname, '../../../../views/v1/auth/register.html'))
})
v1UsersWebRouter.get('/login', function(req, res, next) {
  res.sendFile(path.join(__dirname, '../../../../views/v1/auth/login.html'))
})
v1UsersWebRouter.get('/parking', isAuthenticated, function(req, res, next) {
  res.sendFile(path.join(__dirname, '../../../../views/v1/auth/parking.html'))
})
v1UsersWebRouter.get('/logout', isAuthenticated, logout)

v1UsersWebRouter.post('/register', registerWeb)
v1UsersWebRouter.post('/login', loginWeb)

module.exports = v1UsersWebRouter;
