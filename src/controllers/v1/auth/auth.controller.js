const { generateToken } = require("../../../utils/v1/jwt/jwt.utils")
const { registerUser, loginUser } = require("../../../services/v1/auth/auth.service")
const { isUserValid } = require("../../../utils/v1/auth/registerValidator")

/** @type {import('express').RequestHandler} */
const loginApi = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const user = await loginUser(email, password)
    const permissions = [`${user.role}:read`, `${user.role}:write`]
    const payload = { user: user, permissions: permissions }
    if (payload) {
      const jwt = generateToken(payload, 'api', 'apiAuthUserCtrl')

      return res.status(200).json({
        success: true,
        message: "User with email: " + email + " is connected",
        user,
        jwt,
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
    const permissions = [`${user.role}:read`, `${user.role}:write`]
    const payload = { user: user, permissions: permissions }
    if (payload) {
      const jwt = generateToken(user, 'webapp', 'webAuthUsersCtrl')
      req.session.jwt = jwt
      req.session.user = user
      return res.redirect('/auth/users/parking')
    }

  } catch (error) {
    if (error) return res.status(401).json({
      success: false,
      message: error.message
    })
    next(error)
  }
}

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
const logout = (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err)

    res.clearCookie('connect.sid')
    res.redirect('/auth/users/login')
  })
}

/** @type {import('express').RequestHandler} */
const registerApi = async (req, res, next) => {
  try {
    const { email, password } = req.body

    const isRegisterPossible = isUserValid(email, password)

    if (isRegisterPossible) {
      const user = await registerUser(email, password)
      if (user.alreadyExists) {
        return res.jsonResponse(
          409,
          "User already exists",
        )
      }
      return res.jsonResponse(
        201,
        "User is valid and registered",
        user,
      )
    }
  } catch (error) {
    next(error)
  }
}

/** @type {import('express').RequestHandler} */
const registerWeb = async (req, res, next) => {
  try {
    const { email, password } = req.body

    const isRegisterPossible = isUserValid(email, password)

    if (isRegisterPossible) {
      const user = await registerUser(email, password)
      if (user.alreadyExists) {
        return res.jsonResponse(
          409,
          "User already exists",
        )
      }
      return res.redirect('/auth/users/login')
    }
  } catch (error) {
    next(error)
  }
}

module.exports = {
  loginApi,
  loginWeb,
  logout,
  registerApi,
  registerWeb,
}
