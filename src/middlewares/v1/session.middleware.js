const session = require('express-session')
const sessionDurationInHour = 24

const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    maxAge: sessionDurationInHour * 60 * 60 * 1000
  }
})

module.exports = {
  sessionMiddleware
}
