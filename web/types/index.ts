export interface User {
  id: string
  email: string
  name: string
  role: 'client' | 'agent' | 'enterprise'
  phone?: string
  avatar?: string
  company?: string
  licenseNumber?: string
  isActive: boolean
  lastLoginAt?: Date
  preferences?: UserPreferences
  createdAt: Date
  updatedAt: Date
}

export interface UserPreferences {
  language: 'en' | 'ar'
  currency: 'AED' | 'USD' | 'EUR'
  notifications: {
    email: boolean
    sms: boolean
    push: boolean
  }
  theme: 'light' | 'dark' | 'auto'
}

export interface Property {
  id: string
  title: string
  description: string
  price: number
  currency: string
  bedrooms: number
  bathrooms: number
  area: number
  areaUnit: 'sqft' | 'sqm'
  propertyType: 'apartment' | 'villa' | 'townhouse' | 'penthouse' | 'duplex' | 'studio'
  location: PropertyLocation
  images: PropertyImage[]
  features: string[]
  amenities: string[]
  isVerified: boolean
  isActive: boolean
  agentId: string
  viewCount: number
  favoriteCount: number
  shareCount: number
  inquiryCount: number
  priceHistory: PriceHistory[]
  similarProperties: string[]
  createdAt: Date
  updatedAt: Date
}

export interface PropertyLocation {
  area: string
  city: string
  emirate: string
  building?: string
  floor?: number
  unit?: string
  coordinates?: {
    lat: number
    lng: number
  }
  nearbyAmenities?: {
    metro?: number // distance in meters
    schools?: number
    hospitals?: number
    malls?: number
    parks?: number
  }
}

export interface PropertyImage {
  id: string
  url: string
  alt: string
  isPrimary: boolean
  order: number
  uploadedAt: Date
}

export interface PriceHistory {
  price: number
  date: Date
  change?: number
  reason?: string
}

export interface Lead {
  id: string
  name: string
  email: string
  phone: string
  source: 'website' | 'whatsapp' | 'referral' | 'social_media' | 'walk_in' | 'cold_call'
  status: 'new' | 'hot' | 'qualified' | 'contacted' | 'converted' | 'lost'
  score: number
  propertyInterest: PropertyInterest
  lastContact?: Date
  nextFollowUp?: Date
  notes?: string
  tags: string[]
  communicationHistory: Communication[]
  agentId: string
  createdAt: Date
  updatedAt: Date
}

export interface PropertyInterest {
  type: string[]
  budget: {
    min: number
    max: number
  }
  location: string[]
  bedrooms?: number[]
  bathrooms?: number[]
  area?: {
    min: number
    max: number
  }
  amenities?: string[]
  features?: string[]
  moveInDate?: Date
  financing?: 'cash' | 'mortgage' | 'both'
}

export interface Communication {
  id: string
  type: 'call' | 'email' | 'whatsapp' | 'meeting' | 'note'
  content: string
  direction: 'inbound' | 'outbound'
  timestamp: Date
  agentId: string
  outcome?: string
}

export interface MarketData {
  id: string
  area: string
  propertyType: string
  averagePrice: number
  priceChange: number
  demandScore: number
  inventory: number
  daysOnMarket: number
  pricePerSqft: number
  absorptionRate: number
  newListings: number
  priceReductions: number
  period: 'weekly' | 'monthly' | 'quarterly'
  date: Date
  forecast?: MarketForecast
}

export interface MarketForecast {
  priceForecast: {
    nextMonth: number
    nextQuarter: number
    nextYear: number
  }
  demandForecast: {
    nextMonth: number
    nextQuarter: number
    nextYear: number
  }
  confidence: number
  factors: string[]
}

export interface Report {
  id: string
  title: string
  type: 'weekly' | 'monthly' | 'quarterly' | 'custom'
  format: 'pdf' | 'csv' | 'json' | 'excel'
  status: 'generating' | 'ready' | 'failed'
  data: ReportData
  generatedAt: Date
  expiresAt?: Date
  recipients: string[]
  schedule?: ReportSchedule
  filters: ReportFilters
}

