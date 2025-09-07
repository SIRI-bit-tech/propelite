"use client"

import { useEffect, useState } from "react"
import { Form, Input, InputNumber, Select, Button, Card, Row, Col, Typography, Checkbox, message } from "antd"
import { useRouter } from "next/navigation"
import type { Property, CreatePropertyData, Amenity } from "@/lib/property-types"

const { Title } = Typography
const { TextArea } = Input
const { Option } = Select

interface PropertyFormProps {
  property?: Property
  onSubmit: (data: CreatePropertyData) => Promise<boolean>
  loading?: boolean
}

export default function PropertyForm({ property, onSubmit, loading = false }: PropertyFormProps) {
  const [form] = Form.useForm()
  const router = useRouter()
  const [amenities, setAmenities] = useState<Amenity[]>([])
  const [loadingAmenities, setLoadingAmenities] = useState(true)

  useEffect(() => {
    fetchAmenities()
  }, [])

  useEffect(() => {
    if (property) {
      form.setFieldsValue({
        title: property.title,
        description: property.description,
        price: property.price,
        property_type: property.property_type,
        listing_type: property.listing_type,
        address: property.address,
        city: property.city,
        state: property.state,
        zip_code: property.zip_code,
        country: property.country,
        bedrooms: property.bedrooms,
        bathrooms: property.bathrooms,
        square_footage: property.square_footage,
        lot_size: property.lot_size,
        year_built: property.year_built,
        amenity_ids: property.amenities?.map((a) => a.id) || [],
      })
    }
  }, [property, form])

  const fetchAmenities = async () => {
    try {
      const response = await fetch("/api/amenities")
      if (response.ok) {
        const data = await response.json()
        setAmenities(data.amenities)
      }
    } catch (error) {
      console.error("Failed to fetch amenities:", error)
      message.error("Failed to load amenities")
    } finally {
      setLoadingAmenities(false)
    }
  }

  const handleSubmit = async (values: any) => {
    const success = await onSubmit(values)
    if (success) {
      if (!property) {
        form.resetFields()
      }
      router.push("/dashboard")
    }
  }

  const propertyTypes = [
    { value: "House", label: "House" },
    { value: "Apartment", label: "Apartment" },
    { value: "Condo", label: "Condo" },
    { value: "Townhouse", label: "Townhouse" },
    { value: "Commercial", label: "Commercial" },
    { value: "Land", label: "Land" },
  ]

  const listingTypes = [
    { value: "Sale", label: "For Sale" },
    { value: "Rent", label: "For Rent" },
  ]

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
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <Title level={2} className="mb-6">
          {property ? "Edit Property" : "Add New Property"}
        </Title>

        <Form form={form} layout="vertical" onFinish={handleSubmit} size="large">
          {/* Basic Information */}
          <Card title="Basic Information" className="mb-6">
            <Row gutter={16}>
              <Col span={24}>
                <Form.Item
                  name="title"
                  label="Property Title"
                  rules={[{ required: true, message: "Please enter property title" }]}
                >
                  <Input placeholder="Enter property title" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="property_type"
                  label="Property Type"
                  rules={[{ required: true, message: "Please select property type" }]}
                >
                  <Select placeholder="Select property type">
                    {propertyTypes.map((type) => (
                      <Option key={type.value} value={type.value}>
                        {type.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="listing_type"
                  label="Listing Type"
                  rules={[{ required: true, message: "Please select listing type" }]}
                >
                  <Select placeholder="Select listing type">
                    {listingTypes.map((type) => (
                      <Option key={type.value} value={type.value}>
                        {type.label}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={24}>
                <Form.Item name="price" label="Price" rules={[{ required: true, message: "Please enter price" }]}>
                  <InputNumber
                    className="w-full"
                    formatter={(value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                    parser={(value) => value!.replace(/\$\s?|(,*)/g, "")}
                    placeholder="Enter price"
                    min={0}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item name="description" label="Description">
              <TextArea rows={4} placeholder="Enter property description" />
            </Form.Item>
          </Card>

          {/* Location */}
          <Card title="Location" className="mb-6">
            <Row gutter={16}>
              <Col span={24}>
                <Form.Item
                  name="address"
                  label="Street Address"
                  rules={[{ required: true, message: "Please enter address" }]}
                >
                  <Input placeholder="Enter street address" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={8}>
                <Form.Item name="city" label="City" rules={[{ required: true, message: "Please enter city" }]}>
                  <Input placeholder="Enter city" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="state" label="State" rules={[{ required: true, message: "Please enter state" }]}>
                  <Input placeholder="Enter state" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="zip_code"
                  label="ZIP Code"
                  rules={[{ required: true, message: "Please enter ZIP code" }]}
                >
                  <Input placeholder="Enter ZIP code" />
                </Form.Item>
              </Col>
            </Row>
          </Card>

          {/* Property Details */}
          <Card title="Property Details" className="mb-6">
            <Row gutter={16}>
              <Col span={6}>
                <Form.Item name="bedrooms" label="Bedrooms">
                  <InputNumber className="w-full" min={0} placeholder="Bedrooms" />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item name="bathrooms" label="Bathrooms">
                  <InputNumber className="w-full" min={0} step={0.5} placeholder="Bathrooms" />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item name="square_footage" label="Square Footage">
                  <InputNumber className="w-full" min={0} placeholder="Sq ft" />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item name="year_built" label="Year Built">
                  <InputNumber className="w-full" min={1800} max={new Date().getFullYear()} placeholder="Year" />
                </Form.Item>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="lot_size" label="Lot Size (acres)">
                  <InputNumber className="w-full" min={0} step={0.1} placeholder="Lot size in acres" />
                </Form.Item>
              </Col>
            </Row>
          </Card>

          {/* Amenities */}
          <Card title="Amenities" className="mb-6">
            <Form.Item name="amenity_ids">
              <div className="space-y-4">
                {Object.entries(groupedAmenities).map(([category, categoryAmenities]) => (
                  <div key={category}>
                    <Title level={5} className="mb-2">
                      {category}
                    </Title>
                    <Checkbox.Group>
                      <Row gutter={[16, 8]}>
                        {categoryAmenities.map((amenity) => (
                          <Col span={8} key={amenity.id}>
                            <Checkbox value={amenity.id}>{amenity.name}</Checkbox>
                          </Col>
                        ))}
                      </Row>
                    </Checkbox.Group>
                  </div>
                ))}
              </div>
            </Form.Item>
          </Card>

          {/* Submit Buttons */}
          <div className="flex justify-end space-x-4">
            <Button size="large" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button type="primary" htmlType="submit" size="large" loading={loading}>
              {property ? "Update Property" : "Create Property"}
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  )
}
