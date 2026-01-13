const dbClient = require("../../database/client")

const registerUser = async (email, password) => {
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

    if (user) return user
    throw new Error("Invalid credentials")
}

module.exports = {
  registerUser,
  loginUser
}
