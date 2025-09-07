"use client"

import React, { useState } from "react"
import { Form, Input, Button, Card, Typography, Divider, Alert } from "antd"
import { LockOutlined, MailOutlined } from "@ant-design/icons"
import Link from "next/link"
import { useRouter } from "next/navigation"
import apiClient from "@/lib/api-client"

const { Title, Text } = Typography

interface LoginFormData {
  email: string
  password: string
}

export default function LoginPage() {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const onFinish = async (values: LoginFormData) => {
    setLoading(true)
    setError("")

    try {
      console.log("Attempting login with:", values.email)
      
      const response = await apiClient.post("/auth/login", {
        email: values.email,
        password: values.password
      })

      console.log("Login response:", response.data)

      if (response.data.token && response.data.user) {
        // Store auth data in cookies with more permissive settings
        const tokenCookie = `auth_token=${response.data.token}; path=/; max-age=86400; samesite=lax; secure=false`
        const userCookie = `user=${JSON.stringify(response.data.user)}; path=/; max-age=86400; samesite=lax; secure=false`
        
        console.log("Setting cookies:", { tokenCookie: tokenCookie.substring(0, 50) + "...", userCookie: userCookie.substring(0, 50) + "..." })
        
        document.cookie = tokenCookie
        document.cookie = userCookie
        
        // Verify cookies were set
        console.log("Current cookies after setting:", document.cookie)
        
        // Also store in localStorage for client-side use
        localStorage.setItem("auth_token", response.data.token)
        localStorage.setItem("user", JSON.stringify(response.data.user))
        
        console.log("Login successful, redirecting to dashboard...")
        
        // Small delay to ensure cookies are set
        setTimeout(() => {
          window.location.href = "/dashboard"
        }, 100)
        
      } else {
        setError("Invalid response from server")
      }
    } catch (error: any) {
      console.error("Login error:", error)
      
      if (error.response?.status === 401) {
        setError("Invalid email or password")
      } else if (error.response?.status === 500) {
        setError("Server error. Please try again later.")
      } else if (error.code === "ERR_NETWORK") {
        setError("Cannot connect to server. Please check your connection.")
      } else {
        setError("Login failed. Please try again.")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <Card className="shadow-lg">
          <div className="text-center mb-8">
            <Title level={2} className="text-blue-600">
              PropElite
            </Title>
            <Text type="secondary">Sign in to your account</Text>
          </div>

          {error && (
            <Alert
              message={error}
              type="error"
              showIcon
              className="mb-4"
              closable
              onClose={() => setError("")}
            />
          )}

          <Form form={form} name="login" onFinish={onFinish} layout="vertical" size="large">
            <Form.Item
              name="email"
              label="Email Address"
              rules={[
                { required: true, message: "Please input your email!" },
                { type: "email", message: "Please enter a valid email!" },
              ]}
            >
              <Input prefix={<MailOutlined />} placeholder="Enter your email" />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: "Please input your password!" }]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Enter your password" />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" className="w-full" loading={loading} size="large">
                {loading ? "Signing In..." : "Sign In"}
              </Button>
            </Form.Item>
          </Form>

          <Divider>
            <Text type="secondary">New to PropElite?</Text>
          </Divider>

          <div className="text-center">
            <Link href="/register">
              <Button type="link" size="large">
                Create an account
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}