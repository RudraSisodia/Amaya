'use client'

import React, { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { Plus, Bell, BellOff, Edit, Trash2, Calendar, Search, Filter } from 'lucide-react'
import { Header } from '@/components/layout/Header'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'

interface SavedSearch {
  id: string
  name: string
  query: string
  filters: any
  isActive: boolean
  frequency: 'daily' | 'weekly' | 'monthly'
  lastAlert?: Date
  nextAlert?: Date
  propertiesFound: number
  createdAt: Date
}

export default function SavedSearchesPage() {
  const t = useTranslations()
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingSearch, setEditingSearch] = useState<SavedSearch | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    query: '',
    frequency: 'weekly' as 'daily' | 'weekly' | 'monthly',
    isActive: true
  })

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockSearches: SavedSearch[] = [
      {
        id: '1',
        name: 'Marina 2BR Apartments',
        query: '2BR apartment in Marina under 2M',
        filters: {
          location: ['marina'],
          bedrooms: [2],
          priceRange: { min: 0, max: 2000000 }
        },
        isActive: true,
        frequency: 'weekly',
        lastAlert: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        nextAlert: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
        propertiesFound: 12,
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      },
      {
        id: '2',
        name: 'JVC Villas with Pool',
        query: 'Villa in JVC with pool and garden',
        filters: {
          location: ['jvc'],
          propertyType: ['villa'],
          amenities: ['pool', 'garden']
        },
        isActive: false,
        frequency: 'monthly',
        lastAlert: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), // 15 days ago
        nextAlert: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days from now
        propertiesFound: 8,
        createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      }
    ]
    setSavedSearches(mockSearches)
  }, [])

  const handleCreateSearch = () => {
    const newSearch: SavedSearch = {
      id: Date.now().toString(),
      name: formData.name,
      query: formData.query,
      filters: {},
      isActive: formData.isActive,
      frequency: formData.frequency,
      propertiesFound: 0,
      createdAt: new Date()
    }
    
    setSavedSearches([...savedSearches, newSearch])
    setFormData({ name: '', query: '', frequency: 'weekly', isActive: true })
    setShowCreateForm(false)
  }

  const handleEditSearch = (search: SavedSearch) => {
    setEditingSearch(search)
    setFormData({
      name: search.name,
      query: search.query,
      frequency: search.frequency,
      isActive: search.isActive
    })
    setShowCreateForm(true)
  }

  const handleUpdateSearch = () => {
    if (editingSearch) {
      setSavedSearches(savedSearches.map(search => 
        search.id === editingSearch.id 
          ? { ...search, ...formData }
          : search
      ))
      setEditingSearch(null)
      setFormData({ name: '', query: '', frequency: 'weekly', isActive: true })
      setShowCreateForm(false)
    }
  }

  const handleDeleteSearch = (searchId: string) => {
    if (confirm(t('common.confirmDelete'))) {
      setSavedSearches(savedSearches.filter(search => search.id !== searchId))
    }
  }

  const toggleSearchActive = (searchId: string) => {
    setSavedSearches(savedSearches.map(search => 
      search.id === searchId 
        ? { ...search, isActive: !search.isActive }
        : search
    ))
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date)
  }

  const getFrequencyColor = (frequency: string) => {
    switch (frequency) {
      case 'daily': return 'bg-green-100 text-green-800'
      case 'weekly': return 'bg-blue-100 text-blue-800'
      case 'monthly': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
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
              {t('client.saved.title')}
            </h1>
            <p className="text-gray-600">
              {t('client.saved.subtitle')}
            </p>
          </div>
          <Button onClick={() => setShowCreateForm(true)}>
            <Plus className="h-4 w-4 mr-2" />
            {t('client.saved.createSearch')}
          </Button>
        </div>

        {/* Create/Edit Form */}
        {showCreateForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>
                {editingSearch ? t('client.saved.editSearch') : t('client.saved.createSearch')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                <Input
                  label={t('client.saved.searchName')}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Marina 2BR Apartments"
                />
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('client.saved.frequency')}
                  </label>
                  <select
                    value={formData.frequency}
                    onChange={(e) => setFormData({ ...formData, frequency: e.target.value as any })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="daily">{t('client.saved.frequencies.daily')}</option>
                    <option value="weekly">{t('client.saved.frequencies.weekly')}</option>
                    <option value="monthly">{t('client.saved.frequencies.monthly')}</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-4">
                <Input
                  label="Search Query"
                  value={formData.query}
                  onChange={(e) => setFormData({ ...formData, query: e.target.value })}
                  placeholder="e.g., 2BR apartment in Marina under 2M"
                />
              </div>
              
              <div className="mt-4 flex items-center">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="isActive" className="ml-2 block text-sm text-gray-900">
                  {t('client.saved.enableAlerts')}
                </label>
              </div>
              
              <div className="mt-6 flex space-x-3">
                <Button onClick={editingSearch ? handleUpdateSearch : handleCreateSearch}>
                  {editingSearch ? t('common.saveChanges') : t('client.saved.createSearch')}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setShowCreateForm(false)
                    setEditingSearch(null)
                    setFormData({ name: '', query: '', frequency: 'weekly', isActive: true })
                  }}
                >
                  {t('common.cancel')}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Saved Searches */}
        {savedSearches.length === 0 ? (
          <Card className="text-center py-12">
            <div className="max-w-md mx-auto">
              <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {t('client.saved.noSearches')}
              </h3>
              <p className="text-gray-600 mb-6">
                {t('client.saved.createFirst')}
              </p>
              <Button onClick={() => setShowCreateForm(true)}>
                <Plus className="h-4 w-4 mr-2" />
                {t('client.saved.createSearch')}
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedSearches.map((search) => (
              <Card key={search.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{search.name}</CardTitle>
                      <p className="text-sm text-gray-600 mt-1">{search.query}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => toggleSearchActive(search.id)}
                        className={`p-1 rounded-full ${
                          search.isActive 
                            ? 'text-green-600 hover:bg-green-100' 
                            : 'text-gray-400 hover:bg-gray-100'
                        }`}
                        title={search.isActive ? 'Disable alerts' : 'Enable alerts'}
                      >
                        {search.isActive ? (
                          <Bell className="h-4 w-4" />
                        ) : (
                          <BellOff className="h-4 w-4" />
                        )}
                      </button>
                      <button
                        onClick={() => handleEditSearch(search)}
                        className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full"
                        title="Edit search"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteSearch(search.id)}
                        className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-100 rounded-full"
                        title="Delete search"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-3">
                    {/* Status */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Status:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        search.isActive 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {search.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    
                    {/* Frequency */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Frequency:</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getFrequencyColor(search.frequency)}`}>
                        {t(`client.saved.frequencies.${search.frequency}`)}
                      </span>
                    </div>
                    
                    {/* Properties Found */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Properties Found:</span>
                      <span className="text-sm font-medium text-primary-600">
                        {search.propertiesFound}
                      </span>
                    </div>
                    
                    {/* Last Alert */}
                    {search.lastAlert && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Last Alert:</span>
                        <span className="text-sm text-gray-900">
                          {formatDate(search.lastAlert)}
                        </span>
                      </div>
                    )}
                    
                    {/* Next Alert */}
                    {search.nextAlert && search.isActive && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Next Alert:</span>
                        <span className="text-sm text-gray-900">
                          {formatDate(search.nextAlert)}
                        </span>
                      </div>
                    )}
                    
                    {/* Created Date */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Created:</span>
                      <span className="text-sm text-gray-900">
                        {formatDate(search.createdAt)}
                      </span>
                    </div>
                  </div>
                  
                  {/* Actions */}
                  <div className="mt-4 pt-4 border-t border-gray-200 flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Search className="h-4 w-4 mr-2" />
                      Search
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Filter className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

