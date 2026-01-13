const express = require('express')
const middleware = express.Router()

/** Have a security middleware */
middleware.use ((req, res, next) => {
  console.log('Time:', Date.now())
  const apiKey = req.headers['x-api-key']
  if (!apiKey) return res.status(403).send("Sorry! you can't see that.")
  if (apiKey === process.env.X_API_KEY) return next()
  res.status(404).send("You've got the wrong key")
})

module.exports = middleware
