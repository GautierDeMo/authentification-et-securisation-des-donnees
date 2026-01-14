const dbClient = require("../../database/v1/client")
const { hashPassword, comparePassword } = require("../../utils/v1/passwordHasher")

const registerUser = async (email, password) => {
  const existingUser = await dbClient.oneOrNone(
    'SELECT * FROM users WHERE email = $1',
    [email]
  )
  if (existingUser) throw new Error("email already exists.");

  const hashedPassword = await hashPassword(password)

  const newUser = await dbClient.one(
    'INSERT INTO users(email, password_hash) VALUES($1, $2) RETURNING id, email, created_at',
    [email, hashedPassword]
  )
  if (newUser) return newUser
}

const loginUser = async (email, password) => {
  const user = await dbClient.oneOrNone(
    'SELECT * FROM users WHERE email = $1',
    [email]
  )
  if (!user) throw new Error("Invalid credentials");

  const match = await comparePassword(password, user.password_hash)

  if (match) return { id: user.id, email: user.email }
  throw new Error("Invalid credentials")
}

module.exports = {
  registerUser,
  loginUser
}
