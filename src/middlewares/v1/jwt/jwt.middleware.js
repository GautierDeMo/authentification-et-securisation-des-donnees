const jwt = require('jsonwebtoken')

const jwtMiddleware = async (req, res, next) => {
  try {
    const secret = Buffer.from(process.env.JWT_SECRET, 'base64')
    const isOk = jwt.verify(req.body.jwt, secret)
    if (!isOk) return res.status(401).json({
      success: false,
      message: "Your JWT is not ok!"
    })
    next()
  } catch (error) {
    next(error)
  }
}

module.exports = {
  jwtMiddleware,
}
