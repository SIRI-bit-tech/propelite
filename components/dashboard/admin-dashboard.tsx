"use client"

import { useState, useEffect } from "react"
import { Row, Col, Card, Table, Typography, Tag, Button, List } from "antd"
import { UserOutlined, HomeOutlined, SettingOutlined, ExclamationCircleOutlined } from "@ant-design/icons"
import Link from "next/link"
import DashboardStats from "./dashboard-stats"

const { Title, Text } = Typography

interface User {
  id: number
  name: string
  email: string
  role: string
  status: string
  created_at: string
}

interface PendingProperty {
  id: number
  title: string
  agent_name: string
  submitted_at: string
  status: string
}

interface SystemAlert {
  id: number
  type: string
  message: string
  severity: "low" | "medium" | "high"
  created_at: string
}

export default function AdminDashboard() {
  const [recentUsers, setRecentUsers] = useState<User[]>([])
  const [pendingProperties, setPendingProperties] = useState<PendingProperty[]>([])
  const [systemAlerts, setSystemAlerts] = useState<SystemAlert[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      // Mock data - replace with actual API calls
      setRecentUsers([
        {
          id: 1,
          name: "John Smith",
          email: "john@email.com",
          role: "Buyer",
          status: "Active",
          created_at: "2024-01-15T10:30:00Z",
        },
        {
          id: 2,
          name: "Sarah Johnson",
          email: "sarah@email.com",
          role: "Agent",
          status: "Pending",
          created_at: "2024-01-14T14:20:00Z",
        },
      ])

      setPendingProperties([
        {
          id: 1,
          title: "Luxury Penthouse Downtown",
          agent_name: "Mike Chen",
          submitted_at: "2024-01-15T09:00:00Z",
          status: "Pending Review",
        },
      ])

      setSystemAlerts([
        {
          id: 1,
          type: "Security",
          message: "Multiple failed login attempts detected",
          severity: "high",
          created_at: "2024-01-15T11:00:00Z",
        },
        {
          id: 2,
          type: "Performance",
          message: "Database query response time increased",
          severity: "medium",
          created_at: "2024-01-15T10:30:00Z",
        },
      ])
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  const stats = {
    totalUsers: 1247,
    totalProperties: 856,
    monthlyRevenue: 125000,
    activeAgents: 45,
  }

  const userColumns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      render: (role: string) => <Tag color="blue">{role}</Tag>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={status === "Active" ? "green" : status === "Pending" ? "orange" : "red"}>{status}</Tag>
      ),
    },
    {
      title: "Joined",
      dataIndex: "created_at",
      key: "created_at",
      render: (date: string) => new Date(date).toLocaleDateString(),
    },
    {
      title: "Actions",
      key: "actions",
      render: (record: User) => (
        <div className="space-x-2">
          <Button type="link" size="small">
            Edit
          </Button>
          <Button type="link" size="small">
            View
          </Button>
        </div>
      ),
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "red"
      case "medium":
        return "orange"
      case "low":
        return "blue"
      default:
        return "gray"
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <Title level={2}>Admin Dashboard</Title>
        <Link href="/admin/settings">
          <Button icon={<SettingOutlined />}>System Settings</Button>
        </Link>
      </div>

      <DashboardStats role="Admin" stats={stats} />

      <Row gutter={[24, 24]}>
        {/* System Alerts */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <div className="flex items-center">
                <ExclamationCircleOutlined className="mr-2 text-red-500" />
                System Alerts
              </div>
            }
            extra={
              <Link href="/admin/alerts">
                <Button type="link">View All</Button>
              </Link>
            }
          >
            <List
              dataSource={systemAlerts}
              renderItem={(alert) => (
                <List.Item>
                  <List.Item.Meta
                    title={
                      <div className="flex items-center justify-between">
                        <span>{alert.type}</span>
                        <Tag color={getSeverityColor(alert.severity)}>{alert.severity.toUpperCase()}</Tag>
                      </div>
                    }
                    description={
                      <div>
                        <Text type="secondary">{alert.message}</Text>
                        <br />
                        <Text type="secondary" className="text-xs">
                          {new Date(alert.created_at).toLocaleString()}
                        </Text>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* Pending Properties */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <div className="flex items-center">
                <HomeOutlined className="mr-2 text-orange-500" />
                Pending Properties
              </div>
            }
            extra={
              <Link href="/admin/properties">
                <Button type="link">Review All</Button>
              </Link>
            }
          >
            <List
              dataSource={pendingProperties}
              renderItem={(property) => (
                <List.Item
                  actions={[
                    <Button key="approve" type="link" size="small">
                      Approve
                    </Button>,
                    <Button key="review" type="link" size="small">
                      Review
                    </Button>,
                  ]}
                >
                  <List.Item.Meta
                    title={property.title}
                    description={
                      <div>
                        <Text type="secondary">Agent: {property.agent_name}</Text>
                        <br />
                        <Text type="secondary" className="text-xs">
                          Submitted: {new Date(property.submitted_at).toLocaleDateString()}
                        </Text>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* Recent Users */}
        <Col xs={24}>
          <Card
            title={
              <div className="flex items-center">
                <UserOutlined className="mr-2 text-blue-500" />
                Recent Users
              </div>
            }
            extra={
              <Link href="/admin/users">
                <Button type="link">Manage Users</Button>
              </Link>
            }
          >
            <Table dataSource={recentUsers} columns={userColumns} pagination={false} rowKey="id" size="small" />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
