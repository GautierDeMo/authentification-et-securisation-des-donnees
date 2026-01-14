const joi = require('joi')

const usersSchema = joi.object({
  email: joi.string()
    .email({ minDomainSegments: 2, tlds: { allow: ['com', 'net'] } })
    .required(),

  password_hash: joi.string()
    .required()
})

module.exports = {
  usersSchema
}
