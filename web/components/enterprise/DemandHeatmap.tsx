'use client'

import { useEffect, useState } from 'react'
import { Map, Marker } from '@vis.gl/react-google-maps'
import { createClient } from '@/lib/supabase-client'

const mapContainerStyle = {
  width: '100%',
  height: '600px'
}

const dubaiCenter = {
  lat: 25.2048,
  lng: 55.2708
}

interface SearchAnalytics {
  location_name: string
  latitude: number
  longitude: number
  search_count: number
}

export default function DemandHeatmap() {
  const [data, setData] = useState<SearchAnalytics[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const { data: analytics } = await supabase
        .from('search_analytics')
        .select('*')
        .eq('date', new Date().toISOString().split('T')[0])
        .order('search_count', { ascending: false })

      if (analytics && analytics.length > 0) {
        setData(analytics as SearchAnalytics[])
      } else {
        // Fallback mock data for demo
        setData([
          { location_name: 'Dubai Marina', latitude: 25.0772, longitude: 55.1396, search_count: 520 },
          { location_name: 'JLT', latitude: 25.0657, longitude: 55.1456, search_count: 410 },
          { location_name: 'Business Bay', latitude: 25.1868, longitude: 55.2664, search_count: 350 },
          { location_name: 'Downtown Dubai', latitude: 25.2048, longitude: 55.2708, search_count: 310 },
          { location_name: 'JVC', latitude: 25.0581, longitude: 55.2003, search_count: 450 },
        ])
      }
    } catch (error) {
      // Fallback mock data if Supabase not available
      setData([
        { location_name: 'Dubai Marina', latitude: 25.0772, longitude: 55.1396, search_count: 520 },
        { location_name: 'JLT', latitude: 25.0657, longitude: 55.1456, search_count: 410 },
        { location_name: 'Business Bay', latitude: 25.1868, longitude: 55.2664, search_count: 350 },
        { location_name: 'Downtown Dubai', latitude: 25.2048, longitude: 55.2708, search_count: 310 },
        { location_name: 'JVC', latitude: 25.0581, longitude: 55.2003, search_count: 450 },
      ])
    }
    setLoading(false)
  }

  if (loading) return <div className="p-8">Loading heatmap...</div>

  const maxSearches = Math.max(...data.map(d => d.search_count), 1)

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-4">Demand Heatmap - Dubai Real Estate</h2>
      <div className="bg-white rounded-lg shadow-lg p-4">
        <div style={mapContainerStyle}>
          <Map
            defaultCenter={dubaiCenter}
            defaultZoom={12}
            gestureHandling={'greedy'}
            disableDefaultUI={false}
          >
            {data.map((item, idx) => {
              const intensity = item.search_count / maxSearches
              const color = intensity > 0.7 ? '#ef4444' : intensity > 0.4 ? '#f59e0b' : '#10b981'

              return (
                <Marker
                  key={idx}
                  position={{ lat: item.latitude, lng: item.longitude }}
                  title={`${item.location_name}: ${item.search_count} searches`}
                />
              )
            })}
          </Map>
        </div>
      </div>
      <div className="mt-4 flex gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span>Low (0-200 searches)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
          <span>Medium (200-400)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span>High (400+)</span>
        </div>
      </div>
    </div>
  )
}
