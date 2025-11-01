-- Properties/Listings table
CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  property_type TEXT NOT NULL, -- 'apartment', 'villa', 'townhouse', etc.
  bedrooms INTEGER,
  bathrooms INTEGER,
  area_sqft NUMERIC,
  price_aed NUMERIC NOT NULL,
  price_per_sqft NUMERIC,
  location_name TEXT NOT NULL, -- 'Marina', 'JLT', 'Business Bay', etc.
  latitude NUMERIC(10, 8),
  longitude NUMERIC(11, 8),
  developer TEXT,
  year_built INTEGER,
  amenities TEXT[], -- Array of amenities
  images TEXT[], -- Array of image URLs
  verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Search analytics (for heatmaps)
CREATE TABLE search_analytics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  location_name TEXT NOT NULL,
  latitude NUMERIC(10, 8),
  longitude NUMERIC(11, 8),
  search_count INTEGER DEFAULT 0,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  property_type TEXT, -- NULL means all types
  price_range_min NUMERIC,
  price_range_max NUMERIC,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(location_name, date, property_type, price_range_min, price_range_max)
);

-- Construction projects
CREATE TABLE construction_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_name TEXT NOT NULL,
  developer TEXT NOT NULL,
  location_name TEXT NOT NULL,
  latitude NUMERIC(10, 8) NOT NULL,
  longitude NUMERIC(11, 8) NOT NULL,
  property_types TEXT[], -- ['apartment', 'villa']
  units_count INTEGER,
  completion_date DATE,
  status TEXT DEFAULT 'under_construction', -- 'planned', 'under_construction', 'completion'
  starting_price_aed NUMERIC,
  description TEXT,
  images TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Market trends/price history
CREATE TABLE market_trends (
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

-- Indexes for performance
CREATE INDEX idx_properties_location ON properties(location_name);
CREATE INDEX idx_properties_price ON properties(price_aed);
CREATE INDEX idx_properties_type ON properties(property_type);
CREATE INDEX idx_properties_coords ON properties(latitude, longitude);

CREATE INDEX idx_search_analytics_location ON search_analytics(location_name);
CREATE INDEX idx_search_analytics_date ON search_analytics(date);

CREATE INDEX idx_construction_location ON construction_projects(location_name);
CREATE INDEX idx_construction_coords ON construction_projects(latitude, longitude);

CREATE INDEX idx_market_trends_location ON market_trends(location_name);
CREATE INDEX idx_market_trends_date ON market_trends(date);
CREATE INDEX idx_market_trends_type ON market_trends(property_type);

-- Enable Row Level Security
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE search_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE construction_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE market_trends ENABLE ROW LEVEL SECURITY;

-- Public read access for demo
CREATE POLICY "Public read access" ON properties FOR SELECT USING (true);
CREATE POLICY "Public read access" ON search_analytics FOR SELECT USING (true);
CREATE POLICY "Public read access" ON construction_projects FOR SELECT USING (true);
CREATE POLICY "Public read access" ON market_trends FOR SELECT USING (true);
