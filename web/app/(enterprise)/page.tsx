'use client'

import React, { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { 
  TrendingUp, 
  BarChart3, 
  PieChart, 
  MapPin,
  Eye,
  Download,
  Calendar,
  Filter,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Building2,
  Users
} from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

interface MarketMetrics {
  marketGrowth: number
  demandScore: number
  inventory: number
  hotAreas: number
  averagePrice: number
  priceChange: number
  daysOnMarket: number
  absorptionRate: number
}

interface MarketTrend {
  period: string
  price: number
  demand: number
  inventory: number
}

interface CompetitorActivity {
  id: string
  type: 'launch' | 'price_change' | 'payment_plan' | 'marketing'
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  date: Date
  area: string
}

export default function EnterpriseDashboard() {
  const t = useTranslations()
  const [metrics, setMetrics] = useState<MarketMetrics>({
    marketGrowth: 0,
    demandScore: 0,
    inventory: 0,
    hotAreas: 0,
    averagePrice: 0,
    priceChange: 0,
    daysOnMarket: 0,
    absorptionRate: 0
  })
  const [trends, setTrends] = useState<MarketTrend[]>([])
  const [competitorActivities, setCompetitorActivities] = useState<CompetitorActivity[]>([])
  const [selectedPeriod, setSelectedPeriod] = useState('30d')
  const [selectedArea, setSelectedArea] = useState('all')

  // Mock data - replace with actual API calls
  useEffect(() => {
    setMetrics({
      marketGrowth: 12.5,
      demandScore: 8.7,
      inventory: 2847,
      hotAreas: 12,
      averagePrice: 1250000,
      priceChange: -3.2,
      daysOnMarket: 45,
      absorptionRate: 2.3
    })

    setTrends([
      { period: 'Jan', price: 1200000, demand: 7.5, inventory: 3200 },
      { period: 'Feb', price: 1220000, demand: 8.0, inventory: 3100 },
      { period: 'Mar', price: 1250000, demand: 8.7, inventory: 2847 },
      { period: 'Apr', price: 1240000, demand: 8.5, inventory: 2900 },
      { period: 'May', price: 1230000, demand: 8.3, inventory: 2950 }
    ])

    setCompetitorActivities([
      {
        id: '1',
        type: 'launch',
        title: 'New Launch: Marina Heights',
        description: '500 units launched in Marina with 0% down payment plan',
        impact: 'high',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        area: 'Marina'
      },
      {
        id: '2',
        type: 'price_change',
        title: 'Price Reduction: JLT Towers',
        description: 'Average price reduced by 8% across all units',
        impact: 'medium',
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        area: 'JLT'
      },
      {
        id: '3',
        type: 'payment_plan',
        title: 'New Payment Plan: Business Bay',
        description: 'Extended payment plan to 5 years with 0% interest',
        impact: 'high',
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        area: 'Business Bay'
      }
    ])
  }, [])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
    return `${diffInDays} days ago`
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case 'high': return <AlertTriangle className="h-4 w-4" />
      case 'medium': return <Clock className="h-4 w-4" />
      case 'low': return <CheckCircle className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {t('enterprise.title')}
            </h1>
            <p className="text-gray-600">
              {t('enterprise.subtitle')}
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Market Growth</p>
                  <p className="text-2xl font-bold text-gray-900">+{metrics.marketGrowth}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Demand Score</p>
                  <p className="text-2xl font-bold text-gray-900">{metrics.demandScore}/10</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Building2 className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Inventory</p>
                  <p className="text-2xl font-bold text-gray-900">{metrics.inventory.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-red-100 rounded-lg">
                  <MapPin className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Hot Areas</p>
                  <p className="text-2xl font-bold text-gray-900">{metrics.hotAreas}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Secondary Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <DollarSign className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg Price</p>
                  <p className="text-lg font-bold text-gray-900">{formatCurrency(metrics.averagePrice)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Price Change</p>
                  <p className={`text-lg font-bold ${metrics.priceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {metrics.priceChange >= 0 ? '+' : ''}{metrics.priceChange}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Clock className="h-6 w-6 text-indigo-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Days on Market</p>
                  <p className="text-lg font-bold text-gray-900">{metrics.daysOnMarket}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-pink-100 rounded-lg">
                  <PieChart className="h-6 w-6 text-pink-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Absorption Rate</p>
                  <p className="text-lg font-bold text-gray-900">{metrics.absorptionRate}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Market Heatmap */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{t('enterprise.market.heatmap')}</CardTitle>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gradient-to-br from-red-100 via-yellow-100 to-green-100 rounded-lg flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-black bg-opacity-10"></div>
                <div className="relative z-10 text-center">
                  <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 font-medium">Interactive Market Heatmap</p>
                  <p className="text-sm text-gray-500">Click to explore demand by area</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded mr-2"></div>
                    <span>High Demand</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-yellow-500 rounded mr-2"></div>
                    <span>Medium</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
                    <span>Low Demand</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Price Trends */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Price Trends</CardTitle>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 font-medium">Price Trend Chart</p>
                  <p className="text-sm text-gray-500">Monthly price movements</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-5 gap-2 text-xs">
                {trends.map((trend, index) => (
                  <div key={index} className="text-center">
                    <div className="font-medium">{trend.period}</div>
                    <div className="text-gray-600">{formatCurrency(trend.price)}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Competitor Analysis */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Competitor Analysis</CardTitle>
              <div className="flex items-center space-x-2">
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="all">All Areas</option>
                  <option value="marina">Marina</option>
                  <option value="jlt">JLT</option>
                  <option value="businessBay">Business Bay</option>
                  <option value="downtown">Downtown</option>
                </select>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {competitorActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className={`p-2 rounded-full ${getImpactColor(activity.impact)}`}>
                    {getImpactIcon(activity.impact)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-gray-900">{activity.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(activity.impact)}`}>
                        {activity.impact} impact
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>{activity.area}</span>
                      <span>•</span>
                      <span>{formatTimeAgo(activity.date)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Button variant="outline" className="w-full">
                View All Competitor Activities
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}