"use client"
import { Typography, Button, Row, Col, Card, Space, Input, Statistic } from "antd"
import { SearchOutlined, HomeOutlined, UserOutlined, SafetyOutlined } from "@ant-design/icons"
import Link from "next/link"
import MainLayout from "@/components/layout/main-layout"
import Logo from "@/components/ui/logo"

const { Title, Paragraph } = Typography
const { Search } = Input

export default function HomePage() {
  const handleSearch = (value: string) => {
    // TODO: Implement search functionality
    console.log("Search:", value)
  }

  return (
    <MainLayout>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-4">
            <Logo />
          </div>
          <Paragraph className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Discover premium real estate opportunities with PropElite. Connecting dreams with properties since day one.
          </Paragraph>

          <div className="max-w-2xl mx-auto">
            <Search
              placeholder="Search by location, property type, or price range..."
              allowClear
              enterButton={
                <Button type="primary" icon={<SearchOutlined />}>
                  Search
                </Button>
              }
              size="large"
              onSearch={handleSearch}
            />
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <Row gutter={[32, 32]} justify="center">
            <Col xs={12} sm={6}>
              <Statistic
                title="Properties Listed"
                value={1250}
                prefix={<HomeOutlined />}
                valueStyle={{ color: "#1890ff" }}
              />
            </Col>
            <Col xs={12} sm={6}>
              <Statistic
                title="Happy Clients"
                value={850}
                prefix={<UserOutlined />}
                valueStyle={{ color: "#52c41a" }}
              />
            </Col>
            <Col xs={12} sm={6}>
              <Statistic
                title="Expert Agents"
                value={45}
                prefix={<SafetyOutlined />}
                valueStyle={{ color: "#fa8c16" }}
              />
            </Col>
            <Col xs={12} sm={6}>
              <Statistic title="Years Experience" value={15} suffix="+" valueStyle={{ color: "#722ed1" }} />
            </Col>
          </Row>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Title level={2}>Why Choose PropElite?</Title>
            <Paragraph className="text-lg text-gray-600 max-w-2xl mx-auto">
              We provide comprehensive real estate services with cutting-edge technology and personalized attention to
              help you find the perfect property.
            </Paragraph>
          </div>

          <Row gutter={[32, 32]}>
            <Col xs={24} md={8}>
              <Card className="text-center h-full">
                <SearchOutlined className="text-4xl text-blue-600 mb-4" />
                <Title level={4}>Advanced Search</Title>
                <Paragraph>
                  Find properties with our powerful search filters including location, price range, amenities, and more.
                </Paragraph>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card className="text-center h-full">
                <UserOutlined className="text-4xl text-green-600 mb-4" />
                <Title level={4}>Expert Agents</Title>
                <Paragraph>
                  Work with certified real estate professionals who know the market and will guide you through every
                  step.
                </Paragraph>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card className="text-center h-full">
                <SafetyOutlined className="text-4xl text-orange-600 mb-4" />
                <Title level={4}>Secure Transactions</Title>
                <Paragraph>
                  All transactions are protected with industry-leading security measures and legal compliance.
                </Paragraph>
              </Card>
            </Col>
          </Row>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <Title level={2} className="text-white mb-4">
            Ready to Get Started?
          </Title>
          <Paragraph className="text-xl text-blue-100 mb-8">
            Join thousands of satisfied clients who found their dream properties with PropElite.
          </Paragraph>
          <Space size="large">
            <Link href="/register">
              <Button type="primary" size="large" ghost>
                Sign Up Now
              </Button>
            </Link>
            <Link href="/properties">
              <Button size="large" className="bg-white text-blue-600 border-white hover:bg-gray-100">
                Browse Properties
              </Button>
            </Link>
          </Space>
        </div>
      </div>
    </MainLayout>
  )
}
