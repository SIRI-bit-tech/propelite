"use client"

import React from "react"
import { Form, Input, Button, Card, Typography, Divider } from "antd"
import { LockOutlined, MailOutlined } from "@ant-design/icons"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"

const { Title, Text } = Typography

interface LoginFormData {
  email: string
  password: string
}

export default function LoginForm() {
  const [form] = Form.useForm()
  const { login, loading } = useAuth()

  const onFinish = async (values: LoginFormData) => {
    try {
      await login(values.email, values.password)
      // Login function handles redirect internally
    } catch (error) {
      console.error("Login error:", error)
      // You could show an error message here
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
                Sign In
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