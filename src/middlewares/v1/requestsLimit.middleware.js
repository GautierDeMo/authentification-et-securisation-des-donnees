const { default: rateLimit } = require('express-rate-limit');

const minutesToWait = 1
const reachedLimitMessage = `Too many requests, wait for ${minutesToWait} or + min.`
const requestsLimiter = rateLimit({
  windowMs: minutesToWait * 60 * 1000,
  limit: 100,
  message: { error: reachedLimitMessage }
})

module.exports = requestsLimiter
