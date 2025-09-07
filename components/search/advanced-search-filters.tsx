"use client"

import { useState, useEffect } from "react"
import {
  Card,
  Row,
  Col,
  Slider,
  Select,
  InputNumber,
  Checkbox,
  Button,
  Typography,
  Collapse,
  Space,
  Divider,
} from "antd"
import { FilterOutlined, SaveOutlined } from "@ant-design/icons"
import type { PropertyFilters, Amenity } from "@/lib/property-types"

const { Title, Text } = Typography
const { Panel } = Collapse
const { Option } = Select

interface AdvancedSearchFiltersProps {
  filters: PropertyFilters
  onFiltersChange: (filters: PropertyFilters) => void
  onSaveSearch?: (searchName: string, filters: PropertyFilters) => void
}

export default function AdvancedSearchFilters({ filters, onFiltersChange, onSaveSearch }: AdvancedSearchFiltersProps) {
  const [amenities, setAmenities] = useState<Amenity[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000000])
  const [showSaveDialog, setShowSaveDialog] = useState(false)

  useEffect(() => {
    fetchAmenities()
    // Initialize price range from filters
    if (filters.min_price || filters.max_price) {
      setPriceRange([filters.min_price || 0, filters.max_price || 5000000])
    }
  }, [filters.min_price, filters.max_price])

  const fetchAmenities = async () => {
    try {
      const response = await fetch("/api/amenities")
      if (response.ok) {
        const data = await response.json()
        setAmenities(data.amenities)
      }
    } catch (error) {
      console.error("Failed to fetch amenities:", error)
    }
  }

  const handlePriceRangeChange = (value: [number, number]) => {
    setPriceRange(value)
    onFiltersChange({
      ...filters,
      min_price: value[0],
      max_price: value[1],
    })
  }

  const handleFilterChange = (key: keyof PropertyFilters, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    })
  }

  const handleAmenitiesChange = (checkedValues: number[]) => {
    onFiltersChange({
      ...filters,
      amenities: checkedValues,
    })
  }

  const clearAllFilters = () => {
    setPriceRange([0, 5000000])
    onFiltersChange({
      page: 1,
      limit: 12,
    })
  }

  const formatPrice = (value: number) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`
    } else if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`
    }
    return `$${value}`
  }

  const groupedAmenities = amenities.reduce(
    (acc, amenity) => {
      const category = amenity.category || "Other"
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push(amenity)
      return acc
    },
    {} as Record<string, Amenity[]>,
  )

  return (
    <Card
      title={
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <FilterOutlined className="mr-2" />
            <span>Advanced Filters</span>
          </div>
          <Space>
            {onSaveSearch && (
              <Button type="link" icon={<SaveOutlined />} onClick={() => setShowSaveDialog(true)}>
                Save Search
              </Button>
            )}
            <Button type="link" onClick={clearAllFilters}>
              Clear All
            </Button>
          </Space>
        </div>
      }
      className="mb-6"
    >
      <Collapse defaultActiveKey={["price", "property-details"]} ghost>
        {/* Price Range */}
        <Panel header="Price Range" key="price">
          <div className="px-4">
            <Slider
              range
              min={0}
              max={5000000}
              step={10000}
              value={priceRange}
              onChange={handlePriceRangeChange}
              tooltip={{
                formatter: formatPrice,
              }}
              className="mb-4"
            />
            <Row gutter={16}>
              <Col span={12}>
                <div>
                  <Text type="secondary">Min Price</Text>
                  <InputNumber
                    className="w-full"
                    value={priceRange[0]}
                    formatter={(value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                    parser={(value) => value!.replace(/\$\s?|(,*)/g, "")}
                    onChange={(value) => handlePriceRangeChange([value || 0, priceRange[1]])}
                  />
                </div>
              </Col>
              <Col span={12}>
                <div>
                  <Text type="secondary">Max Price</Text>
                  <InputNumber
                    className="w-full"
                    value={priceRange[1]}
                    formatter={(value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                    parser={(value) => value!.replace(/\$\s?|(,*)/g, "")}
                    onChange={(value) => handlePriceRangeChange([priceRange[0], value || 5000000])}
                  />
                </div>
              </Col>
            </Row>
          </div>
        </Panel>

        {/* Property Details */}
        <Panel header="Property Details" key="property-details">
          <Row gutter={[16, 16]}>
            <Col span={12}>
              <div>
                <Text type="secondary">Bedrooms</Text>
                <Select
                  placeholder="Any"
                  allowClear
                  className="w-full"
                  value={filters.bedrooms}
                  onChange={(value) => handleFilterChange("bedrooms", value)}
                >
                  <Option value={1}>1+</Option>
                  <Option value={2}>2+</Option>
                  <Option value={3}>3+</Option>
                  <Option value={4}>4+</Option>
                  <Option value={5}>5+</Option>
                </Select>
              </div>
            </Col>
            <Col span={12}>
              <div>
                <Text type="secondary">Bathrooms</Text>
                <Select
                  placeholder="Any"
                  allowClear
                  className="w-full"
                  value={filters.bathrooms}
                  onChange={(value) => handleFilterChange("bathrooms", value)}
                >
                  <Option value={1}>1+</Option>
                  <Option value={1.5}>1.5+</Option>
                  <Option value={2}>2+</Option>
                  <Option value={2.5}>2.5+</Option>
                  <Option value={3}>3+</Option>
                  <Option value={4}>4+</Option>
                </Select>
              </div>
            </Col>
          </Row>
        </Panel>

        {/* Location */}
        <Panel header="Location" key="location">
          <Row gutter={[16, 16]}>
            <Col span={12}>
              <div>
                <Text type="secondary">State</Text>
                <Select
                  placeholder="Select state"
                  allowClear
                  className="w-full"
                  value={filters.state}
                  onChange={(value) => handleFilterChange("state", value)}
                  showSearch
                >
                  <Option value="CA">California</Option>
                  <Option value="NY">New York</Option>
                  <Option value="TX">Texas</Option>
                  <Option value="FL">Florida</Option>
                  <Option value="WA">Washington</Option>
                  <Option value="CO">Colorado</Option>
                </Select>
              </div>
            </Col>
            <Col span={12}>
              <div>
                <Text type="secondary">City</Text>
                <Select
                  placeholder="Select city"
                  allowClear
                  className="w-full"
                  value={filters.city}
                  onChange={(value) => handleFilterChange("city", value)}
                  showSearch
                >
                  <Option value="Beverly Hills">Beverly Hills</Option>
                  <Option value="San Francisco">San Francisco</Option>
                  <Option value="New York">New York</Option>
                  <Option value="Miami">Miami</Option>
                  <Option value="Seattle">Seattle</Option>
                  <Option value="Austin">Austin</Option>
                  <Option value="Denver">Denver</Option>
                </Select>
              </div>
            </Col>
          </Row>
        </Panel>

        {/* Amenities */}
        <Panel header="Amenities" key="amenities">
          <Checkbox.Group value={filters.amenities} onChange={handleAmenitiesChange} className="w-full">
            {Object.entries(groupedAmenities).map(([category, categoryAmenities]) => (
              <div key={category} className="mb-4">
                <Title level={5} className="mb-2">
                  {category}
                </Title>
                <Row gutter={[8, 8]}>
                  {categoryAmenities.map((amenity) => (
                    <Col span={12} key={amenity.id}>
                      <Checkbox value={amenity.id}>{amenity.name}</Checkbox>
                    </Col>
                  ))}
                </Row>
                {category !== Object.keys(groupedAmenities)[Object.keys(groupedAmenities).length - 1] && (
                  <Divider className="my-3" />
                )}
              </div>
            ))}
          </Checkbox.Group>
        </Panel>
      </Collapse>
    </Card>
  )
}
