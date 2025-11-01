'use client'

import React, { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { 
  Users, 
  Phone, 
  Mail, 
  MessageSquare, 
  Calendar, 
  Star,
  Filter,
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  TrendingUp,
  Clock
} from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Lead } from '@/types'

export default function LeadsPage() {
  const t = useTranslations()
  const [leads, setLeads] = useState<Lead[]>([])
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sourceFilter, setSourceFilter] = useState('all')
  const [scoreFilter, setScoreFilter] = useState('all')
  const [selectedLeads, setSelectedLeads] = useState<string[]>([])

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockLeads: Lead[] = [
      {
        id: '1',
        name: 'Sarah Ahmed',
        email: 'sarah.ahmed@email.com',
        phone: '+971 50 123 4567',
        source: 'website',
        status: 'hot',
        score: 95,
        propertyInterest: {
          type: ['apartment'],
          budget: { min: 1200000, max: 1800000 },
          location: ['Marina'],
          bedrooms: [2],
          bathrooms: [2]
        },
        lastContact: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        notes: 'Very interested in Marina properties. Budget flexible.',
        tags: ['hot-lead', 'marina', 'apartment'],
        communicationHistory: [],
        agentId: 'agent1',
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
        updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
      },
      {
        id: '2',
        name: 'Mohammed Hassan',
        email: 'm.hassan@email.com',
        phone: '+971 55 987 6543',
        source: 'whatsapp',
        status: 'qualified',
        score: 78,
        propertyInterest: {
          type: ['villa'],
          budget: { min: 2200000, max: 2800000 },
          location: ['JVC'],
          bedrooms: [4],
          bathrooms: [3]
        },
        lastContact: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
        notes: 'Looking for family villa with garden. Has pre-approval.',
        tags: ['qualified', 'villa', 'jvc'],
        communicationHistory: [],
        agentId: 'agent1',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000)
      },
      {
        id: '3',
        name: 'Fatima Al-Zahra',
        email: 'fatima.zahra@email.com',
        phone: '+971 52 456 7890',
        source: 'referral',
        status: 'new',
        score: 65,
        propertyInterest: {
          type: ['apartment'],
          budget: { min: 700000, max: 900000 },
          location: ['JLT'],
          bedrooms: [1],
          bathrooms: [1]
        },
        lastContact: undefined,
        notes: 'First-time buyer. Needs guidance on process.',
        tags: ['new-lead', 'first-time-buyer'],
        communicationHistory: [],
        agentId: 'agent1',
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
        updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000)
      }
    ]
    setLeads(mockLeads)
    setFilteredLeads(mockLeads)
  }, [])

  // Filter leads based on search and filters
  useEffect(() => {
    let filtered = leads

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(lead =>
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.phone.includes(searchQuery) ||
        lead.propertyInterest.location.some(loc => loc.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(lead => lead.status === statusFilter)
    }

    // Source filter
    if (sourceFilter !== 'all') {
      filtered = filtered.filter(lead => lead.source === sourceFilter)
    }

    // Score filter
    if (scoreFilter !== 'all') {
      switch (scoreFilter) {
        case 'high':
          filtered = filtered.filter(lead => lead.score >= 80)
          break
        case 'medium':
          filtered = filtered.filter(lead => lead.score >= 60 && lead.score < 80)
          break
        case 'low':
          filtered = filtered.filter(lead => lead.score < 60)
          break
      }
    }

    setFilteredLeads(filtered)
  }, [leads, searchQuery, statusFilter, sourceFilter, scoreFilter])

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'hot': return 'bg-red-100 text-red-800'
      case 'qualified': return 'bg-green-100 text-green-800'
      case 'new': return 'bg-blue-100 text-blue-800'
      case 'contacted': return 'bg-yellow-100 text-yellow-800'
      case 'converted': return 'bg-purple-100 text-purple-800'
      case 'lost': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getSourceColor = (source: string) => {
    switch (source) {
      case 'website': return 'bg-blue-100 text-blue-800'
      case 'whatsapp': return 'bg-green-100 text-green-800'
      case 'referral': return 'bg-purple-100 text-purple-800'
      case 'social_media': return 'bg-pink-100 text-pink-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const handleLeadAction = (leadId: string, action: string) => {
    // Handle lead actions (call, email, etc.)
    console.log(`Action: ${action} for lead: ${leadId}`)
  }

  const handleSelectLead = (leadId: string) => {
    setSelectedLeads(prev => 
      prev.includes(leadId) 
        ? prev.filter(id => id !== leadId)
        : [...prev, leadId]
    )
  }

  const handleSelectAll = () => {
    setSelectedLeads(
      selectedLeads.length === filteredLeads.length 
        ? [] 
        : filteredLeads.map(lead => lead.id)
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {t('agent.leads.title')}
            </h1>
            <p className="text-gray-600">
              {t('agent.leads.subtitle')}
            </p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            {t('agent.leads.createLead')}
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="lg:col-span-2">
                <Input
                  placeholder="Search leads..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  leftIcon={<Search className="h-5 w-5" />}
                />
              </div>
              
              <div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="all">All Status</option>
                  <option value="new">New</option>
                  <option value="hot">Hot</option>
                  <option value="qualified">Qualified</option>
                  <option value="contacted">Contacted</option>
                  <option value="converted">Converted</option>
                  <option value="lost">Lost</option>
                </select>
              </div>
              
              <div>
                <select
                  value={sourceFilter}
                  onChange={(e) => setSourceFilter(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="all">All Sources</option>
                  <option value="website">Website</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="referral">Referral</option>
                  <option value="social_media">Social Media</option>
                </select>
              </div>
              
              <div>
                <select
                  value={scoreFilter}
                  onChange={(e) => setScoreFilter(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="all">All Scores</option>
                  <option value="high">High (80+)</option>
                  <option value="medium">Medium (60-79)</option>
                  <option value="low">Low (&lt;60)</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <p className="text-sm text-gray-600">
              Showing {filteredLeads.length} of {leads.length} leads
            </p>
            {selectedLeads.length > 0 && (
              <p className="text-sm text-primary-600">
                {selectedLeads.length} selected
              </p>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={selectedLeads.length === filteredLeads.length && filteredLeads.length > 0}
              onChange={handleSelectAll}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <span className="text-sm text-gray-600">Select All</span>
          </div>
        </div>

        {/* Leads List */}
        {filteredLeads.length === 0 ? (
          <Card className="text-center py-12">
            <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {t('agent.leads.noLeads')}
            </h3>
            <p className="text-gray-600 mb-4">
              No leads match your current filters.
            </p>
            <Button onClick={() => {
              setSearchQuery('')
              setStatusFilter('all')
              setSourceFilter('all')
              setScoreFilter('all')
            }}>
              Clear Filters
            </Button>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredLeads.map((lead) => (
              <Card key={lead.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <input
                        type="checkbox"
                        checked={selectedLeads.includes(lead.id)}
                        onChange={() => handleSelectLead(lead.id)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1"
                      />
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {lead.name}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                            {t(`agent.leads.statuses.${lead.status}`)}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSourceColor(lead.source)}`}>
                            {t(`agent.leads.sources.${lead.source}`)}
                          </span>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                              <div className="flex items-center">
                                <Mail className="h-4 w-4 mr-1" />
                                {lead.email}
                              </div>
                              <div className="flex items-center">
                                <Phone className="h-4 w-4 mr-1" />
                                {lead.phone}
                              </div>
                            </div>
                            
                            <div className="text-sm text-gray-600">
                              <p><strong>Interest:</strong> {lead.propertyInterest.type.join(', ')} in {lead.propertyInterest.location.join(', ')}</p>
                              <p><strong>Budget:</strong> {formatCurrency(lead.propertyInterest.budget.min)} - {formatCurrency(lead.propertyInterest.budget.max)}</p>
                              <p><strong>Requirements:</strong> {lead.propertyInterest.bedrooms?.join(', ') || 'Any'}BR, {lead.propertyInterest.bathrooms?.join(', ') || 'Any'}BA</p>
                            </div>
                          </div>
                          
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm text-gray-600">Lead Score:</span>
                              <span className={`text-lg font-bold ${getScoreColor(lead.score)}`}>
                                {lead.score}/100
                              </span>
                            </div>
                            
                            {lead.lastContact && (
                              <div className="text-sm text-gray-600">
                                <p><strong>Last Contact:</strong> {formatTimeAgo(lead.lastContact)}</p>
                              </div>
                            )}
                            
                            <div className="text-sm text-gray-600">
                              <p><strong>Created:</strong> {formatTimeAgo(lead.createdAt)}</p>
                            </div>
                          </div>
                        </div>
                        
                        {lead.notes && (
                          <div className="bg-gray-50 rounded-lg p-3 mb-4">
                            <p className="text-sm text-gray-700">
                              <strong>Notes:</strong> {lead.notes}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex flex-col space-y-2 ml-4">
                      <Button
                        size="sm"
                        onClick={() => handleLeadAction(lead.id, 'call')}
                        className="flex items-center"
                      >
                        <Phone className="h-4 w-4 mr-1" />
                        Call
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleLeadAction(lead.id, 'email')}
                        className="flex items-center"
                      >
                        <Mail className="h-4 w-4 mr-1" />
                        Email
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleLeadAction(lead.id, 'whatsapp')}
                        className="flex items-center"
                      >
                        <MessageSquare className="h-4 w-4 mr-1" />
                        WhatsApp
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleLeadAction(lead.id, 'view')}
                        className="flex items-center"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Bulk Actions */}
        {selectedLeads.length > 0 && (
          <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 border">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium">
                {selectedLeads.length} leads selected
              </span>
              <Button size="sm" variant="outline">
                Bulk Email
              </Button>
              <Button size="sm" variant="outline">
                Export
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}