const express = require('express')
const path = require('path')

const cookieParser = require('cookie-parser')
const helmetMiddleware = require('./security/httpResponseHeadersSecurity.middleware')
const morganLogger = require('./log/logger.middleware')
const requestsLimiter = require('./security/requestsLimit.middleware')
const { sessionMiddleware } = require('./security/session.middleware')
const responseHandlerMiddleware = require('./others/responseHandler.middleware')

const v1Middlewares = [
  cookieParser(),
  express.json(),
  express.static(path.join(__dirname, '../../../public')),
  express.urlencoded({ extended: true }),
  helmetMiddleware,
  // morganLogger,
  requestsLimiter,
  sessionMiddleware,
  responseHandlerMiddleware,
]

module.exports = v1Middlewares
