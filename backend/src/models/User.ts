export interface User {
    id: number;
    email: string;
    password_hash: string;
    first_name: string;
    last_name: string;
    phone_number?: string;
    role: 'Guest' | 'Buyer' | 'Agent' | 'PropertyOwner' | 'Admin';
    is_email_verified: boolean;
    is_active: boolean;
    license_number?: string;
    brokerage?: string;
    profile_image?: string;
    created_at: Date;
    updated_at: Date;
  }
  
  export interface CreateUserData {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    phone_number?: string;
    role?: 'Guest' | 'Buyer' | 'Agent' | 'PropertyOwner' | 'Admin';
  }
  
  export interface LoginData {
    email: string;
    password: string;
  }
