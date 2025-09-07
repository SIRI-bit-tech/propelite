export interface Amenity {
    id: number;
    name: string;
    description?: string;
    icon?: string;
    is_active: boolean;
    created_at: Date;
  }