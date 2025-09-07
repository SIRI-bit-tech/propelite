"use client"

import { useState, useEffect } from "react"
import { Row, Col, Typography, Empty, Spin } from "antd"
import MainLayout from "@/components/layout/main-layout"
import ProtectedRoute from "@/components/auth/protected-route"
import PropertyCard from "@/components/properties/property-card"
import type { Property } from "@/lib/property-types"

const { Title } = Typography

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFavorites()
  }, [])

  const fetchFavorites = async () => {
    try {
      const response = await fetch("/api/users/favorites")
      if (response.ok) {
        const data = await response.json()
        setFavorites(data.favorites || [])
      }
    } catch (error) {
      console.error("Failed to fetch favorites:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveFavorite = async (propertyId: number) => {
    try {
      const response = await fetch(`/api/users/favorites/${propertyId}`, {
        method: "DELETE",
      })
      if (response.ok) {
        setFavorites((prev) => prev.filter((p) => p.id !== propertyId))
      }
    } catch (error) {
      console.error("Failed to remove favorite:", error)
    }
  }

  return (
    <MainLayout>
      <ProtectedRoute>
        <div className="p-6">
          <Title level={2} className="mb-6">
            Favorite Properties
          </Title>

          {loading ? (
            <div className="flex justify-center py-12">
              <Spin size="large" />
            </div>
          ) : favorites.length === 0 ? (
            <Empty description="No favorite properties yet" className="py-12" />
          ) : (
            <Row gutter={[24, 24]}>
              {favorites.map((property) => (
                <Col xs={24} sm={12} lg={8} xl={6} key={property.id}>
                  <PropertyCard property={property} onFavorite={handleRemoveFavorite} isFavorited={true} />
                </Col>
              ))}
            </Row>
          )}
        </div>
      </ProtectedRoute>
    </MainLayout>
  )
}
