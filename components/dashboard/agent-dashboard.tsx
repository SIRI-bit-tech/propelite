"use client"

import { useState, useEffect } from "react"
import { Row, Col, Card, List, Button, Typography, Table, Tag, Avatar } from "antd"
import {
  HomeOutlined,
  UserOutlined,
  CalendarOutlined,
  PlusOutlined,
  EyeOutlined,
  MessageOutlined,
} from "@ant-design/icons"
import Link from "next/link"
import DashboardStats from "./dashboard-stats"
import type { Property } from "@/lib/property-types"

const { Title, Text } = Typography

interface Lead {
  id: number
  name: string
  email: string
  phone: string
  property_interest: string
  status: string
  created_at: string
}

interface Appointment {
  id: number
  client_name: string
  property_title: string
  date: string
  time: string
  type: string
}

export default function AgentDashboard() {
  const [myProperties, setMyProperties] = useState<Property[]>([])
  const [recentLeads, setRecentLeads] = useState<Lead[]>([])
  const [upcomingAppointments, setUpcomingAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      // Mock data - replace with actual API calls
      setMyProperties([
        {
          id: 1,
          title: "Stunning Modern Estate with Pool",
          price: 1250000,
          status: "Active",
          view_count: 245,
          created_at: "2024-01-10T09:00:00Z",
        } as Property,
      ])

      setRecentLeads([
        {
          id: 1,
          name: "John Smith",
          email: "john@email.com",
          phone: "555-0123",
          property_interest: "Luxury Homes in Beverly Hills",
          status: "New",
          created_at: "2024-01-15T14:30:00Z",
        },
      ])

      setUpcomingAppointments([
        {
          id: 1,
          client_name: "Sarah Johnson",
          property_title: "Modern Estate with Pool",
          date: "2024-01-20",
          time: "2:00 PM",
          type: "Showing",
        },
      ])
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  const stats = {
    activeListings: myProperties.length,
    totalViews: myProperties.reduce((sum, p) => sum + p.view_count, 0),
    newLeads: recentLeads.filter((l) => l.status === "New").length,
    monthlySales: 2450000,
  }

  const propertyColumns = [
    {
      title: "Property",
      dataIndex: "title",
      key: "title",
      render: (text: string, record: Property) => (
        <Link href={`/properties/${record.id}`} className="text-blue-600 hover:text-blue-800">
          {text}
        </Link>
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price: number) => `$${price.toLocaleString()}`,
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
      title: "Views",
      dataIndex: "view_count",
      key: "view_count",
      render: (views: number) => (
        <div className="flex items-center">
          <EyeOutlined className="mr-1" />
          {views}
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (record: Property) => (
        <div className="space-x-2">
          <Link href={`/properties/${record.id}/edit`}>
            <Button type="link" size="small">
              Edit
            </Button>
          </Link>
          <Link href={`/properties/${record.id}`}>
            <Button type="link" size="small">
              View
            </Button>
          </Link>
        </div>
      ),
    },
  ]

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <Title level={2}>Agent Dashboard</Title>
        <Link href="/properties/create">
          <Button type="primary" icon={<PlusOutlined />}>
            Add Property
          </Button>
        </Link>
      </div>

      <DashboardStats role="Agent" stats={stats} />

      <Row gutter={[24, 24]}>
        {/* Recent Leads */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <div className="flex items-center">
                <UserOutlined className="mr-2 text-blue-500" />
                Recent Leads
              </div>
            }
            extra={
              <Link href="/leads">
                <Button type="link">View All</Button>
              </Link>
            }
          >
            <List
              dataSource={recentLeads.slice(0, 3)}
              renderItem={(lead) => (
                <List.Item
                  actions={[
                    <Tag key="status" color={lead.status === "New" ? "blue" : "green"}>
                      {lead.status}
                    </Tag>,
                    <Button key="contact" type="link" icon={<MessageOutlined />}>
                      Contact
                    </Button>,
                  ]}
                >
                  <List.Item.Meta
                    avatar={<Avatar icon={<UserOutlined />} />}
                    title={lead.name}
                    description={
                      <div>
                        <Text type="secondary">{lead.property_interest}</Text>
                        <br />
                        <Text type="secondary" className="text-xs">
                          {lead.email} • {new Date(lead.created_at).toLocaleDateString()}
                        </Text>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* Upcoming Appointments */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <div className="flex items-center">
                <CalendarOutlined className="mr-2 text-green-500" />
                Upcoming Appointments
              </div>
            }
            extra={
              <Link href="/calendar">
                <Button type="link">View Calendar</Button>
              </Link>
            }
          >
            <List
              dataSource={upcomingAppointments}
              renderItem={(appointment) => (
                <List.Item>
                  <List.Item.Meta
                    title={
                      <div className="flex items-center justify-between">
                        <span>{appointment.client_name}</span>
                        <Tag color="blue">{appointment.type}</Tag>
                      </div>
                    }
                    description={
                      <div>
                        <Text type="secondary">{appointment.property_title}</Text>
                        <br />
                        <Text type="secondary" className="text-xs">
                          {new Date(appointment.date).toLocaleDateString()} at {appointment.time}
                        </Text>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </Col>

        {/* My Properties */}
        <Col xs={24}>
          <Card
            title={
              <div className="flex items-center">
                <HomeOutlined className="mr-2 text-orange-500" />
                My Properties
              </div>
            }
            extra={
              <Link href="/agent/properties">
                <Button type="link">Manage All</Button>
              </Link>
            }
          >
            <Table dataSource={myProperties} columns={propertyColumns} pagination={false} rowKey="id" size="small" />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
