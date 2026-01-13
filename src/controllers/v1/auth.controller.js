const { errors } = require("pg-promise")
const { registerUser, loginUser } = require("../../services/v1/auth.service")

/** @type {import('express').RequestHandler} */
const registerAPI = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const user = await registerUser(email, password)

    return res.status(201).json({
      success: true,
      message: "User créé",
      user
    })
  } catch (error) {
    next(error)
  }
}

/** @type {import('express').RequestHandler} */
const registerWeb = async (req, res, next) => {
  try {
    const { email, password } = req.body
    await registerUser(email, password)

    return res.redirect('/users/auth/login')
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: error.message,
        email: req.body.email
      })
    }
    next(error)
  }
}

/** @type {import('express').RequestHandler} */
const loginApi = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const user = await loginUser(email, password)

    if (user) {
      return res.status(200).json({
        success: true,
        message: "User with email: " + email + " is connected",
        user: {
          id: user.id,
          email: user.email
        }
      })
    }
  } catch (error) {
    if (error) return res.status(401).json({
      success: false,
      message: error.message
    })
    next(error)
  }
}

/** @type {import('express').RequestHandler} */
const loginWeb = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const user = await loginUser(email, password)
    if (user) {
      return res.redirect('/users/auth/parking')
    }

  } catch (error) {
    if (error) return res.status(401).json({
      success: false,
      message: error.message
    })
    next(error)
  }
}

module.exports = {
  registerAPI,
  registerWeb,
  loginApi,
  loginWeb
}
