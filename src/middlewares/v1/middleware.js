const express = require('express')
const path = require('path')

const cookieParser = require('cookie-parser')
const helmet = require('./httpResponseHeadersSecurity.middleware')
const morganLogger = require('./logger.middleware')
const requestsLimiter = require('./requestsLimit.middleware')

const v1Middlewares = [
  cookieParser(),
  express.json(),
  express.static(path.join(__dirname, '../../../public')),
  express.urlencoded({ extended: false }),
  helmet,
  morganLogger,
  requestsLimiter
]

module.exports = v1Middlewares
