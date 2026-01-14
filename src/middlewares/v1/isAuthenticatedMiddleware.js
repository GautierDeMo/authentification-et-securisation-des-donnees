const isAuthenticated = async (req, res, next) => {
  try {
    if (req.session && req.session.user.id) {
      return next()
    }
    return res.redirect('/users/auth/login')
  } catch (error) {
    next(error)
  }
}

module.exports = {
  isAuthenticated
}
