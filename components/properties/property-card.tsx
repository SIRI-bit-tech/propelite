"use client"

import type React from "react"
import { Card, Typography, Tag, Space, Button, Avatar } from "antd"
import {
  HeartOutlined,
  HeartFilled,
  EyeOutlined,
  HomeOutlined,
  CarOutlined,
  EnvironmentOutlined,
  UserOutlined,
} from "@ant-design/icons"
import Link from "next/link"
import type { Property } from "@/lib/property-types"

const { Title, Text, Paragraph } = Typography
const { Meta } = Card

interface PropertyCardProps {
  property: Property
  onFavorite?: (propertyId: number) => void
  isFavorited?: boolean
  showActions?: boolean
}

export default function PropertyCard({
  property,
  onFavorite,
  isFavorited = false,
  showActions = true,
}: PropertyCardProps) {
  const formatPrice = (price: number, listingType: string) => {
    const formatted = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)

    return listingType === "Rent" ? `${formatted}/month` : formatted
  }

  const getPropertyTypeIcon = (type: string) => {
    switch (type) {
      case "House":
        return <HomeOutlined />
      case "Apartment":
      case "Condo":
        return <HomeOutlined />
      case "Commercial":
        return <CarOutlined />
      default:
        return <HomeOutlined />
    }
  }

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onFavorite?.(property.id)
  }

  return (
    <Card
      hoverable
      className="h-full"
      cover={
        <div className="relative">
          <img
            alt={property.title}
            src={`/placeholder_image.png?height=200&width=300&text=${encodeURIComponent(property.title)}`}
            className="h-48 w-full object-cover"
          />
          <div className="absolute top-2 left-2">
            <Tag color={property.listing_type === "Sale" ? "blue" : "green"}>For {property.listing_type}</Tag>
          </div>
          <div className="absolute top-2 right-2">
            <Tag color={property.status === "Active" ? "success" : "warning"}>{property.status}</Tag>
          </div>
          {showActions && (
            <div className="absolute bottom-2 right-2">
              <Button
                type="text"
                shape="circle"
                icon={isFavorited ? <HeartFilled className="text-red-500" /> : <HeartOutlined />}
                onClick={handleFavorite}
                className="bg-white bg-opacity-80 hover:bg-opacity-100"
              />
            </div>
          )}
        </div>
      }
      actions={
        showActions
          ? [
              <Link key="view" href={`/properties/${property.id}`}>
                <Button type="primary" block>
                  View Details
                </Button>
              </Link>,
            ]
          : undefined
      }
    >
      <div className="space-y-3">
        <div>
          <Title level={4} className="mb-1 line-clamp-2">
            {property.title}
          </Title>
          <Text className="text-2xl font-bold text-blue-600">{formatPrice(property.price, property.listing_type)}</Text>
        </div>

        <div className="flex items-center text-gray-600">
          <EnvironmentOutlined className="mr-1" />
          <Text type="secondary">
            {property.city}, {property.state} {property.zip_code}
          </Text>
        </div>

        {property.description && (
          <Paragraph type="secondary" className="line-clamp-2 text-sm" ellipsis={{ rows: 2 }}>
            {property.description}
          </Paragraph>
        )}

        <div className="flex items-center justify-between">
          <Space size="large">
            {property.bedrooms && (
              <div className="flex items-center">
                <HomeOutlined className="mr-1 text-gray-400" />
                <Text type="secondary">{property.bedrooms} bed</Text>
              </div>
            )}
            {property.bathrooms && (
              <div className="flex items-center">
                <HomeOutlined className="mr-1 text-gray-400" />
                <Text type="secondary">{property.bathrooms} bath</Text>
              </div>
            )}
            {property.square_footage && (
              <div className="flex items-center">
                <Text type="secondary">{property.square_footage.toLocaleString()} sqft</Text>
              </div>
            )}
          </Space>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div className="flex items-center">
            <Avatar size="small" icon={<UserOutlined />} className="mr-2" />
            <div>
              <Text className="text-xs text-gray-500">Listed by</Text>
              <br />
              <Text className="text-sm font-medium">
                {property.agent ? `${property.agent.first_name} ${property.agent.last_name}` : "PropElite Agent"}
              </Text>
            </div>
          </div>

          <div className="flex items-center text-gray-400">
            <EyeOutlined className="mr-1" />
            <Text type="secondary" className="text-xs">
              {property.view_count} views
            </Text>
          </div>
        </div>
      </div>
    </Card>
  )
}
