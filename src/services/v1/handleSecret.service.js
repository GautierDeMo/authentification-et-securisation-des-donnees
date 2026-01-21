const speakeasy = require('speakeasy')

const generateSecretKey = () => {
  return speakeasy.generateSecret()
}

module.exports = {
  generateSecretKey
}
