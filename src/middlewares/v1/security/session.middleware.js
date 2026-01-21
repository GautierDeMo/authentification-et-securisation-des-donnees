const session = require('express-session')
const dbClient = require('../../../database/v1/client')
const sessionDurationInHour = 0.5

const sessionMiddleware = session({
  cookie: {
    sameSite: true,
    secure: false,
    maxAge: sessionDurationInHour * 60 * 60 * 1000
  },
  resave: false,
  rolling: true,
  saveUninitialized: false,
  secret: process.env.SESSION_SECRET,
  store: new (require('connect-pg-simple')(session))({
    pgPromise: dbClient
  }),
})

module.exports = {
  sessionMiddleware
}
