// Mock property database - replace with actual PostgreSQL queries in production
import type { Property, Amenity, CreatePropertyData } from "./property-types"

// Mock data
const mockProperties: Property[] = [
  {
    id: 1,
    title: "Stunning Modern Estate with Pool",
    description:
      "Breathtaking contemporary home featuring an open floor plan, gourmet kitchen with granite countertops, master suite with walk-in closet, and resort-style backyard with swimming pool.",
    price: 1250000.0,
    property_type: "House",
    listing_type: "Sale",
    status: "Active",
    address: "123 Luxury Lane",
    city: "Beverly Hills",
    state: "CA",
    zip_code: "90210",
    country: "USA",
    latitude: 34.0736,
    longitude: -118.4004,
    bedrooms: 5,
    bathrooms: 4.5,
    square_footage: 4200,
    lot_size: 0.75,
    year_built: 2018,
    agent_id: 2,
    view_count: 245,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    agent: {
      id: 2,
      first_name: "Sarah",
      last_name: "Johnson",
      email: "sarah.johnson@propelite.com",
      phone_number: "555-0101",
      brokerage: "Elite Realty Group",
    },
  },
  {
    id: 2,
    title: "Charming Victorian Home",
    description:
      "Beautifully restored Victorian home with original hardwood floors, period details, and modern updates.",
    price: 875000.0,
    property_type: "House",
    listing_type: "Sale",
    status: "Active",
    address: "456 Heritage Street",
    city: "San Francisco",
    state: "CA",
    zip_code: "94102",
    country: "USA",
    latitude: 37.7749,
    longitude: -122.4194,
    bedrooms: 4,
    bathrooms: 3.0,
    square_footage: 2800,
    lot_size: 0.25,
    year_built: 1895,
    agent_id: 3,
    view_count: 189,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    agent: {
      id: 3,
      first_name: "Mike",
      last_name: "Chen",
      email: "mike.chen@propelite.com",
      phone_number: "555-0102",
      brokerage: "Premier Properties",
    },
  },
  {
    id: 3,
    title: "Downtown Luxury Penthouse",
    description:
      "Spectacular penthouse with panoramic city views, floor-to-ceiling windows, gourmet kitchen, and private terrace.",
    price: 4500.0,
    property_type: "Apartment",
    listing_type: "Rent",
    status: "Active",
    address: "100 Skyline Drive, Unit PH1",
    city: "New York",
    state: "NY",
    zip_code: "10001",
    country: "USA",
    latitude: 40.7128,
    longitude: -74.006,
    bedrooms: 2,
    bathrooms: 2.0,
    square_footage: 1800,
    year_built: 2020,
    agent_id: 4,
    view_count: 312,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    agent: {
      id: 4,
      first_name: "Lisa",
      last_name: "Rodriguez",
      email: "lisa.rodriguez@propelite.com",
      phone_number: "555-0103",
      brokerage: "Luxury Homes Inc",
    },
  },
]

const mockAmenities: Amenity[] = [
  { id: 1, name: "Swimming Pool", category: "Exterior", icon: "home", is_active: true },
  { id: 2, name: "Garage", category: "Exterior", icon: "car", is_active: true },
  { id: 3, name: "Fireplace", category: "Interior", icon: "fire", is_active: true },
  { id: 4, name: "Hardwood Floors", category: "Interior", icon: "home", is_active: true },
  { id: 5, name: "Central Air", category: "Utilities", icon: "home", is_active: true },
  { id: 6, name: "Security System", category: "Utilities", icon: "safety", is_active: true },
]

export async function getAllProperties(filters?: any): Promise<{ properties: Property[]; total: number }> {
  let filteredProperties = [...mockProperties]

  if (filters?.search) {
    const search = filters.search.toLowerCase()
    filteredProperties = filteredProperties.filter(
      (p) =>
        p.title.toLowerCase().includes(search) ||
        p.city.toLowerCase().includes(search) ||
        p.state.toLowerCase().includes(search) ||
        p.description?.toLowerCase().includes(search),
    )
  }

  if (filters?.property_type) {
    filteredProperties = filteredProperties.filter((p) => p.property_type === filters.property_type)
  }

  if (filters?.listing_type) {
    filteredProperties = filteredProperties.filter((p) => p.listing_type === filters.listing_type)
  }

  if (filters?.min_price) {
    filteredProperties = filteredProperties.filter((p) => p.price >= filters.min_price)
  }

  if (filters?.max_price) {
    filteredProperties = filteredProperties.filter((p) => p.price <= filters.max_price)
  }

  if (filters?.city) {
    filteredProperties = filteredProperties.filter((p) => p.city.toLowerCase().includes(filters.city.toLowerCase()))
  }

  const page = filters?.page || 1
  const limit = filters?.limit || 10
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit

  return {
    properties: filteredProperties.slice(startIndex, endIndex),
    total: filteredProperties.length,
  }
}

export async function getPropertyById(id: number): Promise<Property | null> {
  const property = mockProperties.find((p) => p.id === id)
  if (property) {
    // Increment view count
    property.view_count += 1
  }
  return property || null
}

export async function createProperty(data: CreatePropertyData, userId: number): Promise<Property> {
  const newProperty: Property = {
    id: mockProperties.length + 1,
    ...data,
    status: "Active",
    country: data.country || "USA",
    agent_id: userId,
    view_count: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  mockProperties.push(newProperty)
  return newProperty
}

export async function updateProperty(
  id: number,
  data: Partial<CreatePropertyData>,
  userId: number,
): Promise<Property | null> {
  const propertyIndex = mockProperties.findIndex((p) => p.id === id)
  if (propertyIndex === -1) return null

  const property = mockProperties[propertyIndex]

  // Check if user owns this property or is the agent
  if (property.agent_id !== userId && property.owner_id !== userId) {
    return null
  }

  mockProperties[propertyIndex] = {
    ...property,
    ...data,
    updated_at: new Date().toISOString(),
  }

  return mockProperties[propertyIndex]
}

export async function deleteProperty(id: number, userId: number): Promise<boolean> {
  const propertyIndex = mockProperties.findIndex((p) => p.id === id)
  if (propertyIndex === -1) return false

  const property = mockProperties[propertyIndex]

  // Check if user owns this property or is the agent
  if (property.agent_id !== userId && property.owner_id !== userId) {
    return false
  }

  mockProperties.splice(propertyIndex, 1)
  return true
}

export async function getAllAmenities(): Promise<Amenity[]> {
  return mockAmenities.filter((a) => a.is_active)
}

export async function getPropertiesByAgent(agentId: number): Promise<Property[]> {
  return mockProperties.filter((p) => p.agent_id === agentId)
}
