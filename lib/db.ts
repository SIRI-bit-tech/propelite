// Database connection utilities for PropElite
// This would typically connect to PostgreSQL in production

export interface DatabaseUser {
  id: number
  email: string
  password_hash: string
  first_name: string
  last_name: string
  phone_number?: string
  role: "Guest" | "Buyer" | "Agent" | "PropertyOwner" | "Admin"
  is_email_verified: boolean
  is_active: boolean
  license_number?: string
  brokerage?: string
  profile_image?: string
  created_at: Date
  updated_at: Date
}

// Mock database for development - replace with actual PostgreSQL connection
const mockUsers: DatabaseUser[] = [
  {
    id: 1,
    email: "admin@propelite.com",
    password_hash: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.s5uO.G", // password
    first_name: "Admin",
    last_name: "User",
    phone_number: "555-0001",
    role: "Admin",
    is_email_verified: true,
    is_active: true,
    created_at: new Date(),
    updated_at: new Date(),
  },
  {
    id: 2,
    email: "sarah.johnson@propelite.com",
    password_hash: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.s5uO.G", // password
    first_name: "Sarah",
    last_name: "Johnson",
    phone_number: "555-0101",
    role: "Agent",
    is_email_verified: true,
    is_active: true,
    license_number: "RE123456",
    brokerage: "Elite Realty Group",
    created_at: new Date(),
    updated_at: new Date(),
  },
]

export async function findUserByEmail(email: string): Promise<DatabaseUser | null> {
  // In production, this would be a PostgreSQL query
  const user = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase())
  return user || null
}

export async function findUserById(id: number): Promise<DatabaseUser | null> {
  // In production, this would be a PostgreSQL query
  const user = mockUsers.find((u) => u.id === id)
  return user || null
}

export async function createUser(
  userData: Omit<DatabaseUser, "id" | "created_at" | "updated_at">,
): Promise<DatabaseUser> {
  // In production, this would be a PostgreSQL INSERT
  const newUser: DatabaseUser = {
    ...userData,
    id: mockUsers.length + 1,
    created_at: new Date(),
    updated_at: new Date(),
  }
  mockUsers.push(newUser)
  return newUser
}

export async function updateUser(id: number, updates: Partial<DatabaseUser>): Promise<DatabaseUser | null> {
  // In production, this would be a PostgreSQL UPDATE
  const userIndex = mockUsers.findIndex((u) => u.id === id)
  if (userIndex === -1) return null

  mockUsers[userIndex] = {
    ...mockUsers[userIndex],
    ...updates,
    updated_at: new Date(),
  }

  return mockUsers[userIndex]
}
