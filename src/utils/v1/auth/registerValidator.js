const { usersSchema } = require("../../../database/v1/schema")

const isUserValid = async (email, password) => {
  const isUserValid = await usersSchema.validateAsync({ email: email, password_hash: password })
  if (isUserValid) return true
  return false
}

module.exports = {
  isUserValid,
}
