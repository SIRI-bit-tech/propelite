-- Seed Sample Data for Development
-- Insert sample users, properties, and related data

-- Insert sample users
INSERT INTO users (email, password_hash, first_name, last_name, phone_number, role, is_email_verified, license_number, brokerage) VALUES
-- Admin user
('admin@propelite.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'User', '555-0001', 'Admin', TRUE, NULL, NULL),

-- Agents
('sarah.johnson@propelite.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Sarah', 'Johnson', '555-0101', 'Agent', TRUE, 'RE123456', 'Elite Realty Group'),
('mike.chen@propelite.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Mike', 'Chen', '555-0102', 'Agent', TRUE, 'RE789012', 'Premier Properties'),
('lisa.rodriguez@propelite.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Lisa', 'Rodriguez', '555-0103', 'Agent', TRUE, 'RE345678', 'Luxury Homes Inc'),

-- Property Owners
('john.smith@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'John', 'Smith', '555-0201', 'PropertyOwner', TRUE, NULL, NULL),
('mary.davis@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Mary', 'Davis', '555-0202', 'PropertyOwner', TRUE, NULL, NULL),

-- Buyers
('david.wilson@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'David', 'Wilson', '555-0301', 'Buyer', TRUE, NULL, NULL),
('jennifer.brown@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Jennifer', 'Brown', '555-0302', 'Buyer', TRUE, NULL, NULL),
('robert.taylor@email.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Robert', 'Taylor', '555-0303', 'Buyer', TRUE, NULL, NULL);

-- Insert sample properties
INSERT INTO properties (title, description, price, property_type, listing_type, status, address, city, state, zip_code, latitude, longitude, bedrooms, bathrooms, square_footage, lot_size, year_built, agent_id, owner_id) VALUES
-- Luxury Houses
('Stunning Modern Estate with Pool', 'Breathtaking contemporary home featuring an open floor plan, gourmet kitchen with granite countertops, master suite with walk-in closet, and resort-style backyard with swimming pool. Perfect for entertaining and luxury living.', 1250000.00, 'House', 'Sale', 'Active', '123 Luxury Lane', 'Beverly Hills', 'CA', '90210', 34.0736, -118.4004, 5, 4.5, 4200, 0.75, 2018, 2, 5),

('Charming Victorian Home', 'Beautifully restored Victorian home with original hardwood floors, period details, and modern updates. Features spacious rooms, updated kitchen, and large backyard perfect for families.', 875000.00, 'House', 'Sale', 'Active', '456 Heritage Street', 'San Francisco', 'CA', '94102', 37.7749, -122.4194, 4, 3.0, 2800, 0.25, 1895, 3, 5),

('Contemporary Family Home', 'Move-in ready family home with open concept living, updated kitchen with stainless steel appliances, master suite, and two-car garage. Located in excellent school district.', 650000.00, 'House', 'Sale', 'Active', '789 Family Circle', 'Austin', 'TX', '78701', 30.2672, -97.7431, 3, 2.5, 2200, 0.33, 2010, 2, NULL),

-- Luxury Apartments
('Downtown Luxury Penthouse', 'Spectacular penthouse with panoramic city views, floor-to-ceiling windows, gourmet kitchen, and private terrace. Building amenities include concierge, gym, and rooftop pool.', 4500.00, 'Apartment', 'Rent', 'Active', '100 Skyline Drive, Unit PH1', 'New York', 'NY', '10001', 40.7128, -74.0060, 2, 2.0, 1800, NULL, 2020, 4, NULL),

('Modern Loft in Arts District', 'Industrial chic loft with exposed brick walls, high ceilings, and modern finishes. Walking distance to galleries, restaurants, and public transportation.', 3200.00, 'Apartment', 'Rent', 'Active', '200 Arts Plaza, Unit 5B', 'Los Angeles', 'CA', '90013', 34.0522, -118.2437, 1, 1.0, 1200, NULL, 2019, 3, NULL),

-- Condos
('Waterfront Condo with Marina Views', 'Stunning waterfront condo with floor-to-ceiling windows, updated kitchen, and private balcony overlooking the marina. Building features pool, gym, and 24-hour security.', 525000.00, 'Condo', 'Sale', 'Active', '300 Marina Boulevard, Unit 12A', 'Miami', 'FL', '33101', 25.7617, -80.1918, 2, 2.0, 1400, NULL, 2015, 4, NULL),

-- Commercial Properties
('Prime Retail Space Downtown', 'Excellent retail opportunity in high-traffic downtown location. Perfect for restaurant, retail store, or professional services. Includes parking and great street visibility.', 8500.00, 'Commercial', 'Rent', 'Active', '400 Main Street', 'Seattle', 'WA', '98101', 47.6062, -122.3321, NULL, 2.0, 2500, NULL, 2005, 2, NULL),

-- Land
('Development Opportunity - 5 Acres', 'Prime development land with city utilities available. Zoned for residential development. Perfect for custom home or small subdivision. Beautiful mountain views.', 350000.00, 'Land', 'Sale', 'Active', '500 Mountain View Road', 'Denver', 'CO', '80201', 39.7392, -104.9903, NULL, NULL, NULL, 5.0, NULL, 3, NULL);

-- Insert property images (using placeholder URLs)
INSERT INTO property_images (property_id, image_url, thumbnail_url, is_primary, display_order, alt) VALUES
-- Property 1 images
(1, '/placeholder.svg?height=600&width=800', '/placeholder.svg?height=300&width=400', TRUE, 1, 'Modern estate exterior with pool'),
(1, '/placeholder.svg?height=600&width=800', '/placeholder.svg?height=300&width=400', FALSE, 2, 'Gourmet kitchen with granite countertops'),
(1, '/placeholder.svg?height=600&width=800', '/placeholder.svg?height=300&width=400', FALSE, 3, 'Master suite with walk-in closet'),

-- Property 2 images
(2, '/placeholder.svg?height=600&width=800', '/placeholder.svg?height=300&width=400', TRUE, 1, 'Victorian home exterior'),
(2, '/placeholder.svg?height=600&width=800', '/placeholder.svg?height=300&width=400', FALSE, 2, 'Original hardwood floors'),

-- Property 3 images
(3, '/placeholder.svg?height=600&width=800', '/placeholder.svg?height=300&width=400', TRUE, 1, 'Contemporary family home'),

-- Property 4 images
(4, '/placeholder.svg?height=600&width=800', '/placeholder.svg?height=300&width=400', TRUE, 1, 'Penthouse with city views'),

-- Property 5 images
(5, '/placeholder.svg?height=600&width=800', '/placeholder.svg?height=300&width=400', TRUE, 1, 'Industrial loft with exposed brick'),

-- Property 6 images
(6, '/placeholder.svg?height=600&width=800', '/placeholder.svg?height=300&width=400', TRUE, 1, 'Waterfront condo with marina views'),

-- Property 7 images
(7, '/placeholder.svg?height=600&width=800', '/placeholder.svg?height=300&width=400', TRUE, 1, 'Prime retail space downtown'),

-- Property 8 images
(8, '/placeholder.svg?height=600&width=800', '/placeholder.svg?height=300&width=400', TRUE, 1, 'Development land with mountain views');

-- Insert property amenities relationships
INSERT INTO property_amenities (property_id, amenity_id) VALUES
-- Property 1 (Modern Estate) amenities
(1, 1), (1, 2), (1, 3), (1, 5), (1, 11), (1, 13), (1, 16), (1, 21), (1, 22), (1, 25),
-- Property 2 (Victorian) amenities  
(2, 1), (2, 5), (2, 6), (2, 16), (2, 21), (2, 22),
-- Property 3 (Family Home) amenities
(3, 3), (3, 15), (3, 21), (3, 22), (3, 37),
-- Property 4 (Penthouse) amenities
(4, 25), (4, 29), (4, 33), (4, 35),
-- Property 5 (Loft) amenities
(5, 6), (5, 39),
-- Property 6 (Waterfront Condo) amenities
(6, 29), (6, 33), (6, 42),
-- Property 8 (Land) amenities
(8, 43);

-- Insert sample favorite properties
INSERT INTO favorite_properties (user_id, property_id) VALUES
(6, 1), (6, 2), (7, 1), (7, 6), (8, 3), (8, 4);

-- Insert sample property inquiries
INSERT INTO property_inquiries (property_id, user_id, name, email, phone_number, message, inquiry_type, status) VALUES
(1, 6, 'David Wilson', 'david.wilson@email.com', '555-0301', 'I am very interested in this property. Could we schedule a viewing this weekend?', 'Viewing', 'New'),
(2, 7, 'Jennifer Brown', 'jennifer.brown@email.com', '555-0302', 'What is the history of this Victorian home? Any recent renovations?', 'GeneralInfo', 'Responded'),
(3, 8, 'Robert Taylor', 'robert.taylor@email.com', '555-0303', 'Is the price negotiable? I am a serious buyer with pre-approval.', 'PriceNegotiation', 'InProgress');

-- Insert sample saved searches
INSERT INTO saved_searches (user_id, search_name, search_criteria, email_alerts) VALUES
(6, 'Luxury Homes Under 1M', '{"maxPrice": 1000000, "propertyType": "House", "minBedrooms": 3, "city": "Beverly Hills"}', TRUE),
(7, 'Downtown Condos', '{"propertyType": "Condo", "city": "Miami", "maxPrice": 600000}', FALSE),
(8, 'Family Homes Austin', '{"propertyType": "House", "city": "Austin", "minBedrooms": 3, "maxPrice": 700000}', TRUE);
