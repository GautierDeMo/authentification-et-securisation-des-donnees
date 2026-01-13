const morgan = require('morgan')
const logger = require('../../utils/v1/winstonLogger')

const morganLogger = morgan('dev', { stream: logger.stream })

module.exports = morganLogger
