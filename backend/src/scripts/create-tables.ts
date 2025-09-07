import pool from '../config/database';

async function createTables() {
  const client = await pool.connect();
  
  try {
    console.info('📝 Starting database table creation...');
    
    // Create extensions
    await client.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp";');
    console.info('✅ UUID extension created');
    
    // Create enum types
    console.info('🔧 Creating enum types...');
    
    try {
      await client.query("CREATE TYPE user_role AS ENUM ('Guest', 'Buyer', 'Agent', 'PropertyOwner', 'Admin')");
      console.info('✅ user_role enum created');
    } catch (error: any) {
      if (error.code === '42710') {
        console.warn('⚠️ user_role enum already exists');
      } else {
        throw error;
      }
    }
    
    try {
      await client.query("CREATE TYPE property_type AS ENUM ('House', 'Apartment', 'Condo', 'Townhouse', 'Land', 'Commercial')");
      console.info('✅ property_type enum created');
    } catch (error: any) {
      if (error.code === '42710') {
        console.warn('⚠️ property_type enum already exists');
      } else {
        throw error;
      }
    }
    
    try {
      await client.query("CREATE TYPE property_status AS ENUM ('Available', 'Sold', 'Pending', 'OffMarket')");
      console.info('✅ property_status enum created');
    } catch (error: any) {
      if (error.code === '42710') {
        console.warn('⚠️ property_status enum already exists');
      } else {
        throw error;
      }
    }
    
    // Create users table
    console.info('👤 Creating users table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        role user_role NOT NULL DEFAULT 'Buyer',
        phone_number VARCHAR(50),
        is_active BOOLEAN DEFAULT true,
        email_verified BOOLEAN DEFAULT false,
        profile_image_url VARCHAR(500),
        bio TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `);
    console.info('✅ Users table created');
    
    // Create amenities table with unique constraint
    console.info('🏢 Creating amenities table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS amenities (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name VARCHAR(100) UNIQUE NOT NULL,
        icon VARCHAR(100),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `);
    console.info('✅ Amenities table created');
    
    // Create properties table
    console.info('🏠 Creating properties table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS properties (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        title VARCHAR(255) NOT NULL,
        description TEXT,
        property_type property_type NOT NULL,
        price DECIMAL(15,2) NOT NULL,
        bedrooms INTEGER,
        bathrooms DECIMAL(3,1),
        area_sqft INTEGER,
        address VARCHAR(255) NOT NULL,
        city VARCHAR(100) NOT NULL,
        state VARCHAR(100) NOT NULL,
        zip_code VARCHAR(20) NOT NULL,
        country VARCHAR(100) DEFAULT 'USA',
        latitude DECIMAL(10,8),
        longitude DECIMAL(11,8),
        status property_status DEFAULT 'Available',
        owner_id UUID REFERENCES users(id) ON DELETE SET NULL,
        agent_id UUID REFERENCES users(id) ON DELETE SET NULL,
        featured BOOLEAN DEFAULT false,
        views_count INTEGER DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `);
    console.info('✅ Properties table created');
    
    // Create property_images table
    console.info('🖼️ Creating property_images table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS property_images (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
        image_url VARCHAR(500) NOT NULL,
        is_primary BOOLEAN DEFAULT false,
        display_order INTEGER DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `);
    console.info('✅ Property images table created');
    
    // Create property_amenities junction table
    console.info('🔗 Creating property_amenities junction table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS property_amenities (
        property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
        amenity_id UUID NOT NULL REFERENCES amenities(id) ON DELETE CASCADE,
        PRIMARY KEY (property_id, amenity_id)
      )
    `);
    console.info('✅ Property amenities junction table created');
    
    // Create favorite_properties table
    console.info('❤️ Creating favorite_properties table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS favorite_properties (
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        PRIMARY KEY (user_id, property_id)
      )
    `);
    console.info('✅ Favorite properties table created');
    
    // Create property_inquiries table
    console.info('💬 Creating property_inquiries table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS property_inquiries (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        message TEXT NOT NULL,
        contact_phone VARCHAR(20),
        contact_email VARCHAR(255),
        status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `);
    console.info('✅ Property inquiries table created');
    
    // Create saved_searches table
    console.info('🔍 Creating saved_searches table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS saved_searches (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        name VARCHAR(255) NOT NULL,
        search_criteria JSONB NOT NULL,
        notification_enabled BOOLEAN DEFAULT true,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `);
    console.info('✅ Saved searches table created');
    
    // Create indexes for performance
    console.info('⚡ Creating database indexes...');
    await client.query('CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)');
    await client.query('CREATE INDEX IF NOT EXISTS idx_users_role ON users(role)');
    await client.query('CREATE INDEX IF NOT EXISTS idx_properties_location ON properties(city, state, zip_code)');
    await client.query('CREATE INDEX IF NOT EXISTS idx_properties_price ON properties(price)');
    await client.query('CREATE INDEX IF NOT EXISTS idx_properties_type_status ON properties(property_type, status)');
    await client.query('CREATE INDEX IF NOT EXISTS idx_properties_agent ON properties(agent_id)');
    await client.query('CREATE INDEX IF NOT EXISTS idx_properties_owner ON properties(owner_id)');
    await client.query('CREATE INDEX IF NOT EXISTS idx_property_images_property ON property_images(property_id)');
    await client.query('CREATE INDEX IF NOT EXISTS idx_property_amenities_property ON property_amenities(property_id)');
    await client.query('CREATE INDEX IF NOT EXISTS idx_favorite_properties_user ON favorite_properties(user_id)');
    await client.query('CREATE INDEX IF NOT EXISTS idx_property_inquiries_property ON property_inquiries(property_id)');
    await client.query('CREATE INDEX IF NOT EXISTS idx_property_inquiries_user ON property_inquiries(user_id)');
    await client.query('CREATE INDEX IF NOT EXISTS idx_saved_searches_user ON saved_searches(user_id)');
    console.info('✅ Database indexes created');
    
  } catch (error: any) {
    console.error('❌ Table creation failed:', error);
    throw error;
  } finally {
    client.release();
  }
}

