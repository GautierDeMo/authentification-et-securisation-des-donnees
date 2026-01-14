const session = require('express-session')
const dbClient = require('../../database/v1/client')
const sessionDurationInHour = 24

const sessionMiddleware = session({
  store: new (require('connect-pg-simple')(session))({
    pgPromise: dbClient
  }),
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
