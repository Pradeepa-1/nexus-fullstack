// Simple in-memory store — replace with MongoDB/PostgreSQL later
const users = []
let idCounter = 1

const UserStore = {
  // Find user by email
  findByEmail: (email) => {
    return users.find(u => u.email === email.toLowerCase()) || null
  },

  // Find user by ID
  findById: (id) => {
    return users.find(u => u.id === id) || null
  },

  // Create new user
  create: ({ name, email, passwordHash }) => {
    const user = {
      id: idCounter++,
      name,
      email: email.toLowerCase(),
      passwordHash,
      createdAt: new Date().toISOString()
    }
    users.push(user)
    return user
  },

  // Safe user object (no password)
  safe: (user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt
  }),

  all: () => users
}

module.exports = UserStore
