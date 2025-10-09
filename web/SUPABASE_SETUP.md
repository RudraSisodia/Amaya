# Supabase Setup Guide

## Environment Variables

Create a `.env.local` file in the web directory with the following variables:

### For Local Development (Current Setup)
```env
# Supabase Local Development Configuration
# These are the default local development values from supabase start
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH

# Optional: Service role key for server-side operations
SUPABASE_SERVICE_ROLE_KEY=sb_secret_N7UND0UgjKTVK-Uodkm0Hg_xSvEMPvz
```

### For Production
```env
# Supabase Production Configuration
# Get these values from your Supabase project dashboard
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Optional: Service role key for server-side operations (keep this secret!)
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

## Getting Your Supabase Credentials

1. Go to [supabase.com](https://supabase.com) and sign up/log in
2. Create a new project or select an existing one
3. Go to Settings > API
4. Copy the following values:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **Project API keys > anon public** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **Project API keys > service_role** → `SUPABASE_SERVICE_ROLE_KEY` (optional)

## Usage

### NPM Scripts
```bash
# Start local Supabase development environment
npm run sb:start

# Stop local Supabase development environment  
npm run sb:stop

# Generate TypeScript types from your database schema
npm run sb:gen:types
```

### Client-side (Browser)
```typescript
import { createClient } from '@/lib/supabase-client'

const supabase = createClient()
```

### Server-side (App Router)
```typescript
import { createClient } from '@/lib/supabase-server'

const supabase = createClient()
```

### Basic Supabase Client (Legacy)
```typescript
import { supabase } from '@/lib/supabase'
```

## Next Steps

1. Set up your database schema in the Supabase dashboard
2. Configure Row Level Security (RLS) policies
3. Set up authentication if needed
4. Start using Supabase in your components and API routes