export interface ReportData {
  summary: ReportSummary
  marketData: MarketData[]
  competitorAnalysis: CompetitorActivity[]
  attribution: AttributionData
  recommendations: string[]
}

export interface ReportSummary {
  totalListings: number
  averagePrice: number
  priceChange: number
  demandScore: number
  hotAreas: string[]
  keyInsights: string[]
}

export interface ReportSchedule {
  frequency: 'daily' | 'weekly' | 'monthly'
  dayOfWeek?: number
  dayOfMonth?: number
  time: string
  isActive: boolean
}

export interface ReportFilters {
  areas: string[]
  propertyTypes: string[]
  dateRange: {
    start: Date
    end: Date
  }
  includeForecast: boolean
  includeCompetitor: boolean
}

export interface CompetitorActivity {
  id: string
  type: 'launch' | 'price_change' | 'payment_plan' | 'marketing' | 'promotion'
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  date: Date
  area: string
  developer: string
  priceRange?: {
    min: number
    max: number
  }
  units?: number
  paymentPlan?: PaymentPlan
}

export interface PaymentPlan {
  downPayment: number
  installments: number
  interestRate: number
  duration: number
  gracePeriod?: number
}

export interface AttributionData {
  impressions: number
  clicks: number
  websiteVisits: number
  chatInteractions: number
  viewingRequests: number
  bookings: number
  conversionRates: {
    clickThrough: number
    chatEngagement: number
    viewingConversion: number
    bookingConversion: number
  }
  channels: ChannelPerformance[]
}

export interface ChannelPerformance {
  channel: string
  impressions: number
  clicks: number
  cost: number
  conversions: number
  roi: number
}

export interface ChatMessage {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
  leadId?: string
  propertyId?: string
  sessionId?: string
  metadata?: {
    intent?: string
    confidence?: number
    entities?: any[]
  }
}

export interface SearchFilters {
  priceRange?: {
    min: number
    max: number
  }
  bedrooms?: number[]
  bathrooms?: number[]
  propertyType?: string[]
  location?: string[]
  amenities?: string[]
  features?: string[]
  area?: {
    min: number
    max: number
  }
  yearBuilt?: {
    min: number
    max: number
  }
  furnished?: 'furnished' | 'unfurnished' | 'semi-furnished' | 'any'
  sortBy?: 'price' | 'area' | 'yield' | 'newest' | 'relevance'
  sortOrder?: 'asc' | 'desc'
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
  timestamp: Date
  requestId?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresIn: number
  tokenType: 'Bearer'
}

export interface UserSession {
  user: User
  tokens: AuthTokens
  expiresAt: Date
  permissions: string[]
  lastActivity: Date
}

// Additional utility interfaces
export interface SavedSearch {
  id: string
  name: string
  query: string
  filters: SearchFilters
  isActive: boolean
  frequency: 'daily' | 'weekly' | 'monthly'
  lastAlert?: Date
  nextAlert?: Date
  propertiesFound: number
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface Task {
  id: string
  title: string
  description: string
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  dueDate?: Date
  assignedTo: string
  relatedTo?: {
    type: 'lead' | 'property' | 'report'
    id: string
  }
  createdAt: Date
  updatedAt: Date
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  isRead: boolean
  userId: string
  actionUrl?: string
  createdAt: Date
}

export interface ApiKey {
  id: string
  name: string
  key: string
  permissions: string[]
  isActive: boolean
  lastUsed?: Date
  expiresAt?: Date
  userId: string
  createdAt: Date
}

export interface WidgetConfig {
  id: string
  name: string
  type: 'chat' | 'search' | 'contact'
  settings: {
    theme: 'light' | 'dark' | 'auto'
    position: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'
    size: 'small' | 'medium' | 'large'
    language: 'en' | 'ar'
    features: {
      faq: boolean
      availability: boolean
      documents: boolean
      viewingSlots: boolean
      leadCapture: boolean
    }
  }
  isActive: boolean
  embedCode: string
  userId: string
  createdAt: Date
  updatedAt: Date
}
