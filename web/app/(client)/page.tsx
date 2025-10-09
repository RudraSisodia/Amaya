'use client'

import React, { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { Search, Filter, SortAsc, Grid, List, MapPin, Sparkles } from 'lucide-react'
import { Property, SearchFilters as SearchFiltersType } from '@/types'
import { Header } from '@/components/layout/Header'
import { PropertyCard } from '@/components/property/PropertyCard'
import { SearchFilters } from '@/components/search/SearchFilters'
import { AIChat } from '@/components/ai/AIChat'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'

export default function ClientDashboard() {
  const t = useTranslations()
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<SearchFiltersType>({})
  const [properties, setProperties] = useState<Property[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('relevance')
  const [showAIChat, setShowAIChat] = useState(false)
  const [chatMessages, setChatMessages] = useState<any[]>([])
  const [selectedProperties, setSelectedProperties] = useState<Property[]>([])

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockProperties: Property[] = [
      {
        id: '1',
        title: 'Luxury 2BR Apartment with Marina View',
        description: 'Beautiful apartment with stunning marina views',
        price: 1200000,
        currency: 'AED',
        bedrooms: 2,
        bathrooms: 2,
        area: 1200,
        areaUnit: 'sqft',
        propertyType: 'apartment',
        location: {
          area: 'Marina',
          city: 'Dubai',
          emirate: 'Dubai',
          coordinates: { lat: 25.0772, lng: 55.1307 }
        },
        images: [],
        features: ['Sea View', 'Balcony', 'Parking'],
        amenities: ['Pool', 'Gym', 'Concierge'],
        isVerified: true,
        isActive: true,
        agentId: 'agent1',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Add more mock properties...
    ]
    setProperties(mockProperties)
  }, [])

  const handleSearch = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
  }

  const handleAISearch = async (query: string) => {
    setSearchQuery(query)
    await handleSearch()
  }

  const handlePropertyAction = (property: Property, action: string) => {
    switch (action) {
      case 'view':
        // Navigate to property details
        break
      case 'save':
        // Save property to favorites
        break
      case 'share':
        // Share property
        break
      case 'compare':
        if (selectedProperties.length < 3) {
          setSelectedProperties([...selectedProperties, property])
        }
        break
    }
  }

  const aiSuggestions = [
    t('client.ai.suggestion1'),
    t('client.ai.suggestion2'),
    t('client.ai.suggestion3'),
    t('client.ai.suggestion4'),
    t('client.ai.suggestion5')
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {t('client.title')}
          </h1>
          <p className="text-lg text-gray-600 mb-6">
            {t('client.subtitle')}
          </p>
        </div>

        {/* AI Search Section */}
        <Card className="mb-8">
          <div className="flex items-center mb-4">
            <Sparkles className="h-5 w-5 text-primary-600 mr-2" />
            <h2 className="text-xl font-semibold">{t('client.search.title')}</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4 mb-4">
            <div className="md:col-span-2">
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('client.aiSearchPlaceholder')}
                leftIcon={<Search className="h-5 w-5" />}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={() => setShowAIChat(!showAIChat)}
                className="flex-1"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                AI
              </Button>
              <Button onClick={handleSearch} loading={isLoading}>
                {t('common.search')}
              </Button>
            </div>
          </div>

          {/* AI Examples */}
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm font-medium text-gray-700 mb-2">
              {t('client.search.examples.title')}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {[
                t('client.search.examples.example1'),
                t('client.search.examples.example2'),
                t('client.search.examples.example3'),
                t('client.search.examples.example4')
              ].map((example, index) => (
                <button
                  key={index}
                  onClick={() => handleAISearch(example)}
                  className="text-left p-2 bg-white hover:bg-gray-100 rounded border text-sm transition-colors"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* AI Chat Modal */}
        {showAIChat && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg w-full max-w-2xl h-96">
              <div className="flex justify-between items-center p-4 border-b">
                <h3 className="text-lg font-semibold">{t('client.ai.advisor')}</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAIChat(false)}
                >
                  ×
                </Button>
              </div>
              <div className="h-80">
                <AIChat
                  messages={chatMessages}
                  onSendMessage={(message) => {
                    setChatMessages([...chatMessages, {
                      id: Date.now(),
                      content: message,
                      role: 'user',
                      timestamp: new Date()
                    }])
                    // Handle AI response
                  }}
                  suggestions={aiSuggestions}
                  placeholder={t('client.ai.askQuestion')}
                />
              </div>
            </div>
          </div>
        )}

        {/* Filters and Results */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <SearchFilters
              filters={filters}
              onFiltersChange={setFilters}
              onSearch={handleSearch}
              onReset={() => setFilters({})}
            />
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {/* Results Header */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {t('client.search.results.title')}
                </h3>
                <p className="text-sm text-gray-600">
                  {t('client.search.results.found', { count: properties.length })}
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                >
                  <option value="relevance">{t('client.search.results.sortOptions.relevance')}</option>
                  <option value="price">{t('client.search.results.sortOptions.price')}</option>
                  <option value="area">{t('client.search.results.sortOptions.area')}</option>
                  <option value="newest">{t('client.search.results.sortOptions.newest')}</option>
                </select>
                
                {/* View Mode */}
                <div className="flex border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'text-gray-600'}`}
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'text-gray-600'}`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Properties Grid/List */}
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div key={item} className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
                    <div className="h-48 bg-gray-200 rounded mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : properties.length > 0 ? (
              <div className={viewMode === 'grid' 
                ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-6' 
                : 'space-y-4'
              }>
                {properties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onViewDetails={(p) => handlePropertyAction(p, 'view')}
                    onSave={(p) => handlePropertyAction(p, 'save')}
                    onShare={(p) => handlePropertyAction(p, 'share')}
                    onCompare={(p) => handlePropertyAction(p, 'compare')}
                    className={viewMode === 'list' ? 'flex flex-row' : ''}
                  />
                ))}
              </div>
            ) : (
              <Card className="text-center py-12">
                <MapPin className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {t('common.noResults')}
                </h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search criteria or use our AI search for better results.
                </p>
                <Button onClick={() => setShowAIChat(true)}>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Try AI Search
                </Button>
              </Card>
            )}
          </div>
        </div>

        {/* Selected Properties for Comparison */}
        {selectedProperties.length > 0 && (
          <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 border">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-sm font-medium">
                {selectedProperties.length} selected for comparison
              </span>
              <Button
                size="sm"
                onClick={() => {
                  // Navigate to compare page
                }}
              >
                {t('common.compare')}
              </Button>
            </div>
            <div className="flex space-x-2">
              {selectedProperties.map((property) => (
                <div key={property.id} className="w-12 h-12 bg-gray-200 rounded">
                  {/* Property thumbnail */}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
