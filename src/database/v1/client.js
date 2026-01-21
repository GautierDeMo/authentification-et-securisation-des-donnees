const pgp = require('pg-promise')()
const logger = require('../../utils/v1/log/winstonLogger')

const dbClient = pgp(process.env.DATABASE_URL)
const isConnectionOk = () => {
  dbClient.connect()
    .then(obj => {
      logger.info("✅ Connexion à la base de données réussie !")
      obj.done()
    })
    .catch(error => {
      logger.error("❌ ERREUR de connexion à la base de données:" + error.message || error)
    })
  }
isConnectionOk()

module.exports = dbClient
