"use client"

import { Row, Col, Card, Statistic, Typography } from "antd"
import {
  HomeOutlined,
  EyeOutlined,
  HeartOutlined,
  UserOutlined,
  DollarOutlined,
  CalendarOutlined,
  MessageOutlined,
  TrophyOutlined,
} from "@ant-design/icons"

const { Title } = Typography

interface DashboardStatsProps {
  role: string
  stats: Record<string, number>
}

export default function DashboardStats({ role, stats }: DashboardStatsProps) {
  const getStatsForRole = () => {
    switch (role) {
      case "Buyer":
        return [
          {
            title: "Saved Properties",
            value: stats.savedProperties || 0,
            icon: <HeartOutlined />,
            color: "#ff4d4f",
          },
          {
            title: "Property Views",
            value: stats.propertyViews || 0,
            icon: <EyeOutlined />,
            color: "#1890ff",
          },
          {
            title: "Active Alerts",
            value: stats.activeAlerts || 0,
            icon: <CalendarOutlined />,
            color: "#52c41a",
          },
          {
            title: "Inquiries Sent",
            value: stats.inquiriesSent || 0,
            icon: <MessageOutlined />,
            color: "#fa8c16",
          },
        ]

      case "Agent":
        return [
          {
            title: "Active Listings",
            value: stats.activeListings || 0,
            icon: <HomeOutlined />,
            color: "#1890ff",
          },
          {
            title: "Total Views",
            value: stats.totalViews || 0,
            icon: <EyeOutlined />,
            color: "#52c41a",
          },
          {
            title: "New Leads",
            value: stats.newLeads || 0,
            icon: <UserOutlined />,
            color: "#fa8c16",
          },
          {
            title: "This Month Sales",
            value: stats.monthlySales || 0,
            prefix: "$",
            icon: <DollarOutlined />,
            color: "#722ed1",
          },
        ]

      case "PropertyOwner":
        return [
          {
            title: "My Properties",
            value: stats.myProperties || 0,
            icon: <HomeOutlined />,
            color: "#1890ff",
          },
          {
            title: "Total Views",
            value: stats.totalViews || 0,
            icon: <EyeOutlined />,
            color: "#52c41a",
          },
          {
            title: "Inquiries",
            value: stats.inquiries || 0,
            icon: <MessageOutlined />,
            color: "#fa8c16",
          },
          {
            title: "Monthly Revenue",
            value: stats.monthlyRevenue || 0,
            prefix: "$",
            icon: <DollarOutlined />,
            color: "#722ed1",
          },
        ]

      case "Admin":
        return [
          {
            title: "Total Users",
            value: stats.totalUsers || 0,
            icon: <UserOutlined />,
            color: "#1890ff",
          },
          {
            title: "Total Properties",
            value: stats.totalProperties || 0,
            icon: <HomeOutlined />,
            color: "#52c41a",
          },
          {
            title: "Monthly Revenue",
            value: stats.monthlyRevenue || 0,
            prefix: "$",
            icon: <DollarOutlined />,
            color: "#fa8c16",
          },
          {
            title: "Active Agents",
            value: stats.activeAgents || 0,
            icon: <TrophyOutlined />,
            color: "#722ed1",
          },
        ]

      default:
        return []
    }
  }

  const statsData = getStatsForRole()

  return (
    <div className="mb-6">
      <Title level={4} className="mb-4">
        Overview
      </Title>
      <Row gutter={[16, 16]}>
        {statsData.map((stat, index) => (
          <Col xs={12} sm={6} key={index}>
            <Card>
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={stat.prefix}
                valueStyle={{ color: stat.color }}
                prefix={stat.icon}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}
