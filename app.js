var express = require('express');
// import express from "express"
var path = require('path');
// import path from "path"
var cookieParser = require('cookie-parser');
// import cookieParser from "cookie-parser"
/** First way to log something */
// var logger = require('morgan');
// import morgan from "morgan"
const winston = require('winston')
// import winston from "winston";
const levels = {
  error: 0,
  warn: 1,
  info: 2,
  http: 3,
  verbose: 4,
  debug: 5,
  silly: 6
}
const logger = winston.createLogger({

  level: 'info',
  format: winston.format.json(),
  defaultMeta: { service: 'app-service' },
  transports: [
    //
    // - Write all logs with importance level of `error` or higher to `error.log`
    //   (i.e., error, fatal, but not other levels)
    //
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    //
    // - Write all logs with importance level of `info` or higher to `combined.log`
    //   (i.e., fatal, error, warn, and info, but not trace)
    //
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});
/** Add console log when I'm in dev environment */
if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple(),
  }));
}

require('dotenv').config()
// import { configDotenv } from "dotenv"
const helmet = require('helmet')
// import helmet from "helmet";
const { default: rateLimit } = require('express-rate-limit');
// import { rateLimit } from "express-rate-limit";
const timingLimitRequest = 1
const reachedLimitMessage = `Too many requests, wait for ${timingLimitRequest} + min.`
const limiter = rateLimit({
  windowMs: timingLimitRequest * 60 * 1000,
  limit: 5,
  message: { error: reachedLimitMessage }
})


var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const helloRouter = require('./routes/hello')
const publicRouter = require('./routes/public.route')
const privateRouter = require('./routes/private.route');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(helmet())
app.use(limiter)

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/hello', helloRouter)
app.use('/public', publicRouter)
app.use('/private', privateRouter)

module.exports = app;
