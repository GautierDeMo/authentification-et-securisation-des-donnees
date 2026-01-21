/** @type {import('express').RequestHandler} */
const isAuthenticated = async (req, res, next) => {
  try {
    if (req.session.user) return next()
    return res.redirect('/auth/users/login')
  } catch (error) {
    next(error)
  }
}

module.exports = {
  isAuthenticated
}
