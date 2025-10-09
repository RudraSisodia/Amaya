# Amaya Real Estate Platform - Web Frontend

This is the Next.js frontend application for the Amaya AI Real Estate Platform, serving three user tiers: Clients (Free), Agents ($15/mo), and Enterprise ($200/mo).

## Features

### Client Tier (Free)
- AI Property Advisor with natural language queries
- Verified & de-duplicated listings
- Smart property comparison
- Saved searches & alerts
- Multi-language support (English/Arabic)

### Agent Tier ($15/month)
- AI Copilot for web widget and WhatsApp
- Lead scoring and management
- Auto-generated content (descriptions, social captions)
- Pricing hints and market insights
- Mini-CRM with pipeline management

### Enterprise Tier ($200/month)
- Market intelligence dashboard
- Demand heatmaps and trend analysis
- Competitor monitoring
- Attribution tracking (ad → chat → viewing → booking)
- Weekly reports and API access

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Internationalization**: next-intl (English/Arabic)
- **Icons**: Lucide React
- **State Management**: React hooks (can be extended with Zustand/Redux)

## Project Structure

```
web/
├── app/                          # Next.js App Router
│   ├── (client)/                # Client tier pages
│   │   ├── page.tsx             # Client dashboard
│   │   ├── search/              # Property search
│   │   ├── compare/             # Property comparison
│   │   └── saved/               # Saved searches
│   ├── (agent)/                 # Agent tier pages
│   │   ├── page.tsx             # Agent dashboard
│   │   ├── leads/               # Lead management
│   │   ├── listings/            # Listing management
│   │   ├── crm/                 # Mini-CRM
│   │   └── widget/              # Web widget
│   ├── (enterprise)/            # Enterprise tier pages
│   │   ├── page.tsx             # Enterprise dashboard
│   │   ├── market/              # Market intelligence
│   │   ├── reports/             # Reports
│   │   └── api/                 # API management
│   ├── api/                     # API routes
│   ├── auth/                    # Authentication pages
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Landing page
├── components/                  # Reusable components
├── lib/                         # Utilities and configurations
│   ├── i18n.ts                  # Internationalization config
│   └── utils.ts                 # Utility functions
├── locales/                     # Translation files
│   ├── en.json                  # English translations
│   └── ar.json                  # Arabic translations
├── public/                      # Static assets
├── types/                       # TypeScript definitions
│   └── index.ts                 # Main type definitions
├── next.config.js               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Internationalization

The app supports English and Arabic with RTL support:

- English: `/en/` (default)
- Arabic: `/ar/`

Translation files are located in `locales/` directory. The app automatically detects the user's language preference and serves the appropriate locale.

## Styling

The app uses Tailwind CSS with a custom design system:

- **Primary Colors**: Blue palette for main actions
- **Secondary Colors**: Gray palette for text and backgrounds
- **Typography**: Inter font for English, Noto Sans Arabic for Arabic
- **RTL Support**: Automatic direction switching for Arabic

## API Integration

The frontend is designed to work with the backend API endpoints defined in the PRD:

- Authentication: `/api/auth/*`
- Properties: `/api/listings/*`
- Chat: `/api/chat/*`
- Leads: `/api/agent/leads/*`
- Market Data: `/api/market/*`
- Reports: `/api/reports/*`

## Development Guidelines

1. **Component Structure**: Use functional components with TypeScript
2. **Styling**: Prefer Tailwind utility classes over custom CSS
3. **State Management**: Use React hooks for local state, consider global state management for complex apps
4. **Type Safety**: Define proper TypeScript interfaces for all data structures
5. **Accessibility**: Ensure proper ARIA labels and keyboard navigation
6. **Performance**: Use Next.js Image component for optimized images
7. **SEO**: Implement proper meta tags and structured data

## Deployment

The app can be deployed to:

- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Docker containers**

For production deployment:

1. Build the app: `npm run build`
2. Start the production server: `npm run start`
3. Configure environment variables for API endpoints
4. Set up CDN for static assets

## Contributing

1. Follow the existing code structure and naming conventions
2. Add proper TypeScript types for new features
3. Update translation files for any new text content
4. Test both English and Arabic layouts
5. Ensure responsive design works on all screen sizes

## License

MIT License - see LICENSE file for details.
