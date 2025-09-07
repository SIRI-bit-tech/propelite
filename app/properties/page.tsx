"use client"

import { useState, useEffect } from "react"
import { Row, Col, Card, Button, Pagination, Spin, Empty, Typography, Drawer } from "antd"
import { FilterOutlined, AppstoreOutlined, UnorderedListOutlined } from "@ant-design/icons"
import MainLayout from "@/components/layout/main-layout"
import PropertyCard from "@/components/properties/property-card"
import AdvancedSearchFilters from "@/components/search/advanced-search-filters"
import SearchSuggestions from "@/components/search/search-suggestions"
import SavedSearches from "@/components/search/saved-searches"
import { propertyApi, type Property, type PropertySearchFilters } from "@/lib/property-api"

const { Title } = Typography

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [filtersVisible, setFiltersVisible] = useState(false)
  const [filters, setFilters] = useState<PropertySearchFilters>({
    page: 1,
    limit: 12,
  })

  useEffect(() => {
    fetchProperties()
  }, [filters])

  const fetchProperties = async () => {
    setLoading(true)
    try {
      const data = await propertyApi.getProperties(filters)
      setProperties(data.properties)
      setTotal(data.total)
    } catch (error) {
      console.error("Failed to fetch properties:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (value: string) => {
    setFilters((prev) => ({ ...prev, search: value, page: 1 }))
    setCurrentPage(1)
  }

  const handleFiltersChange = (newFilters: PropertySearchFilters) => {
    setFilters(newFilters)
    setCurrentPage(1)
  }

  const handleLoadSavedSearch = (savedFilters: PropertySearchFilters) => {
    setFilters({ ...savedFilters, page: 1, limit: 12 })
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    setFilters((prev) => ({ ...prev, page }))
  }

  const getActiveFiltersCount = () => {
    const filterKeys = Object.keys(filters).filter(
      (key) => key !== "page" && key !== "limit" && filters[key as keyof PropertySearchFilters] !== undefined,
    )
    return filterKeys.length
  }

  return (
    <MainLayout>
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <Title level={2}>Browse Properties</Title>

          {/* Search Bar */}
          <Card className="mb-4">
            <SearchSuggestions onSearch={handleSearch} />
          </Card>

          {/* Saved Searches - Only show for authenticated users */}
          <SavedSearches onLoadSearch={handleLoadSavedSearch} />
        </div>

        <Row gutter={24}>
          {/* Desktop Filters Sidebar */}
          <Col xs={0} lg={6}>
            <div className="sticky top-4">
              <AdvancedSearchFilters filters={filters} onFiltersChange={handleFiltersChange} />
            </div>
          </Col>

          {/* Main Content */}
          <Col xs={24} lg={18}>
            {/* Results Header */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <Title level={4} className="mb-0">
                  {total} Properties Found
                </Title>
                {getActiveFiltersCount() > 0 && (
                  <span className="text-sm text-gray-500">
                    {getActiveFiltersCount()} filter{getActiveFiltersCount() > 1 ? "s" : ""} applied
                  </span>
                )}
              </div>

              <div className="flex items-center space-x-2">
                {/* Mobile Filter Button */}
                <Button className="lg:hidden" icon={<FilterOutlined />} onClick={() => setFiltersVisible(true)}>
                  Filters {getActiveFiltersCount() > 0 && `(${getActiveFiltersCount()})`}
                </Button>

                {/* View Mode Toggle */}
                <Button.Group>
                  <Button
                    type={viewMode === "grid" ? "primary" : "default"}
                    icon={<AppstoreOutlined />}
                    onClick={() => setViewMode("grid")}
                  />
                  <Button
                    type={viewMode === "list" ? "primary" : "default"}
                    icon={<UnorderedListOutlined />}
                    onClick={() => setViewMode("list")}
                  />
                </Button.Group>
              </div>
            </div>

            {/* Properties Grid/List */}
            {loading ? (
              <div className="flex justify-center py-12">
                <Spin size="large" />
              </div>
            ) : properties.length === 0 ? (
              <Empty description="No properties found matching your criteria" className="py-12" />
            ) : (
              <>
                <Row gutter={[24, 24]}>
                  {properties.map((property) => (
                    <Col
                      xs={24}
                      sm={viewMode === "grid" ? 12 : 24}
                      lg={viewMode === "grid" ? 12 : 24}
                      xl={viewMode === "grid" ? 8 : 24}
                      key={property.id}
                    >
                      <PropertyCard property={property} />
                    </Col>
                  ))}
                </Row>

                {/* Pagination */}
                <div className="flex justify-center mt-8">
                  <Pagination
                    current={currentPage}
                    total={total}
                    pageSize={filters.limit || 12}
                    onChange={handlePageChange}
                    showSizeChanger={false}
                    showQuickJumper
                    showTotal={(total, range) => `${range[0]}-${range[1]} of ${total} properties`}
                  />
                </div>
              </>
            )}
          </Col>
        </Row>

        {/* Mobile Filters Drawer */}
        <Drawer
          title="Filters"
          placement="right"
          onClose={() => setFiltersVisible(false)}
          open={filtersVisible}
          width={320}
        >
          <AdvancedSearchFilters
            filters={filters}
            onFiltersChange={(newFilters) => {
              handleFiltersChange(newFilters)
              setFiltersVisible(false)
            }}
          />
        </Drawer>
      </div>
    </MainLayout>
  )
}
