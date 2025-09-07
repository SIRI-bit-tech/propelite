import apiClient from "./api-client"

export interface PropertySearchFilters {
  search?: string
  propertyType?: string
  status?: string
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  bathrooms?: number
  city?: string
  state?: string
  amenityIds?: number[]
  page?: number
  limit?: number
}

export interface Property {
  id: number
  title: string
  description: string
  price: number
  type: string
  status: string
  bedrooms: number
  bathrooms: number
  squareFootage: number
  lotSize?: number
  yearBuilt: number
  address: string
  city: string
  state: string
  zipCode: string
  country: string
  latitude: number
  longitude: number
  isFeatured: boolean
  createdAt: string
  updatedAt: string
  userId: number
  userName: string
  images: PropertyImage[]
  amenities: Amenity[]
}

export interface PropertyImage {
  id: number
  imageUrl: string
  caption?: string
  isPrimary: boolean
  displayOrder: number
}

export interface Amenity {
  id: number
  name: string
  description?: string
  icon?: string
}

export interface CreatePropertyData {
  title: string
  description: string
  price: number
  type: string
  status?: string
  bedrooms: number
  bathrooms: number
  squareFootage: number
  lotSize?: number
  yearBuilt: number
  address: string
  city: string
  state: string
  zipCode: string
  country?: string
  latitude: number
  longitude: number
  isFeatured?: boolean
  amenityIds: number[]
}

export const propertyApi = {
  // Get all properties with filters
  getProperties: async (filters: PropertySearchFilters = {}) => {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        if (Array.isArray(value)) {
          value.forEach((v) => params.append(key, v.toString()))
        } else {
          params.append(key, value.toString())
        }
      }
    })

    const response = await apiClient.get(`/properties?${params.toString()}`)
    return response.data
  },

  // Get property by ID
  getProperty: async (id: number) => {
    const response = await apiClient.get(`/properties/${id}`)
    return response.data
  },

  // Create new property
  createProperty: async (data: CreatePropertyData) => {
    const response = await apiClient.post("/properties", data)
    return response.data
  },

  // Update property
  updateProperty: async (id: number, data: Partial<CreatePropertyData>) => {
    const response = await apiClient.put(`/properties/${id}`, data)
    return response.data
  },

  // Delete property
  deleteProperty: async (id: number) => {
    const response = await apiClient.delete(`/properties/${id}`)
    return response.data
  },

  // Toggle favorite
  toggleFavorite: async (id: number) => {
    const response = await apiClient.post(`/properties/${id}/favorite`)
    return response.data
  },

  // Get amenities
  getAmenities: async () => {
    const response = await apiClient.get("/amenities")
    return response.data
  },
}
