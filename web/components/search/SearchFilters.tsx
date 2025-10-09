import React, { useState } from 'react'
import { useTranslations } from 'next-intl'
import { SearchFilters as SearchFiltersType } from '@/types'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

interface SearchFiltersProps {
  filters: SearchFiltersType
  onFiltersChange: (filters: SearchFiltersType) => void
  onSearch: () => void
  onReset: () => void
  className?: string
}

export const SearchFilters: React.FC<SearchFiltersProps> = ({
  filters,
  onFiltersChange,
  onSearch,
  onReset,
  className
}) => {
  const t = useTranslations()
  const [isExpanded, setIsExpanded] = useState(false)
  
  const updateFilter = (key: keyof SearchFiltersType, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value
    })
  }
  
  const priceRanges = [
    { label: 'Any Price', value: null },
    { label: 'Under 500K', value: { min: 0, max: 500000 } },
    { label: '500K - 1M', value: { min: 500000, max: 1000000 } },
    { label: '1M - 2M', value: { min: 1000000, max: 2000000 } },
    { label: '2M - 5M', value: { min: 2000000, max: 5000000 } },
    { label: '5M+', value: { min: 5000000, max: null } }
  ]
  
  const bedroomOptions = [
    { label: 'Any', value: null },
    { label: 'Studio', value: [0] },
    { label: '1 Bedroom', value: [1] },
    { label: '2 Bedrooms', value: [2] },
    { label: '3 Bedrooms', value: [3] },
    { label: '4+ Bedrooms', value: [4, 5, 6] }
  ]
  
  const propertyTypes = [
    { label: 'Any Type', value: null },
    { label: 'Apartment', value: ['apartment'] },
    { label: 'Villa', value: ['villa'] },
    { label: 'Townhouse', value: ['townhouse'] },
    { label: 'Penthouse', value: ['penthouse'] },
    { label: 'Studio', value: ['studio'] }
  ]
  
  const locations = [
    { label: 'Any Location', value: null },
    { label: 'Downtown Dubai', value: ['downtown'] },
    { label: 'Marina', value: ['marina'] },
    { label: 'JLT', value: ['jlt'] },
    { label: 'JVC', value: ['jvc'] },
    { label: 'Business Bay', value: ['businessBay'] },
    { label: 'Dubai Hills', value: ['dubaiHills'] },
    { label: 'Arabian Ranches', value: ['arabianRanches'] }
  ]
  
  return (
    <Card className={className}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          {t('client.filters.title')}
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? t('common.hide') : t('common.show')} {t('common.filters')}
        </Button>
      </div>
      
      {isExpanded && (
        <div className="space-y-4">
          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('client.filters.price')}
            </label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              value={filters.priceRange ? JSON.stringify(filters.priceRange) : ''}
              onChange={(e) => {
                const value = e.target.value ? JSON.parse(e.target.value) : null
                updateFilter('priceRange', value)
              }}
            >
              {priceRanges.map((range, index) => (
                <option key={index} value={range.value ? JSON.stringify(range.value) : ''}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>
          
          {/* Bedrooms */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('client.filters.bedrooms')}
            </label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              value={filters.bedrooms ? JSON.stringify(filters.bedrooms) : ''}
              onChange={(e) => {
                const value = e.target.value ? JSON.parse(e.target.value) : null
                updateFilter('bedrooms', value)
              }}
            >
              {bedroomOptions.map((option, index) => (
                <option key={index} value={option.value ? JSON.stringify(option.value) : ''}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          
          {/* Property Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('client.filters.propertyType')}
            </label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              value={filters.propertyType ? JSON.stringify(filters.propertyType) : ''}
              onChange={(e) => {
                const value = e.target.value ? JSON.parse(e.target.value) : null
                updateFilter('propertyType', value)
              }}
            >
              {propertyTypes.map((type, index) => (
                <option key={index} value={type.value ? JSON.stringify(type.value) : ''}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
          
          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t('client.filters.location')}
            </label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              value={filters.location ? JSON.stringify(filters.location) : ''}
              onChange={(e) => {
                const value = e.target.value ? JSON.parse(e.target.value) : null
                updateFilter('location', value)
              }}
            >
              {locations.map((location, index) => (
                <option key={index} value={location.value ? JSON.stringify(location.value) : ''}>
                  {location.label}
                </option>
              ))}
            </select>
          </div>
          
          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            <Button onClick={onSearch} className="flex-1">
              {t('common.search')}
            </Button>
            <Button variant="outline" onClick={onReset}>
              {t('common.reset')}
            </Button>
          </div>
        </div>
      )}
    </Card>
  )
}

