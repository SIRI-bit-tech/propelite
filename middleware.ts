import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"

// Define protected routes and their required roles
const protectedRoutes = {
  "/dashboard": ["Buyer", "Agent", "PropertyOwner", "Admin"],
  "/admin": ["Admin"],
  "/agent": ["Agent"],
  "/profile": ["Buyer", "Agent", "PropertyOwner", "Admin"],
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow access to login, register, and API routes
  if (pathname.startsWith("/login") || 
      pathname.startsWith("/register") || 
      pathname.startsWith("/api") ||
      pathname.startsWith("/test") ||
      pathname === "/") {
    return NextResponse.next()
  }

  // Check if the route is protected
  const matchedRoute = Object.keys(protectedRoutes).find((route) => pathname.startsWith(route))

  if (matchedRoute) {
    try {
      const user = await getCurrentUser(request)

      if (!user) {
        console.log(`Unauthorized access to ${pathname}, redirecting to login`)
        // Redirect to login if not authenticated
        return NextResponse.redirect(new URL("/login", request.url))
      }

      const allowedRoles = protectedRoutes[matchedRoute as keyof typeof protectedRoutes]
      if (!allowedRoles.includes(user.role)) {
        console.log(`User ${user.email} with role ${user.role} not allowed access to ${pathname}`)
        // Redirect to unauthorized page if role not allowed
        return NextResponse.redirect(new URL("/unauthorized", request.url))
      }

      console.log(`User ${user.email} authorized for ${pathname}`)
    } catch (error) {
      console.error("Middleware authentication error:", error)
      return NextResponse.redirect(new URL("/login", request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/agent/:path*", "/profile/:path*", "/((?!api|_next/static|_next/image|favicon.ico|public).*)"],
}