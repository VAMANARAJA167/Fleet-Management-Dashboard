// src/pages/ManagerDashboard.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/layout/Header'
import VehicleMap from '../components/maps/VehicleMap'
import StatsCard from '../components/dashboard/StatsCard'
import VehicleTable from '../components/dashboard/VehicleTable'
import { useVehicles } from '../contexts/VehicleContext'

const ManagerDashboard = () => {
  const navigate = useNavigate()
  const { vehicles, getVehicleStats } = useVehicles()
  const stats = getVehicleStats()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header title="FleetSync Pro" role="Manager" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Vehicles"
            value={stats.total}
            icon={
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            }
            color="blue"
            change={1.2}
          />
          <StatsCard
            title="Active Vehicles"
            value={stats.active}
            icon={
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            }
            color="green"
            change={3.5}
          />
          <StatsCard
            title="Idle Vehicles"
            value={stats.idle}
            icon={
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
            color="yellow"
            change={-0.8}
          />
          <StatsCard
            title="Offline Vehicles"
            value={stats.offline}
            icon={
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
              </svg>
            }
            color="red"
            change={-1.2}
          />
        </div>

        {/* Map Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Fleet Overview</h2>
            <div className="flex space-x-2">
              <button className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-200 transition">
                Today
              </button>
              <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium transition">
                This Week
              </button>
            </div>
          </div>
          <VehicleMap vehicles={vehicles} />
        </div>

        {/* Reports Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Performance Report */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Report</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">On-time Deliveries</span>
                <span className="font-semibold">94%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{width: '94%'}}></div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Fuel Efficiency</span>
                <span className="font-semibold">87%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{width: '87%'}}></div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Driver Score</span>
                <span className="font-semibold">91%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{width: '91%'}}></div>
              </div>
            </div>
          </div>

          {/* Recent Alerts */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Alerts</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full mt-2"></div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">Vehicle DL-02-CD-5678</p>
                  <p className="text-sm text-gray-500">Low fuel level (15%)</p>
                  <p className="text-xs text-gray-400">2 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-3 h-3 bg-red-400 rounded-full mt-2"></div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">Vehicle DL-03-EF-9012</p>
                  <p className="text-sm text-gray-500">Maintenance due in 2 days</p>
                  <p className="text-xs text-gray-400">5 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-3 h-3 bg-green-400 rounded-full mt-2"></div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">Vehicle DL-01-AB-1234</p>
                  <p className="text-sm text-gray-500">Completed 15 deliveries today</p>
                  <p className="text-xs text-gray-400">1 hour ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vehicle Table */}
        <VehicleTable vehicles={vehicles} />
      </div>
    </div>
  )
}

export default ManagerDashboard