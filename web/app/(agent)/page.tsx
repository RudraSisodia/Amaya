'use client'

import React, { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { 
  Users, 
  Building2, 
  TrendingUp, 
  Clock, 
  DollarSign, 
  Target,
  Phone,
  Mail,
  MessageSquare,
  Calendar,
  Plus,
  Eye,
  Star
} from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

interface DashboardStats {
  totalLeads: number
  hotLeads: number
  activeListings: number
  monthlyRevenue: number
  conversionRate: number
  responseTime: number
}

interface RecentActivity {
  id: string
  type: 'lead' | 'listing' | 'task'
  title: string
  description: string
  timestamp: Date
  status: 'new' | 'updated' | 'completed'
}

interface UpcomingTask {
  id: string
  title: string
  dueDate: Date
  priority: 'low' | 'medium' | 'high' | 'urgent'
  relatedTo: string
}

export default function AgentDashboard() {
  const t = useTranslations()
  const [stats, setStats] = useState<DashboardStats>({
    totalLeads: 0,
    hotLeads: 0,
    activeListings: 0,
    monthlyRevenue: 0,
    conversionRate: 0,
    responseTime: 0
  })
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([])
  const [upcomingTasks, setUpcomingTasks] = useState<UpcomingTask[]>([])

  // Mock data - replace with actual API calls
  useEffect(() => {
    setStats({
      totalLeads: 45,
      hotLeads: 8,
      activeListings: 12,
      monthlyRevenue: 125000,
      conversionRate: 18.5,
      responseTime: 2.3
    })

    setRecentActivity([
      {
        id: '1',
        type: 'lead',
        title: 'New Lead: Sarah Ahmed',
        description: 'Interested in 2BR apartment in Marina, budget 1.5M',
        timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
        status: 'new'
      },
      {
        id: '2',
        type: 'listing',
        title: 'Listing Updated: Marina View Apartment',
        description: 'Price reduced by 5% based on market analysis',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        status: 'updated'
      },
      {
        id: '3',
        type: 'task',
        title: 'Follow-up Call Completed',
        description: 'Called lead: Mohammed Hassan - scheduled viewing',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
        status: 'completed'
      }
    ])

    setUpcomingTasks([
      {
        id: '1',
        title: 'Call Sarah Ahmed - Marina Apartment',
        dueDate: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
        priority: 'high',
        relatedTo: 'Lead: Sarah Ahmed'
      },
      {
        id: '2',
        title: 'Property Viewing - JLT Apartment',
        dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day from now
        priority: 'medium',
        relatedTo: 'Lead: Ahmed Al-Rashid'
      },
      {
        id: '3',
        title: 'Update Listing Photos',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        priority: 'low',
        relatedTo: 'Listing: Downtown Villa'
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
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ago`
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d ago`
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800'
      case 'high': return 'bg-orange-100 text-orange-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800'
      case 'updated': return 'bg-yellow-100 text-yellow-800'
      case 'completed': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {t('agent.title')}
          </h1>
          <p className="text-gray-600">
            {t('agent.subtitle')}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">
                    {t('agent.dashboard.stats.totalLeads')}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalLeads}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-red-100 rounded-lg">
                  <Target className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">
                    {t('agent.dashboard.stats.hotLeads')}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">{stats.hotLeads}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Building2 className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">
                    {t('agent.dashboard.stats.activeListings')}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">{stats.activeListings}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <DollarSign className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">
                    {t('agent.dashboard.stats.monthlyRevenue')}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(stats.monthlyRevenue)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">
                    {t('agent.dashboard.stats.conversionRate')}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">{stats.conversionRate}%</p>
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
                  <p className="text-sm font-medium text-gray-600">
                    {t('agent.dashboard.stats.responseTime')}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">{stats.responseTime}h</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{t('agent.dashboard.recentActivity')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg">
                      <div className={`p-2 rounded-full ${
                        activity.type === 'lead' ? 'bg-blue-100' :
                        activity.type === 'listing' ? 'bg-green-100' : 'bg-purple-100'
                      }`}>
                        {activity.type === 'lead' && <Users className="h-4 w-4 text-blue-600" />}
                        {activity.type === 'listing' && <Building2 className="h-4 w-4 text-green-600" />}
                        {activity.type === 'task' && <Calendar className="h-4 w-4 text-purple-600" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(activity.status)}`}>
                            {activity.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                        <p className="text-xs text-gray-500 mt-1">{formatTimeAgo(activity.timestamp)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <Button variant="outline" className="w-full">
                    View All Activity
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Tasks */}
          <div>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{t('agent.dashboard.upcomingTasks')}</CardTitle>
                  <Button size="sm">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingTasks.map((task) => (
                    <div key={task.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-sm font-medium text-gray-900">{task.title}</p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{task.relatedTo}</p>
                      <p className="text-xs text-gray-500">
                        Due: {task.dueDate.toLocaleDateString()} at {task.dueDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <Button variant="outline" className="w-full">
                    View All Tasks
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>{t('agent.dashboard.quickActions')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <Users className="h-6 w-6 mb-2" />
                  <span className="text-sm">New Lead</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <Building2 className="h-6 w-6 mb-2" />
                  <span className="text-sm">Add Listing</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <Phone className="h-6 w-6 mb-2" />
                  <span className="text-sm">Call Lead</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <MessageSquare className="h-6 w-6 mb-2" />
                  <span className="text-sm">Send Message</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}