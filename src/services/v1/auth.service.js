const dbClient = require("../../database/v1/client")

const registerUser = async (email, password) => {
  const existingUser = await dbClient.oneOrNone(
    'SELECT * FROM users WHERE email = $1',
    [email]
  )
  if (existingUser) throw new Error("email already exists.");

  const hashedPassword = password

  const newUser = await dbClient.one(
    'INSERT INTO users(email, password_hash) VALUES($1, $2) RETURNING id, email, created_at',
    [email, hashedPassword]
  )
  if (newUser) return newUser
}

const loginUser = async (email, password) => {
  const hashedPassword = password

  const user = await dbClient.oneOrNone(
    'SELECT * FROM users WHERE email = $1 AND password_hash = $2',
    [email, hashedPassword]
  )

  if (user) return { id: user.id, email: user.email }
  throw new Error("Invalid credentials")
}

module.exports = {
  registerUser,
  loginUser
}
