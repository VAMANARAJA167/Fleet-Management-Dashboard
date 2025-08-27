// src/pages/DriverDashboard.jsx
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/layout/Header'

const DriverDashboard = () => {
  const navigate = useNavigate()
  const [currentStatus, setCurrentStatus] = useState('idle')
  const [tripData, setTripData] = useState({
    startTime: null,
    endTime: null,
    distance: 0,
    earnings: 0
  })

  const handleStatusChange = (newStatus) => {
    setCurrentStatus(newStatus)
    if (newStatus === 'moving' && !tripData.startTime) {
      setTripData({
        ...tripData,
        startTime: new Date(),
        distance: 0,
        earnings: 0
      })
    } else if (newStatus === 'idle' && tripData.startTime) {
      setTripData({
        ...tripData,
        endTime: new Date()
      })
    }
  }

  const mockVehicle = {
    id: 1,
    name: 'DL-01-AB-1234',
    driver: 'Raj Kumar',
    status: currentStatus,
    fuel: 75,
    location: 'Bangalore, India',
    speed: currentStatus === 'moving' ? 45 : 0,
    nextDestination: 'Electronic City, Bangalore'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header title="FleetSync Pro" role="Driver" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Driver Profile Card */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row items-center">
            <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6">
              <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
            </div>
            <div className="text-center md:text-left flex-1">
              <h2 className="text-2xl font-bold text-gray-900">{mockVehicle.driver}</h2>
              <p className="text-gray-600">Driver ID: DRV-001</p>
              <div className="mt-2 flex flex-wrap justify-center md:justify-start gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  {mockVehicle.name}
                </span>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  currentStatus === 'moving' ? 'bg-green-100 text-green-800' :
                  currentStatus === 'idle' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {currentStatus.charAt(0).toUpperCase() + currentStatus.slice(1)}
                </span>
              </div>
            </div>
            <div className="mt-4 md:mt-0">
              <button 
                onClick={() => navigate('/')}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                View Schedule
              </button>
            </div>
          </div>
        </div>

        {/* Status Control */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => handleStatusChange('moving')}
              className={`p-4 rounded-lg border-2 transition-all ${
                currentStatus === 'moving' 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-gray-200 hover:border-green-300'
              }`}
            >
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <svg className="h-6 w-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="ml-3 text-left">
                  <p className="text-sm font-medium text-gray-900">Moving</p>
                  <p className="text-xs text-gray-500">Vehicle in motion</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => handleStatusChange('idle')}
              className={`p-4 rounded-lg border-2 transition-all ${
                currentStatus === 'idle' 
                  ? 'border-yellow-500 bg-yellow-50' 
                  : 'border-gray-200 hover:border-yellow-300'
              }`}
            >
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <svg className="h-6 w-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="ml-3 text-left">
                  <p className="text-sm font-medium text-gray-900">Idle</p>
                  <p className="text-xs text-gray-500">Vehicle at rest</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => handleStatusChange('offline')}
              className={`p-4 rounded-lg border-2 transition-all ${
                currentStatus === 'offline' 
                  ? 'border-red-500 bg-red-50' 
                  : 'border-gray-200 hover:border-red-300'
              }`}
            >
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <svg className="h-6 w-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                  </svg>
                </div>
                <div className="ml-3 text-left">
                  <p className="text-sm font-medium text-gray-900">Offline</p>
                  <p className="text-xs text-gray-500">Vehicle unavailable</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Vehicle Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Vehicle Details */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Details</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Vehicle Number</span>
                <span className="font-medium">{mockVehicle.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Current Location</span>
                <span className="font-medium">{mockVehicle.location}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Next Destination</span>
                <span className="font-medium text-indigo-600">{mockVehicle.nextDestination}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Current Speed</span>
                <span className="font-medium">{mockVehicle.speed} km/h</span>
              </div>
            </div>
          </div>

          {/* Fuel & Maintenance */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Fuel & Maintenance</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">Fuel Level</span>
                  <span className="text-sm font-medium">{mockVehicle.fuel}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      mockVehicle.fuel > 70 ? 'bg-green-500' :
                      mockVehicle.fuel > 30 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${mockVehicle.fuel}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">Next Service</span>
                  <span className="text-sm font-medium">15 days</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              
              <button className="w-full mt-4 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition">
                Request Maintenance
              </button>
            </div>
          </div>

          {/* Trip Info */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Trip</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Distance Covered</span>
                <span className="font-medium">{tripData.distance} km</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Estimated Earnings</span>
                <span className="font-medium">₹{tripData.earnings}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Deliveries Completed</span>
                <span className="font-medium">0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Avg. Rating</span>
                <span className="font-medium">4.8 ★</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Deliveries */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Deliveries</h3>
            <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Destination</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Earnings</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">ORD-001</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">John Smith</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Koramangala, Bangalore</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Delivered
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹250</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">ORD-002</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Sarah Johnson</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Indiranagar, Bangalore</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                      In Transit
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹180</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">ORD-003</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Mike Wilson</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Whitefield, Bangalore</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                      Scheduled
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹320</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DriverDashboard