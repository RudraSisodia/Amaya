import React from 'react'
import { useTranslations } from 'next-intl'
import { MapPin, Bed, Bath, Square, Heart, Share2, Eye } from 'lucide-react'
import { Property } from '@/types'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

interface PropertyCardProps {
  property: Property
  onViewDetails?: (property: Property) => void
  onSave?: (property: Property) => void
  onShare?: (property: Property) => void
  onCompare?: (property: Property) => void
  showActions?: boolean
  className?: string
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  onViewDetails,
  onSave,
  onShare,
  onCompare,
  showActions = true,
  className
}) => {
  const t = useTranslations()
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price)
  }
  
  const formatArea = (area: number, unit: string) => {
    return `${area.toLocaleString()} ${unit}`
  }
  
  return (
    <Card className={className} hover>
      {/* Property Image */}
      <div className="relative h-48 bg-gray-200 rounded-t-lg overflow-hidden">
        {property.images && property.images.length > 0 ? (
          <img
            src={typeof property.images[0] === 'string' ? property.images[0] : property.images[0]?.url || ''}
            alt={property.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">
            <span>{t('common.noData')}</span>
          </div>
        )}
        
        {/* Verification Badge */}
        {property.isVerified && (
          <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            {t('client.property.verified')}
          </div>
        )}
        
        {/* Action Buttons */}
        {showActions && (
          <div className="absolute top-2 right-2 flex space-x-1">
            <button
              onClick={() => onSave?.(property)}
              className="bg-white/90 hover:bg-white p-2 rounded-full transition-colors"
              title={t('client.property.saveProperty')}
            >
              <Heart className="h-4 w-4 text-gray-600" />
            </button>
            <button
              onClick={() => onShare?.(property)}
              className="bg-white/90 hover:bg-white p-2 rounded-full transition-colors"
              title={t('client.property.shareProperty')}
            >
              <Share2 className="h-4 w-4 text-gray-600" />
            </button>
          </div>
        )}
      </div>
      
      {/* Property Details */}
      <div className="p-4">
        {/* Location */}
        <div className="flex items-center text-sm text-gray-600 mb-2">
          <MapPin className="h-4 w-4 mr-1" />
          <span>{property.location.area}, {property.location.city}</span>
        </div>
        
        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {property.title}
        </h3>
        
        {/* Property Specs */}
        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center">
            <Bed className="h-4 w-4 mr-1" />
            <span>{property.bedrooms}</span>
          </div>
          <div className="flex items-center">
            <Bath className="h-4 w-4 mr-1" />
            <span>{property.bathrooms}</span>
          </div>
          <div className="flex items-center">
            <Square className="h-4 w-4 mr-1" />
            <span>{formatArea(property.area, property.areaUnit)}</span>
          </div>
        </div>
        
        {/* Features */}
        {property.features && property.features.length > 0 && (
          <div className="mb-3">
            <div className="flex flex-wrap gap-1">
              {property.features.slice(0, 3).map((feature, index) => (
                <span
                  key={index}
                  className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
                >
                  {feature}
                </span>
              ))}
              {property.features.length > 3 && (
                <span className="inline-block bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                  +{property.features.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}
        
        {/* Price and Actions */}
        <div className="flex justify-between items-center">
          <div>
            <span className="text-xl font-bold text-primary-600">
              {formatPrice(property.price)}
            </span>
            {property.area && (
              <div className="text-sm text-gray-500">
                {formatPrice(property.price / property.area)} / {property.areaUnit}
              </div>
            )}
          </div>
          
          {showActions && (
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onCompare?.(property)}
              >
                {t('common.compare')}
              </Button>
              <Button
                size="sm"
                onClick={() => onViewDetails?.(property)}
              >
                {t('common.viewDetails')}
              </Button>
            </div>
          )}
        </div>
        
        {/* Property Stats */}
        <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center">
            <Eye className="h-4 w-4 mr-1" />
            <span>{property.viewCount || 0} views</span>
          </div>
          <div>
            Listed {new Date(property.createdAt).toLocaleDateString()}
          </div>
        </div>
      </div>
    </Card>
  )
}

