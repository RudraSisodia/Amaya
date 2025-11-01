-- Seed Dubai property data
INSERT INTO properties (title, description, property_type, bedrooms, bathrooms, area_sqft, price_aed, price_per_sqft, location_name, latitude, longitude, developer, year_built, amenities, verified) VALUES
('Luxury 2BR Marina Apartment', 'Stunning waterfront apartment with marina views', 'apartment', 2, 2, 1200, 2500000, 2083, 'Dubai Marina', 25.0772, 55.1396, 'Emaar', 2020, ARRAY['pool', 'gym', 'beach', 'parking'], true),
('3BR Villa in JLT', 'Spacious family villa with private garden', 'villa', 3, 3, 2500, 4500000, 1800, 'JLT', 25.0657, 55.1456, 'DMCC', 2018, ARRAY['garden', 'pool', 'maid room'], true),
('1BR Studio Business Bay', 'Modern studio in heart of Business Bay', 'apartment', 1, 1, 600, 850000, 1416, 'Business Bay', 25.1868, 55.2664, 'Dubai Properties', 2021, ARRAY['gym', 'pool', 'concierge'], true),
('4BR Penthouse Downtown', 'Luxurious penthouse with Burj Khalifa views', 'apartment', 4, 4, 3500, 8000000, 2285, 'Downtown Dubai', 25.2048, 55.2708, 'Emaar', 2019, ARRAY['pool', 'gym', 'spa', 'concierge'], true),
('2BR Townhouse JVC', 'Affordable townhouse in family-friendly community', 'townhouse', 2, 2, 1800, 1800000, 1000, 'JVC', 25.0581, 55.2003, 'Nakheel', 2022, ARRAY['garden', 'pool', 'playground'], true),
('1BR Apartment DIFC', 'Premium apartment in financial district', 'apartment', 1, 1, 800, 2200000, 2750, 'DIFC', 25.2238, 55.2802, 'DIFC Properties', 2020, ARRAY['gym', 'concierge', 'valet'], true),
('5BR Villa Emirates Hills', 'Exclusive villa in gated community', 'villa', 5, 5, 6000, 15000000, 2500, 'Emirates Hills', 25.0512, 55.1506, 'Emaar', 2017, ARRAY['pool', 'garden', 'gym', 'maid room'], true),
('2BR Apartment Palm Jumeirah', 'Beachfront apartment on Palm', 'apartment', 2, 2, 1400, 5500000, 3928, 'Palm Jumeirah', 25.1129, 55.1393, 'Nakheel', 2021, ARRAY['beach', 'pool', 'gym', 'marina'], true),
('3BR Townhouse Arabian Ranches', 'Family townhouse with golf course views', 'townhouse', 3, 3, 2200, 3200000, 1454, 'Arabian Ranches', 25.0610, 55.1733, 'Emaar', 2019, ARRAY['garden', 'golf', 'pool'], true),
('1BR Studio Media City', 'Affordable studio near metro', 'apartment', 1, 1, 550, 650000, 1181, 'Dubai Media City', 25.0691, 55.1396, 'TECOM', 2020, ARRAY['gym', 'pool'], true);

-- Seed search analytics (heatmap data)
INSERT INTO search_analytics (location_name, latitude, longitude, search_count, date, property_type) VALUES
('Dubai Marina', 25.0772, 55.1396, 450, CURRENT_DATE - INTERVAL '1 day', NULL),
('Dubai Marina', 25.0772, 55.1396, 520, CURRENT_DATE, NULL),
('JLT', 25.0657, 55.1456, 380, CURRENT_DATE - INTERVAL '1 day', NULL),
('JLT', 25.0657, 55.1456, 410, CURRENT_DATE, NULL),
('Business Bay', 25.1868, 55.2664, 320, CURRENT_DATE - INTERVAL '1 day', NULL),
('Business Bay', 25.1868, 55.2664, 350, CURRENT_DATE, NULL),
('Downtown Dubai', 25.2048, 55.2708, 280, CURRENT_DATE - INTERVAL '1 day', NULL),
('Downtown Dubai', 25.2048, 55.2708, 310, CURRENT_DATE, NULL),
('JVC', 25.0581, 55.2003, 420, CURRENT_DATE - INTERVAL '1 day', NULL),
('JVC', 25.0581, 55.2003, 450, CURRENT_DATE, NULL),
('DIFC', 25.2238, 55.2802, 180, CURRENT_DATE - INTERVAL '1 day', NULL),
('DIFC', 25.2238, 55.2802, 200, CURRENT_DATE, NULL),
('Emirates Hills', 25.0512, 55.1506, 90, CURRENT_DATE - INTERVAL '1 day', NULL),
('Emirates Hills', 25.0512, 55.1506, 100, CURRENT_DATE, NULL),
('Palm Jumeirah', 25.1129, 55.1393, 220, CURRENT_DATE - INTERVAL '1 day', NULL),
('Palm Jumeirah', 25.1129, 55.1393, 250, CURRENT_DATE, NULL);

-- Seed construction projects
INSERT INTO construction_projects (project_name, developer, location_name, latitude, longitude, property_types, units_count, completion_date, status, starting_price_aed) VALUES
('Marina Heights', 'Emaar', 'Dubai Marina', 25.0772, 55.1396, ARRAY['apartment'], 500, '2026-12-31', 'under_construction', 2000000),
('JLT Gardens Phase 2', 'DMCC', 'JLT', 25.0657, 55.1456, ARRAY['apartment', 'townhouse'], 800, '2027-06-30', 'under_construction', 1500000),
('Business Bay Tower', 'Dubai Properties', 'Business Bay', 25.1868, 55.2664, ARRAY['apartment'], 300, '2026-09-30', 'under_construction', 1200000),
('JVC Paradise', 'Nakheel', 'JVC', 25.0581, 55.2003, ARRAY['villa', 'townhouse'], 200, '2027-03-31', 'planned', 2500000),
('Downtown Luxe', 'Emaar', 'Downtown Dubai', 25.2048, 55.2708, ARRAY['apartment'], 400, '2026-12-31', 'under_construction', 3500000);

-- Seed market trends (last 30 days)
INSERT INTO market_trends (location_name, property_type, date, avg_price, avg_price_per_sqft, median_price, listing_count, rental_yield_pct)
SELECT 
  location_name,
  property_type,
  date_series as date,
  price_aed * (0.95 + random() * 0.1) as avg_price,
  price_per_sqft * (0.95 + random() * 0.1) as avg_price_per_sqft,
  price_aed * (0.95 + random() * 0.1) as median_price,
  10 + floor(random() * 50)::integer as listing_count,
  5.5 + random() * 1.5 as rental_yield_pct
FROM properties
CROSS JOIN generate_series(CURRENT_DATE - INTERVAL '30 days', CURRENT_DATE, '1 day'::interval) as date_series;
