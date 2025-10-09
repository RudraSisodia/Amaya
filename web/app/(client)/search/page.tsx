import { useTranslations } from 'next-intl'
import { Search, Filter, MapPin, Bed, Bath, Square, Star } from 'lucide-react'

export default function SearchPage() {
  const t = useTranslations()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900">Property Search</h1>
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-primary-600">
                {t('common.saved')}
              </button>
              <button className="text-gray-600 hover:text-primary-600">
                {t('common.compare')}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <h3 className="text-lg font-semibold mb-4">Search Filters</h3>
              
              {/* Price Range */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('client.filters.price')}
                </label>
                <div className="space-y-2">
                  <input
                    type="number"
                    placeholder="Min Price"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                  <input
                    type="number"
                    placeholder="Max Price"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
              </div>

              {/* Bedrooms */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('client.filters.bedrooms')}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['Studio', '1', '2', '3', '4', '5+'].map((beds) => (
                    <button
                      key={beds}
                      className="border border-gray-300 rounded-lg px-3 py-2 text-sm hover:bg-gray-50"
                    >
                      {beds}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('client.filters.location')}
                </label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2">
                  <option>All Areas</option>
                  <option>Downtown Dubai</option>
                  <option>Marina</option>
                  <option>JLT</option>
                  <option>JVC</option>
                  <option>Business Bay</option>
                  <option>DIFC</option>
                  <option>Palm Jumeirah</option>
                </select>
              </div>

              {/* Property Type */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {t('client.filters.propertyType')}
                </label>
                <div className="space-y-2">
                  {['Apartment', 'Villa', 'Townhouse', 'Penthouse', 'Duplex'].map((type) => (
                    <label key={type} className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700">
                Apply Filters
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {/* Search Results Header */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Search Results</h2>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600">247 properties found</span>
                  <select className="border border-gray-300 rounded-lg px-3 py-2">
                    <option>Sort by: Price (Low to High)</option>
                    <option>Sort by: Price (High to Low)</option>
                    <option>Sort by: Newest</option>
                    <option>Sort by: Most Popular</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Property Listings */}
            <div className="space-y-6">
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="md:col-span-1">
                      <div className="h-48 bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-500">Property Image</span>
                      </div>
                    </div>
                    <div className="md:col-span-2 p-6">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="h-4 w-4 mr-1" />
                          Marina, Dubai
                        </div>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600 ml-1">4.8</span>
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold mb-2">Luxury 2BR Apartment with Marina View</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center">
                          <Bed className="h-4 w-4 mr-1" />
                          2 Bedrooms
                        </div>
                        <div className="flex items-center">
                          <Bath className="h-4 w-4 mr-1" />
                          2 Bathrooms
                        </div>
                        <div className="flex items-center">
                          <Square className="h-4 w-4 mr-1" />
                          1,200 sqft
                        </div>
                      </div>
                      <p className="text-gray-600 mb-4">
                        Stunning 2-bedroom apartment with panoramic marina views. Modern amenities, 
                        gym, pool, and 24/7 security. Perfect for professionals.
                      </p>
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-2xl font-bold text-primary-600">AED 1,200,000</span>
                          <span className="text-sm text-gray-600 ml-2">AED 1,000/sqft</span>
                        </div>
                        <div className="flex space-x-2">
                          <button className="border border-primary-600 text-primary-600 px-4 py-2 rounded-lg hover:bg-primary-50">
                            {t('common.save')}
                          </button>
                          <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700">
                            {t('common.viewDetails')}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-8">
              <div className="flex space-x-2">
                <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Previous</button>
                <button className="px-3 py-2 bg-primary-600 text-white rounded-lg">1</button>
                <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">2</button>
                <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">3</button>
                <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
