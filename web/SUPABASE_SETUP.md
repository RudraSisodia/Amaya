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
NEXT_PUBLIC_SUPABASE_URL=https://gjmhxmcgrpomhlnpyjgm.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdqbWh4bWNncnBvbWhsbnB5amdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5ODg2MjEsImV4cCI6MjA3NzU2NDYyMX0.AlMeOmr93vMQ8VQVrkIA9LVwl0rBcpd8eh40ejlBolg

# Optional: Service role key for server-side operations (keep this secret!)
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

**Your Supabase Project**: https://gjmhxmcgrpomhlnpyjgm.supabase.co
**Anon Key**: ✅ Configured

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
