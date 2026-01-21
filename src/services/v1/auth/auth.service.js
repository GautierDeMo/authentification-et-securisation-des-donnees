const dbClient = require("../../../database/v1/client")
const { hashPassword, comparePassword } = require("../../../utils/v1/auth/passwordHasher")
const { getRole } = require("../../../utils/v1/auth/roles.utils")

const registerUser = async (email, password) => {
  const existingUser = await dbClient.oneOrNone(
    'SELECT * FROM users WHERE email = $1',
    [email]
  )
  if (existingUser) return { user: existingUser, alreadyExists: true }

  const hashedPassword = await hashPassword(password)
  const role = getRole(email)
  const newUser = await dbClient.one(
    'INSERT INTO users(email, password_hash, role) VALUES($1, $2, $3) RETURNING id, email, role, created_at',
    [email, hashedPassword, role]
  )
  if (newUser) return { user: newUser, alreadyExists: false }
}

const loginUser = async (email, password) => {
  const user = await dbClient.oneOrNone(
    'SELECT * FROM users WHERE email = $1',
    [email]
  )
  if (!user) throw new Error("Invalid credentials");

  const match = await comparePassword(password, user.password_hash)

  if (match) return { id: user.id, email: user.email, role: user.role }
  throw new Error("Invalid credentials")
}

module.exports = {
  registerUser,
  loginUser
}
