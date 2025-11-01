# Dubai Real Estate Demo Setup

## ✅ What's Built

### Database Schema
- `properties` - Property listings with location, price, amenities
- `search_analytics` - Demand data for heatmaps
- `construction_projects` - New construction projects with markers
- `market_trends` - Historical price/yield trends

### Components
- **DemandHeatmap** - Interactive map showing search demand by area
- **MarketCharts** - Price trends, rental yields, listing counts
- **ConstructionMarkers** - Map markers for new construction projects
- **Enterprise Dashboard** - Full dashboard at `/enterprise`

### Seed Data
- 10 property listings (Marina, JLT, Business Bay, etc.)
- 16 search analytics records
- 5 construction projects
- 30 days of market trend data

## 🚀 Next Steps

### 1. Connect to Your Production Supabase
Your Supabase project is already configured:
- **URL**: https://gjmhxmcgrpomhlnpyjgm.supabase.co
- **Anon Key**: Configured in `.env.local`

### 2. Apply Database Schema (if needed)
If your production database doesn't have the schema yet, you can:
- Use Supabase Studio: https://gjmhxmcgrpomhlnpyjgm.supabase.co to run migrations manually
- Or link and push migrations: `npx supabase link --project-ref gjmhxmcgrpomhlnpyjgm`

### 2. Add Environment Variables
Create `web/.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH
NEXT_PUBLIC_GOOGLE_MAPS_KEY=your-google-maps-api-key
OPENAI_API_KEY=your-openai-api-key  # For AI reports (optional)
```

### 3. Install Google Maps API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create project or use existing
3. Enable Maps JavaScript API
4. Create API key
5. Add to `.env.local`

### 4. Run Development Server
```bash
npm run dev
```

### 5. View Dashboard (Local Development Only)
Open http://localhost:3000/enterprise

**Note**: This is for personal demo/testing only - not deployed publicly.

## 📊 Features

### Demand Heatmap
- Shows search intensity by Dubai area
- Color-coded markers (green/yellow/red)
- Updates from `search_analytics` table

### Market Charts
- 30-day price trend line chart
- Listing count bar chart
- Rental yield percentage chart

### Construction Markers
- Interactive map with project markers
- Click markers for project details
- Shows developer, completion date, pricing

### Reports (TODO)
- PDF export (using jspdf)
- CSV export (using Supabase data)

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Database**: Supabase (PostgreSQL)
- **Maps**: @vis.gl/react-google-maps
- **Charts**: Recharts
- **PDF**: jspdf + html2canvas

## 📝 Notes

- Maps require Google Maps API key
- Charts work with mock data if Supabase not running
- Reports generation needs OpenAI API key (optional)
- All data is mock/seed data for demo purposes
