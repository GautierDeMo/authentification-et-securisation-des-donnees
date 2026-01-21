const express = require('express')
const path = require('path')
// const xApiKeyMiddleware = require('../../middlewares/v1/apiKeySecurity.middleware')
const { isAuthenticated } = require('../../../../middlewares/v1/auth/isAuthenticated.middleware')
const privateRouter = express.Router()

/**
 * un middleware simplement pour vérifier le header, mais obsolète avec les autres techniques
 * privateRouter.use(xApiKeyMiddleware)
 */

privateRouter.get('/', isAuthenticated,(req, res, next) => {
  res.sendFile(path.join(__dirname, '../../../../views/v1/auth/private.html'))
})

module.exports = privateRouter
