export interface Property {
    id: number;
    title: string;
    description: string;
    price: number;
    property_type: 'House' | 'Apartment' | 'Condo' | 'Townhouse' | 'Commercial' | 'Land';
    listing_type: 'Sale' | 'Rent';
    status: 'Active' | 'Pending' | 'Sold' | 'Rented' | 'Inactive';
    address: string;
    city: string;
    state: string;
    zip_code: string;
    country: string;
    latitude?: number;
    longitude?: number;
    bedrooms?: number;
    bathrooms?: number;
    square_footage?: number;
    lot_size?: number;
    year_built?: number;
    agent_id?: number;
    owner_id?: number;
    view_count: number;
    featured_until?: Date;
    created_at: Date;
    updated_at: Date;
    images?: PropertyImage[];
    amenities?: Amenity[];
  }
  
  export interface PropertyImage {
    id: number;
    property_id: number;
    image_url: string;
    thumbnail_url?: string;
    is_primary: boolean;
    display_order: number;
    alt?: string;
    created_at: Date;
  }
  
  export interface CreatePropertyData {
    title: string;
    description: string;
    price: number;
    property_type: 'House' | 'Apartment' | 'Condo' | 'Townhouse' | 'Commercial' | 'Land';
    listing_type: 'Sale' | 'Rent';
    address: string;
    city: string;
    state: string;
    zip_code: string;
    country?: string;
    latitude?: number;
    longitude?: number;
    bedrooms?: number;
    bathrooms?: number;
    square_footage?: number;
    lot_size?: number;
    year_built?: number;
    amenity_ids?: number[];
  }
