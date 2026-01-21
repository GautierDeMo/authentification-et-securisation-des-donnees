/** env. variables */
require('dotenv').config({})

/** express requirements */
const express = require('express')

const app = express()

/** v1 Middlewares */
const v1Middlewares = require('./middlewares/v1/index.middleware')
app.use(v1Middlewares)

/** v1 Router */
const v1Router = require('./routes/v1/index.route')
app.use(v1Router)



module.exports = app
