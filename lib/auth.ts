import { SignJWT, jwtVerify } from "jose"
import { cookies } from "next/headers"
import type { NextRequest } from "next/server"
import bcrypt from "bcryptjs"

const secretKey = process.env.JWT_SECRET || "your-secret-key"
const key = new TextEncoder().encode(secretKey)

export interface User {
  id: number
  email: string
  firstName: string
  lastName: string
  phoneNumber?: string
  role: "Guest" | "Buyer" | "Agent" | "PropertyOwner" | "Admin"
  isEmailVerified: boolean
  isActive: boolean
  licenseNumber?: string
  brokerage?: string
  profileImage?: string
}

export interface JWTPayload {
  userId: number
  email: string
  role: string
  iat: number
  exp: number
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export async function signToken(payload: Omit<JWTPayload, "iat" | "exp">): Promise<string> {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(key)
}

export async function verifyToken(token: string): Promise<JWTPayload> {
  const { payload } = await jwtVerify(token, key)
  return payload as unknown as JWTPayload
}

export async function getTokenFromRequest(request: NextRequest): Promise<string | null> {
  const token = request.cookies.get("auth_token")?.value
  return token || null
}

export async function getCurrentUser(request?: NextRequest): Promise<User | null> {
  try {
    let token: string | null = null

    if (request) {
      token = await getTokenFromRequest(request)
    } else {
      const cookieStore = await cookies()
      token = cookieStore.get("auth-token")?.value || null
    }

    if (!token) return null

    const payload = await verifyToken(token)

    // In a real app, you would fetch user data from database
    // For now, return mock user data based on token
    return {
      id: payload.userId,
      email: payload.email,
      firstName: "User",
      lastName: "Name",
      role: payload.role as User["role"],
      isEmailVerified: true,
      isActive: true,
    }
  } catch (error) {
    return null
  }
}

export function setAuthCookie(token: string) {
  const cookieStore = cookies()
  cookieStore.set("auth-token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24, // 24 hours
  })
}

export function clearAuthCookie() {
  const cookieStore = cookies()
  cookieStore.delete("auth-token")
}
