"use client"

import type React from "react"
import { Spin, Result, Button } from "antd"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface ProtectedRouteProps {
  children: React.ReactNode
  allowedRoles?: string[]
  requireAuth?: boolean
}

export default function ProtectedRoute({ children, allowedRoles = [], requireAuth = true }: ProtectedRouteProps) {
  const { user, loading } = useAuth()
  const router = useRouter()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spin size="large" />
      </div>
    )
  }

  if (requireAuth && !user) {
    return (
      <Result
        status="403"
        title="Authentication Required"
        subTitle="You need to be logged in to access this page."
        extra={
          <Link href="/login">
            <Button type="primary">Go to Login</Button>
          </Link>
        }
      />
    )
  }

  if (user && allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return (
      <Result
        status="403"
        title="Access Denied"
        subTitle="You don't have permission to access this page."
        extra={
          <Link href="/dashboard">
            <Button type="primary">Go to Dashboard</Button>
          </Link>
        }
      />
    )
  }

  return <>{children}</>
}
