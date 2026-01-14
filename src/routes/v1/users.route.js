const express = require('express')
const path = require('path')
const { registerAPI, registerWeb, loginApi, loginWeb, logout } = require('../../controllers/v1/auth.controller')
const { isAuthenticated } = require('../../middlewares/v1/isAuthenticated.middleware')
const usersRouter = express.Router()

usersRouter.get('/', function(req, res, next) {
  res.json({ error: 'respond with a resource' })
})
usersRouter.get('/auth/register', function(req, res, next) {
  res.sendFile(path.join(__dirname, '../../views/v1/register.html'))
})
usersRouter.get('/auth/login', function(req, res, next) {
  res.sendFile(path.join(__dirname, '../../views/v1/login.html'))
})
usersRouter.get('/auth/parking', isAuthenticated, function(req, res, next) {
  res.sendFile(path.join(__dirname, '../../views/v1/parking.html'))
})
usersRouter.get('/auth/logout', isAuthenticated, logout)

usersRouter.post('/api/auth/register', registerAPI)
usersRouter.post('/auth/register', registerWeb)
usersRouter.post('/api/auth/login', loginApi)
usersRouter.post('/auth/login', loginWeb)

module.exports = usersRouter;
