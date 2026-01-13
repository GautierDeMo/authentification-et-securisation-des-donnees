const express = require('express')
const usersRouter = express.Router()

usersRouter.get('/', function(req, res, next) {
  res.json({ error: 'respond with a resource' })
})

module.exports = usersRouter;
