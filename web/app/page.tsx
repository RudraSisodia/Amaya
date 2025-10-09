import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { Search, Users, Building2, TrendingUp } from 'lucide-react'

export default function HomePage() {
  const t = useTranslations()

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Building2 className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-2xl font-bold text-gray-900">Amaya</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/client" className="text-gray-600 hover:text-primary-600">
                {t('navigation.search')}
              </Link>
              <Link href="/agent" className="text-gray-600 hover:text-primary-600">
                {t('navigation.dashboard')}
              </Link>
              <Link href="/enterprise" className="text-gray-600 hover:text-primary-600">
                {t('navigation.market')}
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link 
                href="/auth/signin" 
                className="text-gray-600 hover:text-primary-600"
              >
                {t('auth.signIn')}
              </Link>
              <Link 
                href="/auth/signup" 
                className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
              >
                {t('auth.signUp')}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            {t('client.title')}
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            {t('client.subtitle')}
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder={t('client.searchPlaceholder')}
                className="w-full pl-10 pr-4 py-4 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700">
                {t('common.search')}
              </button>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <Users className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">For Clients</h3>
              <p className="text-gray-600 mb-4">Free AI-powered property search with verified listings and smart comparisons.</p>
              <Link href="/client" className="text-primary-600 hover:text-primary-700 font-medium">
                Get Started →
              </Link>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <Building2 className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">For Agents</h3>
              <p className="text-gray-600 mb-4">$15/month - AI copilot, lead scoring, and mini-CRM to boost your business.</p>
              <Link href="/agent" className="text-primary-600 hover:text-primary-700 font-medium">
                Learn More →
              </Link>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <TrendingUp className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">For Enterprise</h3>
              <p className="text-gray-600 mb-4">$200/month - Market intelligence, analytics, and API access for developers.</p>
              <Link href="/enterprise" className="text-primary-600 hover:text-primary-700 font-medium">
                Explore →
              </Link>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p>&copy; 2024 Amaya. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
