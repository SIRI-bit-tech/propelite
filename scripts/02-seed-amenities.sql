-- Seed Amenities Data
-- Insert common property amenities

INSERT INTO amenities (name, category, icon) VALUES
-- Interior Features
('Hardwood Floors', 'Interior', 'home'),
('Granite Countertops', 'Interior', 'home'),
('Stainless Steel Appliances', 'Interior', 'home'),
('Walk-in Closet', 'Interior', 'home'),
('Fireplace', 'Interior', 'fire'),
('High Ceilings', 'Interior', 'home'),
('Updated Kitchen', 'Interior', 'home'),
('Master Suite', 'Interior', 'home'),
('Basement', 'Interior', 'home'),
('Attic', 'Interior', 'home'),

-- Exterior Features
('Swimming Pool', 'Exterior', 'home'),
('Hot Tub', 'Exterior', 'home'),
('Deck/Patio', 'Exterior', 'home'),
('Garage', 'Exterior', 'car'),
('Carport', 'Exterior', 'car'),
('Fenced Yard', 'Exterior', 'home'),
('Garden', 'Exterior', 'home'),
('Sprinkler System', 'Exterior', 'home'),
('Outdoor Kitchen', 'Exterior', 'home'),
('Balcony', 'Exterior', 'home'),

-- Utilities & Systems
('Central Air Conditioning', 'Utilities', 'home'),
('Central Heating', 'Utilities', 'home'),
('Solar Panels', 'Utilities', 'thunderbolt'),
('Security System', 'Utilities', 'safety'),
('Smart Home Features', 'Utilities', 'home'),
('Backup Generator', 'Utilities', 'thunderbolt'),
('Well Water', 'Utilities', 'home'),
('Septic System', 'Utilities', 'home'),

-- Community Features
('Gym/Fitness Center', 'Community', 'home'),
('Clubhouse', 'Community', 'home'),
('Tennis Court', 'Community', 'home'),
('Playground', 'Community', 'home'),
('Walking Trails', 'Community', 'home'),
('Gated Community', 'Community', 'safety'),
('Concierge', 'Community', 'user'),
('Doorman', 'Community', 'user'),

-- Location Features
('Near Schools', 'Location', 'book'),
('Near Shopping', 'Location', 'shopping'),
('Near Public Transportation', 'Location', 'car'),
('Near Parks', 'Location', 'home'),
('Near Hospital', 'Location', 'plus'),
('Waterfront', 'Location', 'home'),
('Mountain View', 'Location', 'eye'),
('City View', 'Location', 'eye');
