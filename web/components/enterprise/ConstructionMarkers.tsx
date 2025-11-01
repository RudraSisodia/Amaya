'use client'

import { useEffect, useState } from 'react'
import { Map, Marker, InfoWindow } from '@vis.gl/react-google-maps'
import { createClient } from '@/lib/supabase-client'
import { Building2, Calendar, DollarSign } from 'lucide-react'

const mapContainerStyle = {
  width: '100%',
  height: '600px'
}

const dubaiCenter = {
  lat: 25.2048,
  lng: 55.2708
}

interface ConstructionProject {
  id: string
  project_name: string
  developer: string
  location_name: string
  latitude: number
  longitude: number
  status: string
  completion_date: string
  starting_price_aed: number
  property_types: string[]
}

export default function ConstructionMarkers() {
  const [projects, setProjects] = useState<ConstructionProject[]>([])
  const [selectedProject, setSelectedProject] = useState<ConstructionProject | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const { data } = await supabase
        .from('construction_projects')
        .select('*')
        .order('status', { ascending: true })

      if (data && data.length > 0) {
        setProjects(data as ConstructionProject[])
      } else {
        // Fallback mock data
        setProjects([
          {
            id: '1',
            project_name: 'Marina Heights',
            developer: 'Emaar',
            location_name: 'Dubai Marina',
            latitude: 25.0772,
            longitude: 55.1396,
            status: 'under_construction',
            completion_date: '2026-12-31',
            starting_price_aed: 2000000,
            property_types: ['apartment']
          },
          {
            id: '2',
            project_name: 'JLT Gardens Phase 2',
            developer: 'DMCC',
            location_name: 'JLT',
            latitude: 25.0657,
            longitude: 55.1456,
            status: 'under_construction',
            completion_date: '2027-06-30',
            starting_price_aed: 1500000,
            property_types: ['apartment', 'townhouse']
          },
          {
            id: '3',
            project_name: 'Business Bay Tower',
            developer: 'Dubai Properties',
            location_name: 'Business Bay',
            latitude: 25.1868,
            longitude: 55.2664,
            status: 'under_construction',
            completion_date: '2026-09-30',
            starting_price_aed: 1200000,
            property_types: ['apartment']
          }
        ] as ConstructionProject[])
      }
    } catch (error) {
      // Fallback mock data
      setProjects([
        {
          id: '1',
          project_name: 'Marina Heights',
          developer: 'Emaar',
          location_name: 'Dubai Marina',
          latitude: 25.0772,
          longitude: 55.1396,
          status: 'under_construction',
          completion_date: '2026-12-31',
          starting_price_aed: 2000000,
          property_types: ['apartment']
        },
        {
          id: '2',
          project_name: 'JLT Gardens Phase 2',
          developer: 'DMCC',
          location_name: 'JLT',
          latitude: 25.0657,
          longitude: 55.1456,
          status: 'under_construction',
          completion_date: '2027-06-30',
          starting_price_aed: 1500000,
          property_types: ['apartment', 'townhouse']
        }
      ] as ConstructionProject[])
    }
    setLoading(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'under_construction': return '#f59e0b'
      case 'planned': return '#3b82f6'
      default: return '#6b7280'
    }
  }

  if (loading) return <div className="p-8">Loading construction projects...</div>

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-4">New Construction Projects</h2>
      <div className="bg-white rounded-lg shadow-lg p-4">
        <div style={mapContainerStyle}>
          <Map
            defaultCenter={dubaiCenter}
            defaultZoom={12}
            gestureHandling={'greedy'}
            disableDefaultUI={false}
          >
            {projects.map((project) => (
              <Marker
                key={project.id}
                position={{ lat: project.latitude, lng: project.longitude }}
                onClick={() => setSelectedProject(project)}
              />
            ))}
            {selectedProject && (
              <InfoWindow
                position={{ lat: selectedProject.latitude, lng: selectedProject.longitude }}
                onClose={() => setSelectedProject(null)}
              >
                <div className="p-2 max-w-xs">
                  <h3 className="font-bold text-lg mb-2">{selectedProject.project_name}</h3>
                  <div className="space-y-1 text-sm">
                    <p className="flex items-center gap-2">
                      <Building2 className="w-4 h-4" />
                      <span>{selectedProject.developer}</span>
                    </p>
                    <p className="text-gray-600">{selectedProject.location_name}</p>
                    <p className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>Completion: {new Date(selectedProject.completion_date).toLocaleDateString()}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      <span>From AED {selectedProject.starting_price_aed.toLocaleString()}</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      Status: <span className="capitalize">{selectedProject.status.replace('_', ' ')}</span>
                    </p>
                  </div>
                </div>
              </InfoWindow>
            )}
          </Map>
        </div>
      </div>
      <div className="mt-4 flex gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span>Planned</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
          <span>Under Construction</span>
        </div>
      </div>
    </div>
  )
}
