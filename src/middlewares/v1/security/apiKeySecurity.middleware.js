const express = require('express')
const logger = require('../../../utils/v1/log/winstonLogger')
const xApiKeyMiddleware = express.Router()

xApiKeyMiddleware.use ((req, res, next) => {
  const apiKey = req.headers['x-api-key'] || (req.session.user.xApiKey && process.env.X_API_KEY)

  if (!apiKey) {
    logger.info("Tentative d'accès à la route privée par l'IP " + req.ip)
    res.status(403).json({ error: "Sorry! you can't see that." })
    return
  }

  if (apiKey === process.env.X_API_KEY) return next()

  logger.error("ALERTE SÉCURITÉ : Accès non autorisé détecté !")
  res.status(404).json({ error: "You've got the wrong key" })
})

module.exports = xApiKeyMiddleware
