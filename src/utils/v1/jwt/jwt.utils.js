const jwt = require('jsonwebtoken')

const secret = Buffer.from(process.env.JWT_SECRET, 'base64')
if (!secret) throw new Error("JWT_SECRET is not defined in env. variables.");

function generateToken(payload, aud, iss, role) {
  return jwt.sign(
    payload,
    secret,
    {
      audience: aud,
      expiresIn: "30m",
      issuer: iss,
    }
  )
}

module.exports = {
  generateToken,
}
