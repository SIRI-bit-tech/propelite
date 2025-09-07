"use client"

import React from "react"
import { Form, Input, Button, Card, Typography, Select, Divider, Row, Col } from "antd"
import {
  UserOutlined,
  LockOutlined,
  MailOutlined,
  PhoneOutlined,
  IdcardOutlined,
  BankOutlined,
} from "@ant-design/icons"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"

const { Title, Text } = Typography
const { Option } = Select

interface RegisterFormData {
  email: string
  password: string
  confirmPassword: string
  first_name: string
  last_name: string
  phone_number?: string
  role: "Buyer" | "Agent" | "PropertyOwner"
  licenseNumber?: string
  brokerage?: string
}

export default function RegisterForm() {
  const [form] = Form.useForm()
  const { register } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = React.useState(false)
  const [selectedRole, setSelectedRole] = React.useState<string>("")

  const onFinish = async (values: RegisterFormData) => {
    setLoading(true)
    const { confirmPassword, ...registerData } = values
    
    try {
      await register(registerData)
      router.push("/dashboard") // Move navigation here
    } catch (error) {
      // Handle error (show message, etc.)
      console.error("Registration failed:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleRoleChange = (value: string) => {
    setSelectedRole(value)
    // Clear agent-specific fields when role changes
    if (value !== "Agent") {
      form.setFieldsValue({
        licenseNumber: undefined,
        brokerage: undefined,
      })
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-lg shadow-xl border-0">
        <div className="text-center mb-8">
          <Title level={2} className="text-gray-800 mb-2">
            Create Account
          </Title>
          <Text className="text-gray-600">
            Join PropElite to discover your dream property
          </Text>
        </div>

        <Form form={form} name="register" onFinish={onFinish} layout="vertical" size="large">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="first_name"
                label="First Name"
                rules={[{ required: true, message: "Please input your first name!" }]}
              >
                <Input prefix={<UserOutlined />} placeholder="First name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="last_name"
                label="Last Name"
                rules={[{ required: true, message: "Please input your last name!" }]}
              >
                <Input prefix={<UserOutlined />} placeholder="Last name" />
              </Form.Item>
            </Col>
          </Row>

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

          <Form.Item name="phone_number" label="Phone Number">
            <Input prefix={<PhoneOutlined />} placeholder="Enter your phone number" />
          </Form.Item>

          <Form.Item
            name="role"
            label="Account Type"
            rules={[{ required: true, message: "Please select your account type!" }]}
          >
            <Select placeholder="Select your role" onChange={handleRoleChange}>
              <Option value="Buyer">Buyer - Looking for properties</Option>
              <Option value="Agent">Agent - Real estate professional</Option>
              <Option value="PropertyOwner">Property Owner - Listing properties</Option>
            </Select>
          </Form.Item>

          {selectedRole === "Agent" && (
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="licenseNumber"
                  label="License Number"
                  rules={[{ required: true, message: "License number is required for agents!" }]}
                >
                  <Input prefix={<IdcardOutlined />} placeholder="RE License Number" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="brokerage"
                  label="Brokerage"
                  rules={[{ required: true, message: "Brokerage is required for agents!" }]}
                >
                  <Input prefix={<BankOutlined />} placeholder="Real Estate Brokerage" />
                </Form.Item>
              </Col>
            </Row>
          )}

          <Form.Item
            name="password"
            label="Password"
            rules={[
              { required: true, message: "Please input your password!" },
              { min: 6, message: "Password must be at least 6 characters!" },
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Create a password" />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label="Confirm Password"
            dependencies={["password"]}
            rules={[
              { required: true, message: "Please confirm your password!" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve()
                  }
                  return Promise.reject(new Error("Passwords do not match!"))
                },
              }),
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Confirm your password" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              className="w-full h-12 text-lg font-medium"
              style={{ backgroundColor: "#1890ff", borderColor: "#1890ff" }}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </Button>
          </Form.Item>
        </Form>

        <Divider>
          <Text className="text-gray-500">Already have an account?</Text>
        </Divider>

        <div className="text-center">
          <Link href="/login" className="text-blue-600 hover:text-blue-800 font-medium">
            Sign in instead
          </Link>
        </div>

        <div className="mt-6 text-center">
          <Text className="text-xs text-gray-500">
            By creating an account, you agree to our Terms of Service and Privacy Policy
          </Text>
        </div>
      </Card>
    </div>
  )
}