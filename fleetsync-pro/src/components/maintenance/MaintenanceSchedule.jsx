// src/components/maintenance/MaintenanceSchedule.jsx
import React, { useState, useEffect } from 'react'
import { useVehicles } from '../../contexts/VehicleContext'

const MaintenanceSchedule = () => {
  const { vehicles } = useVehicles()
  const [maintenanceData, setMaintenanceData] = useState([])

  // Initialize maintenance data
  useEffect(() => {
    const initialMaintenanceData = vehicles.map(vehicle => ({
      id: vehicle.id,
      vehicleName: vehicle.name,
      driver: vehicle.driver,
      lastServiceDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000), // Random date within last 30 days
      nextServiceDate: new Date(Date.now() + Math.random() * 90 * 24 * 60 * 60 * 1000), // Random date within next 90 days
      serviceInterval: 5000, // km
      currentMileage: Math.floor(Math.random() * 100000),
      nextServiceMileage: Math.floor(Math.random() * 100000) + 5000,
      status: 'scheduled' // scheduled, due, overdue
    }))
    
    setMaintenanceData(initialMaintenanceData)
  }, [vehicles])

  // Track service intervals, upcoming maintenance
  const getMaintenanceStatus = (maintenanceItem) => {
    const today = new Date()
    const nextService = new Date(maintenanceItem.nextServiceDate)
    
    if (nextService < today) {
      return { status: 'overdue', color: 'red' }
    } else if (nextService < new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)) {
      return { status: 'due soon', color: 'yellow' }
    } else {
      return { status: 'scheduled', color: 'green' }
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Maintenance Schedule</h3>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Driver</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Service</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Next Service</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mileage</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {maintenanceData.map((item) => {
              const statusInfo = getMaintenanceStatus(item)
              return (
                <tr key={item.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.vehicleName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.driver}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(item.lastServiceDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(item.nextServiceDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.currentMileage.toLocaleString()} km
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${statusInfo.color === 'red' ? 'bg-red-100 text-red-800' : 
                        statusInfo.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' : 
                        'bg-green-100 text-green-800'}`}>
                      {statusInfo.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <button className="text-indigo-600 hover:text-indigo-900 mr-3">Schedule</button>
                    <button className="text-gray-600 hover:text-gray-900">View History</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default MaintenanceSchedule