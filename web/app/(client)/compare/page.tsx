'use client'

import React, { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { ArrowLeft, Plus, X, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { Property } from '@/types'
import { Header } from '@/components/layout/Header'
import { PropertyCard } from '@/components/property/PropertyCard'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import Link from 'next/link'

export default function ComparePage() {
  const t = useTranslations()
  const [properties, setProperties] = useState<Property[]>([])
  const [availableProperties, setAvailableProperties] = useState<Property[]>([])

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
        viewCount: 0,
        favoriteCount: 0,
        shareCount: 0,
        inquiryCount: 0,
        priceHistory: [],
        similarProperties: [],
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '2',
        title: 'Modern 2BR Apartment in JLT',
        description: 'Contemporary apartment in Jumeirah Lake Towers',
        price: 950000,
        currency: 'AED',
        bedrooms: 2,
        bathrooms: 2,
        area: 1100,
        areaUnit: 'sqft',
        propertyType: 'apartment',
        location: {
          area: 'JLT',
          city: 'Dubai',
          emirate: 'Dubai',
          coordinates: { lat: 25.0657, lng: 55.1713 }
        },
        images: [],
        features: ['Lake View', 'Balcony', 'Parking'],
        amenities: ['Pool', 'Gym', 'Concierge'],
        isVerified: true,
        isActive: true,
        agentId: 'agent2',
        viewCount: 0,
        favoriteCount: 0,
        shareCount: 0,
        inquiryCount: 0,
        priceHistory: [],
        similarProperties: [],
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]
    setProperties(mockProperties)
    setAvailableProperties(mockProperties)
  }, [])

  const addProperty = (property: Property) => {
    if (properties.length < 3 && !properties.find(p => p.id === property.id)) {
      setProperties([...properties, property])
    }
  }

  const removeProperty = (propertyId: string) => {
    setProperties(properties.filter(p => p.id !== propertyId))
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price)
  }

  const formatPricePerSqft = (price: number, area: number) => {
    return formatPrice(price / area)
  }

  const getComparisonValue = (property: Property, field: string) => {
    switch (field) {
      case 'price':
        return formatPrice(property.price)
      case 'pricePerSqft':
        return formatPricePerSqft(property.price, property.area)
      case 'area':
        return `${property.area.toLocaleString()} ${property.areaUnit}`
      case 'bedrooms':
        return property.bedrooms.toString()
      case 'bathrooms':
        return property.bathrooms.toString()
      case 'yield':
        return '6.5%' // Mock data
      case 'location':
        return `${property.location.area}, ${property.location.city}`
      case 'amenities':
        return property.amenities.join(', ')
      case 'features':
        return property.features.join(', ')
      default:
        return '-'
    }
  }

  const getBestValue = (field: string) => {
    if (properties.length < 2) return null
    
    switch (field) {
      case 'price':
        const minPrice = Math.min(...properties.map(p => p.price))
        return properties.find(p => p.price === minPrice)?.id
      case 'area':
        const maxArea = Math.max(...properties.map(p => p.area))
        return properties.find(p => p.area === maxArea)?.id
      case 'pricePerSqft':
        const minPricePerSqft = Math.min(...properties.map(p => p.price / p.area))
        return properties.find(p => p.price / p.area === minPricePerSqft)?.id
      default:
        return null
    }
  }

  const comparisonFields = [
    { key: 'price', label: t('client.compare.comparison.price'), type: 'currency' },
    { key: 'pricePerSqft', label: t('client.compare.comparison.pricePerSqft'), type: 'currency' },
    { key: 'area', label: t('client.compare.comparison.area'), type: 'text' },
    { key: 'bedrooms', label: t('client.compare.comparison.bedrooms'), type: 'number' },
    { key: 'bathrooms', label: t('client.compare.comparison.bathrooms'), type: 'number' },
    { key: 'yield', label: t('client.compare.comparison.yield'), type: 'percentage' },
    { key: 'location', label: t('client.compare.comparison.location'), type: 'text' },
    { key: 'amenities', label: t('client.compare.comparison.amenities'), type: 'text' },
    { key: 'features', label: t('client.compare.comparison.features'), type: 'text' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <Link href="/client">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t('common.back')}
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {t('client.compare.title')}
              </h1>
              <p className="text-gray-600">
                {t('client.compare.subtitle')}
              </p>
            </div>
          </div>
        </div>

        {properties.length === 0 ? (
          /* Empty State */
          <Card className="text-center py-12">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Plus className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {t('client.compare.noProperties')}
              </h3>
              <p className="text-gray-600 mb-6">
                {t('client.compare.selectToCompare')}
              </p>
              <Link href="/client">
                <Button>
                  {t('client.search.title')}
                </Button>
              </Link>
            </div>
          </Card>
        ) : (
          <div className="space-y-8">
            {/* Property Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property, index) => (
                <div key={property.id} className="relative">
                  <PropertyCard
                    property={property}
                    showActions={false}
                    className="h-full"
                  />
                  <button
                    onClick={() => removeProperty(property.id)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
              
              {/* Add Property Slot */}
              {properties.length < 3 && (
                <Card className="h-full flex items-center justify-center border-2 border-dashed border-gray-300 hover:border-primary-500 transition-colors">
                  <div className="text-center">
                    <Plus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      {t('client.compare.addProperty')}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Add up to 3 properties to compare
                    </p>
                    <Button variant="outline" size="sm">
                      {t('client.compare.addProperty')}
                    </Button>
                  </div>
                </Card>
              )}
            </div>

            {/* Comparison Table */}
            <Card>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-4 px-6 font-semibold text-gray-900">
                        {t('common.comparison')}
                      </th>
                      {properties.map((property) => (
                        <th key={property.id} className="text-center py-4 px-6 font-semibold text-gray-900 min-w-[200px]">
                          <div className="text-sm font-medium text-gray-600 mb-1">
                            {property.location.area}
                          </div>
                          <div className="text-lg font-bold text-primary-600">
                            {formatPrice(property.price)}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFields.map((field) => {
                      const bestValue = getBestValue(field.key)
                      return (
                        <tr key={field.key} className="border-b border-gray-100">
                          <td className="py-4 px-6 font-medium text-gray-900">
                            {field.label}
                          </td>
                          {properties.map((property) => {
                            const value = getComparisonValue(property, field.key)
                            const isBest = bestValue === property.id
                            return (
                              <td key={property.id} className="py-4 px-6 text-center">
                                <div className={`flex items-center justify-center space-x-1 ${
                                  isBest ? 'text-green-600 font-semibold' : 'text-gray-900'
                                }`}>
                                  <span>{value}</span>
                                  {isBest && (
                                    <TrendingUp className="h-4 w-4 text-green-600" />
                                  )}
                                </div>
                              </td>
                            )
                          })}
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Summary */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Comparison Summary
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                {properties.map((property) => (
                  <div key={property.id} className="text-center">
                    <h4 className="font-medium text-gray-900 mb-2">
                      {property.location.area}
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Price per sqft:</span>
                        <span className="font-medium">
                          {formatPricePerSqft(property.price, property.area)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Rental Yield:</span>
                        <span className="font-medium">6.5%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Amenities:</span>
                        <span className="font-medium">{property.amenities.length}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Actions */}
            <div className="flex justify-center space-x-4">
              <Button variant="outline">
                {t('common.share')}
              </Button>
              <Button>
                {t('client.property.contact')}
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

