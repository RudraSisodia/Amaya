'use client'

import { useState } from 'react'
import DemandHeatmap from '@/components/enterprise/DemandHeatmap'
import MarketCharts from '@/components/enterprise/MarketCharts'
import ConstructionMarkers from '@/components/enterprise/ConstructionMarkers'
import { Download, FileText } from 'lucide-react'
import { Header } from '@/components/layout/Header'

export default function EnterpriseDashboard() {
  const [exporting, setExporting] = useState(false)

  const exportReport = async (format: 'pdf' | 'csv') => {
    setExporting(true)
    // TODO: Implement report generation with OpenAI
    setTimeout(() => {
      setExporting(false)
      alert(`Report exported as ${format.toUpperCase()}`)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Dubai Real Estate Intelligence</h1>
          <p className="text-gray-600">Real-time market analytics, demand insights, and construction tracking</p>
          <div className="mt-4 flex gap-4">
            <button
              onClick={() => exportReport('pdf')}
              disabled={exporting}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              Export PDF Report
            </button>
            <button
              onClick={() => exportReport('csv')}
              disabled={exporting}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Export CSV Data
            </button>
          </div>
        </div>

        <div className="space-y-8">
          <section>
            <DemandHeatmap />
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Market Trends & Analytics</h2>
            <MarketCharts />
          </section>

          <section>
            <ConstructionMarkers />
          </section>
        </div>
      </main>
    </div>
  )
}