async function seedData() {
  const client = await pool.connect();
  
  try {
    console.info('🌱 Starting data seeding process...');
    
    // Seed amenities only (no users - users are created through registration)
    console.info('🏢 Seeding property amenities...');
    const amenities = [
      'WiFi', 'Parking', 'Gym', 'Pool', 'Air Conditioning', 'Heating',
      'Dishwasher', 'Washer/Dryer', 'Balcony', 'Garden', 'Security System',
      'Elevator', 'Pet Friendly', 'Furnished', 'Storage Unit', 'Fireplace'
    ];
    
    for (const amenity of amenities) {
      try {
        await client.query(`
          INSERT INTO amenities (name, created_at)
          VALUES ($1, NOW())
          ON CONFLICT (name) DO NOTHING
        `, [amenity]);
      } catch (error: any) {
        // If ON CONFLICT fails, try to check if amenity exists and skip
        if (error.code === '42P10') {
          console.warn(`⚠️ Skipping amenity "${amenity}" - constraint issue, may already exist`);
        } else {
          console.warn(`⚠️ Could not insert amenity "${amenity}":`, error.message);
        }
      }
    }
    
    console.info('✅ Property amenities seeding completed');
    
    console.info('🎉 Data seeding completed successfully!');
    
  } catch (error: any) {
    console.error('❌ Data seeding failed:', error);
    throw error;
  } finally {
    client.release();
  }
}

// Run if called directly
if (require.main === module) {
  createTables()
    .then(() => {
      console.info('📝 Database tables created, proceeding with data seeding...');
      return seedData();
    })
    .then(() => {
      console.info('🎉 Complete database setup finished successfully!');
      process.exit(0);
    })
    .catch((error: any) => {
      console.error('❌ Database setup failed:', error);
      process.exit(1);
    });
}

export { createTables, seedData };