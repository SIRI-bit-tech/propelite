"use client"

import { useState, useEffect } from "react"
import { Row, Col, Card, List, Button, Typography, Empty, Tag } from "antd"
import { HeartOutlined, EyeOutlined, BellOutlined, CalendarOutlined, EnvironmentOutlined } from "@ant-design/icons"
import Link from "next/link"
import DashboardStats from "./dashboard-stats"
import type { Property } from "@/lib/property-types"

const { Title, Text } = Typography

interface SavedProperty extends Property {
  saved_at: string
}

interface SearchAlert {
  id: number
  name: string
  criteria: string
  new_matches: number
  created_at: string
}

interface PropertyInquiry {
  id: number
  property_title: string
  property_id: number
  message: string
  status: string
  created_at: string
}

export default function BuyerDashboard() {
  const [savedProperties, setSavedProperties] = useState<SavedProperty[]>([])
  const [searchAlerts, setSearchAlerts] = useState<SearchAlert[]>([])
  const [recentInquiries, setRecentInquiries] = useState<PropertyInquiry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      // Mock data - replace with actual API calls
      setSavedProperties([
        {
          id: 1,
          title: "Stunning Modern Estate with Pool",
          price: 1250000,
          city: "Beverly Hills",
          state: "CA",
          saved_at: "2024-01-15T10:30:00Z",
        } as SavedProperty,
      ])

      setSearchAlerts([
        {
          id: 1,
          name: "Luxury Homes Under 1M",
          criteria: "Beverly Hills, CA • House • $500K-$1M",
          new_matches: 3,
          created_at: "2024-01-10T09:00:00Z",
        },
      ])

      setRecentInquiries([
        {
          id: 1,
          property_title: "Stunning Modern Estate with Pool",
          property_id: 1,
          message: "I am very interested in this property...",
          status: "Responded",
          created_at: "2024-01-14T14:20:00Z",
        },
      ])
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  const stats = {
    savedProperties: savedProperties.length,
    propertyViews: 45,
    activeAlerts: searchAlerts.length,
    inquiriesSent: recentInquiries.length,
  }

  return (
    <div className="p-6">
      <Title level={2} className="mb-6">
        Buyer Dashboard
      </Title>

      <DashboardStats role="Buyer" stats={stats} />

      <Row gutter={[24, 24]}>
        {/* Saved Properties */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <div className="flex items-center">
                <HeartOutlined className="mr-2 text-red-500" />
                Saved Properties
              </div>
            }
            extra={
              <Link href="/favorites">
                <Button type="link">View All</Button>
              </Link>
            }
          >
            {savedProperties.length === 0 ? (
              <Empty description="No saved properties yet" image={Empty.PRESENTED_IMAGE_SIMPLE} />
            ) : (
              <List
                dataSource={savedProperties.slice(0, 3)}
                renderItem={(property) => (
                  <List.Item
                    actions={[
                      <Link key="view" href={`/properties/${property.id}`}>
                        <Button type="link" icon={<EyeOutlined />}>
                          View
                        </Button>
                      </Link>,
                    ]}
                  >
                    <List.Item.Meta
                      title={
                        <Link href={`/properties/${property.id}`} className="text-blue-600 hover:text-blue-800">
                          {property.title}
                        </Link>
                      }
                      description={
                        <div>
                          <Text strong className="text-lg">
                            ${property.price.toLocaleString()}
                          </Text>
                          <br />
                          <Text type="secondary">
                            <EnvironmentOutlined className="mr-1" />
                            {property.city}, {property.state}
                          </Text>
                        </div>
                      }
                    />
                  </List.Item>
                )}
              />
            )}
          </Card>
        </Col>

        {/* Search Alerts */}
        <Col xs={24} lg={12}>
          <Card
            title={
              <div className="flex items-center">
                <BellOutlined className="mr-2 text-orange-500" />
                Search Alerts
              </div>
            }
            extra={
              <Link href="/properties">
                <Button type="link">Manage</Button>
              </Link>
            }
          >
            {searchAlerts.length === 0 ? (
              <Empty description="No search alerts set up" image={Empty.PRESENTED_IMAGE_SIMPLE} />
            ) : (
              <List
                dataSource={searchAlerts}
                renderItem={(alert) => (
                  <List.Item
                    actions={[
                      alert.new_matches > 0 && (
                        <Tag key="matches" color="blue">
                          {alert.new_matches} new
                        </Tag>
                      ),
                    ]}
                  >
                    <List.Item.Meta
                      title={alert.name}
                      description={
                        <div>
                          <Text type="secondary">{alert.criteria}</Text>
                          <br />
                          <Text type="secondary" className="text-xs">
                            Created: {new Date(alert.created_at).toLocaleDateString()}
                          </Text>
                        </div>
                      }
                    />
                  </List.Item>
                )}
              />
            )}
          </Card>
        </Col>

        {/* Recent Inquiries */}
        <Col xs={24}>
          <Card
            title={
              <div className="flex items-center">
                <CalendarOutlined className="mr-2 text-green-500" />
                Recent Inquiries
              </div>
            }
            extra={
              <Link href="/inquiries">
                <Button type="link">View All</Button>
              </Link>
            }
          >
            {recentInquiries.length === 0 ? (
              <Empty description="No inquiries sent yet" image={Empty.PRESENTED_IMAGE_SIMPLE} />
            ) : (
              <List
                dataSource={recentInquiries.slice(0, 5)}
                renderItem={(inquiry) => (
                  <List.Item
                    actions={[
                      <Tag
                        key="status"
                        color={inquiry.status === "Responded" ? "green" : inquiry.status === "New" ? "blue" : "orange"}
                      >
                        {inquiry.status}
                      </Tag>,
                    ]}
                  >
                    <List.Item.Meta
                      title={
                        <Link href={`/properties/${inquiry.property_id}`} className="text-blue-600 hover:text-blue-800">
                          {inquiry.property_title}
                        </Link>
                      }
                      description={
                        <div>
                          <Text type="secondary" className="line-clamp-2">
                            {inquiry.message}
                          </Text>
                          <br />
                          <Text type="secondary" className="text-xs">
                            {new Date(inquiry.created_at).toLocaleDateString()}
                          </Text>
                        </div>
                      }
                    />
                  </List.Item>
                )}
              />
            )}
          </Card>
        </Col>
      </Row>
    </div>
  )
}
