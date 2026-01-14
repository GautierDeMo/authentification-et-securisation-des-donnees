const dbClient = require("../../database/v1/client")

/** @type {import('express').RequestHandler} */
const isAuthenticated = async (req, res, next) => {
  try {
    if (req.session && req.session.user.id && req.session.user.xApiKey) return next()
    return res.redirect('/users/auth/login')
  } catch (error) {
    next(error)
  }
}

module.exports = {
  isAuthenticated
}
