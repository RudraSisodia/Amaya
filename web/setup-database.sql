-- Complete database setup for Dubai Real Estate Demo
-- Run this in Supabase SQL Editor: https://gjmhxmcgrpomhlnpyjgm.supabase.co/project/default/sql/new

-- Properties/Listings table
CREATE TABLE IF NOT EXISTS properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  property_type TEXT NOT NULL,
  bedrooms INTEGER,
  bathrooms INTEGER,
  area_sqft NUMERIC,
  price_aed NUMERIC NOT NULL,
  price_per_sqft NUMERIC,
  location_name TEXT NOT NULL,
  latitude NUMERIC(10, 8),
  longitude NUMERIC(11, 8),
  developer TEXT,
  year_built INTEGER,
  amenities TEXT[],
  images TEXT[],
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Search analytics (for heatmaps)
CREATE TABLE IF NOT EXISTS search_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_name TEXT NOT NULL,
  latitude NUMERIC(10, 8),
  longitude NUMERIC(11, 8),
  search_count INTEGER DEFAULT 0,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  property_type TEXT,
  price_range_min NUMERIC,
  price_range_max NUMERIC,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(location_name, date, property_type, price_range_min, price_range_max)
);

-- Construction projects
CREATE TABLE IF NOT EXISTS construction_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_name TEXT NOT NULL,
  developer TEXT NOT NULL,
  location_name TEXT NOT NULL,
  latitude NUMERIC(10, 8) NOT NULL,
  longitude NUMERIC(11, 8) NOT NULL,
  property_types TEXT[],
  units_count INTEGER,
  completion_date DATE,
  status TEXT DEFAULT 'under_construction',
  starting_price_aed NUMERIC,
  description TEXT,
  images TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Market trends/price history
CREATE TABLE IF NOT EXISTS market_trends (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_name TEXT NOT NULL,
  property_type TEXT NOT NULL,
  date DATE NOT NULL,
  avg_price NUMERIC,
  avg_price_per_sqft NUMERIC,
  median_price NUMERIC,
  listing_count INTEGER,
  rental_yield_pct NUMERIC,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(location_name, property_type, date)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_properties_location ON properties(location_name);
CREATE INDEX IF NOT EXISTS idx_properties_price ON properties(price_aed);
CREATE INDEX IF NOT EXISTS idx_properties_type ON properties(property_type);
CREATE INDEX IF NOT EXISTS idx_properties_coords ON properties(latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_search_analytics_location ON search_analytics(location_name);
CREATE INDEX IF NOT EXISTS idx_search_analytics_date ON search_analytics(date);
CREATE INDEX IF NOT EXISTS idx_construction_location ON construction_projects(location_name);
CREATE INDEX IF NOT EXISTS idx_construction_coords ON construction_projects(latitude, longitude);
CREATE INDEX IF NOT EXISTS idx_market_trends_location ON market_trends(location_name);
CREATE INDEX IF NOT EXISTS idx_market_trends_date ON market_trends(date);
CREATE INDEX IF NOT EXISTS idx_market_trends_type ON market_trends(property_type);

-- Enable RLS with public read access for demo
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE search_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE construction_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE market_trends ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read access" ON properties;
DROP POLICY IF EXISTS "Public read access" ON search_analytics;
DROP POLICY IF EXISTS "Public read access" ON construction_projects;
DROP POLICY IF EXISTS "Public read access" ON market_trends;

CREATE POLICY "Public read access" ON properties FOR SELECT USING (true);
CREATE POLICY "Public read access" ON search_analytics FOR SELECT USING (true);
CREATE POLICY "Public read access" ON construction_projects FOR SELECT USING (true);
CREATE POLICY "Public read access" ON market_trends FOR SELECT USING (true);

-- Seed data
INSERT INTO properties (title, description, property_type, bedrooms, bathrooms, area_sqft, price_aed, price_per_sqft, location_name, latitude, longitude, developer, year_built, amenities, verified) VALUES
('Luxury 2BR Marina Apartment', 'Stunning waterfront apartment with marina views', 'apartment', 2, 2, 1200, 2500000, 2083, 'Dubai Marina', 25.0772, 55.1396, 'Emaar', 2020, ARRAY['pool', 'gym', 'beach', 'parking'], true),
('3BR Villa in JLT', 'Spacious family villa with private garden', 'villa', 3, 3, 2500, 4500000, 1800, 'JLT', 25.0657, 55.1456, 'DMCC', 2018, ARRAY['garden', 'pool', 'maid room'], true),
('1BR Studio Business Bay', 'Modern studio in heart of Business Bay', 'apartment', 1, 1, 600, 850000, 1416, 'Business Bay', 25.1868, 55.2664, 'Dubai Properties', 2021, ARRAY['gym', 'pool', 'concierge'], true),
('4BR Penthouse Downtown', 'Luxurious penthouse with Burj Khalifa views', 'apartment', 4, 4, 3500, 8000000, 2285, 'Downtown Dubai', 25.2048, 55.2708, 'Emaar', 2019, ARRAY['pool', 'gym', 'spa', 'concierge'], true),
('2BR Townhouse JVC', 'Affordable townhouse in family-friendly community', 'townhouse', 2, 2, 1800, 1800000, 1000, 'JVC', 25.0581, 55.2003, 'Nakheel', 2022, ARRAY['garden', 'pool', 'playground'], true)
ON CONFLICT DO NOTHING;

INSERT INTO search_analytics (location_name, latitude, longitude, search_count, date, property_type) VALUES
('Dubai Marina', 25.0772, 55.1396, 520, CURRENT_DATE, NULL),
('JLT', 25.0657, 55.1456, 410, CURRENT_DATE, NULL),
('Business Bay', 25.1868, 55.2664, 350, CURRENT_DATE, NULL),
('Downtown Dubai', 25.2048, 55.2708, 310, CURRENT_DATE, NULL),
('JVC', 25.0581, 55.2003, 450, CURRENT_DATE, NULL)
ON CONFLICT DO NOTHING;

INSERT INTO construction_projects (project_name, developer, location_name, latitude, longitude, property_types, units_count, completion_date, status, starting_price_aed) VALUES
('Marina Heights', 'Emaar', 'Dubai Marina', 25.0772, 55.1396, ARRAY['apartment'], 500, '2026-12-31', 'under_construction', 2000000),
('JLT Gardens Phase 2', 'DMCC', 'JLT', 25.0657, 55.1456, ARRAY['apartment', 'townhouse'], 800, '2027-06-30', 'under_construction', 1500000),
('Business Bay Tower', 'Dubai Properties', 'Business Bay', 25.1868, 55.2664, ARRAY['apartment'], 300, '2026-09-30', 'under_construction', 1200000),
('JVC Paradise', 'Nakheel', 'JVC', 25.0581, 55.2003, ARRAY['villa', 'townhouse'], 200, '2027-03-31', 'planned', 2500000),
('Downtown Luxe', 'Emaar', 'Downtown Dubai', 25.2048, 55.2708, ARRAY['apartment'], 400, '2026-12-31', 'under_construction', 3500000)
ON CONFLICT DO NOTHING;

