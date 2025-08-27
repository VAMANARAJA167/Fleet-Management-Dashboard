// src/pages/ReportsDashboard.jsx
import React, { useState } from 'react'
import { useVehicles } from '../contexts/VehicleContext'
import Header from '../components/layout/Header'

const ReportsDashboard = () => {
  const { vehicles } = useVehicles()
  const [dateRange, setDateRange] = useState('last7days')
  const [vehicleType, setVehicleType] = useState('all')

  // Generate detailed fleet performance reports
  const generateReport = (selectedDateRange, selectedVehicleType) => {
    // Filter vehicles based on criteria
    let filteredVehicles = vehicles
    
    if (selectedVehicleType !== 'all') {
      // Apply vehicle type filter if needed
      filteredVehicles = vehicles.filter(v => v.type === selectedVehicleType)
    }
    
    // Calculate report metrics
    const totalVehicles = filteredVehicles.length
    const activeVehicles = filteredVehicles.filter(v => v.status === 'moving').length
    const avgFuelLevel = filteredVehicles.reduce((sum, v) => sum + v.fuel, 0) / totalVehicles
    const totalDistance = filteredVehicles.reduce((sum, v) => sum + (v.distance || 0), 0)
    
    return {
      summary: {
        totalVehicles,
        activeVehicles,
        utilizationRate: ((activeVehicles / totalVehicles) * 100).toFixed(1),
        avgFuelLevel: avgFuelLevel.toFixed(1),
        totalDistance
      },
      details: filteredVehicles.map(v => ({
        vehicle: v.name,
        driver: v.driver,
        status: v.status,
        fuel: v.fuel,
        distance: v.distance || 0,
        lastUpdate: v.lastUpdate
      }))
    }
  }

  const reportData = generateReport(dateRange, vehicleType)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="FleetSync Pro" role="Reports" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Report Controls */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Generate Report</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                <option value="today">Today</option>
                <option value="last7days">Last 7 Days</option>
                <option value="last30days">Last 30 Days</option>
                <option value="last90days">Last 90 Days</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle Type</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
              >
                <option value="all">All Vehicles</option>
                <option value="truck">Trucks</option>
                <option value="van">Vans</option>
                <option value="car">Cars</option>
              </select>
            </div>
            
            <div className="flex items-end">
              <button
                onClick={() => generateReport(dateRange, vehicleType)}
                className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition"
              >
                Generate Report
              </button>
            </div>
          </div>
        </div>

        {/* Report Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Total Vehicles</h3>
            <p className="text-2xl font-semibold text-gray-900">{reportData.summary.totalVehicles}</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Active Vehicles</h3>
            <p className="text-2xl font-semibold text-gray-900">{reportData.summary.activeVehicles}</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Utilization Rate</h3>
            <p className="text-2xl font-semibold text-gray-900">{reportData.summary.utilizationRate}%</p>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">Avg Fuel Level</h3>
            <p className="text-2xl font-semibold text-gray-900">{reportData.summary.avgFuelLevel}%</p>
          </div>
        </div>

        {/* Detailed Report */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Detailed Report</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Driver</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fuel Level</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Distance (km)</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {reportData.details.map((item, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.vehicle}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.driver}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${item.status === 'moving' ? 'bg-green-100 text-green-800' : 
                          item.status === 'idle' ? 'bg-yellow-100 text-yellow-800' : 
                          'bg-red-100 text-red-800'}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.fuel}%</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.distance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReportsDashboard