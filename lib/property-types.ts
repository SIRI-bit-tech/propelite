export interface Property {
  id: number
  title: string
  description?: string
  price: number
  property_type: "House" | "Apartment" | "Condo" | "Townhouse" | "Commercial" | "Land"
  listing_type: "Sale" | "Rent"
  status: "Active" | "Pending" | "Sold" | "Rented" | "Inactive"
  address: string
  city: string
  state: string
  zip_code: string
  country: string
  latitude?: number
  longitude?: number
  bedrooms?: number
  bathrooms?: number
  square_footage?: number
  lot_size?: number
  year_built?: number
  agent_id?: number
  owner_id?: number
  view_count: number
  featured_until?: string
  created_at: string
  updated_at: string
  images?: PropertyImage[]
  amenities?: Amenity[]
  agent?: {
    id: number
    first_name: string
    last_name: string
    email: string
    phone_number?: string
    brokerage?: string
  }
}

export interface PropertyImage {
  id: number
  property_id: number
  image_url: string
  thumbnail_url?: string
  is_primary: boolean
  display_order: number
  alt?: string
  created_at: string
}

export interface Amenity {
  id: number
  name: string
  category?: string
  icon?: string
  is_active: boolean
}

export interface CreatePropertyData {
  title: string
  description?: string
  price: number
  property_type: Property["property_type"]
  listing_type: Property["listing_type"]
  address: string
  city: string
  state: string
  zip_code: string
  country?: string
  bedrooms?: number
  bathrooms?: number
  square_footage?: number
  lot_size?: number
  year_built?: number
  amenity_ids?: number[]
}

export interface PropertyFilters {
  search?: string
  property_type?: string
  listing_type?: string
  min_price?: number
  max_price?: number
  bedrooms?: number
  bathrooms?: number
  city?: string
  state?: string
  amenities?: number[]
  page?: number
  limit?: number
}
