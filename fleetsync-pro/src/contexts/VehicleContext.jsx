// src/contexts/VehicleContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react'

const VehicleContext = createContext()

export const useVehicles = () => {
  const context = useContext(VehicleContext)
  if (!context) {
    throw new Error('useVehicles must be used within a VehicleProvider')
  }
  return context
}

export const VehicleProvider = ({ children }) => {
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)
  const [preferences, setPreferences] = useState({
    darkMode: false,
    lastViewedDashboard: 'admin',
    tableSettings: {}
  })

  // Load preferences from localStorage
  useEffect(() => {
    const savedPreferences = localStorage.getItem('fleetSyncPreferences')
    if (savedPreferences) {
      setPreferences(JSON.parse(savedPreferences))
    }
  }, [])

  // Save preferences to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('fleetSyncPreferences', JSON.stringify(preferences))
  }, [preferences])

  // Simulate vehicle data loading
  useEffect(() => {
    const mockVehicles = [
      { 
        id: 1, 
        name: 'DL-01-AB-1234', 
        status: 'moving', 
        latitude: 12.9716, 
        longitude: 77.5946, 
        speed: 45,
        driver: 'Raj Kumar',
        fuel: 75,
        lastUpdate: new Date()
      }
      // ... other vehicles
    ]
    
    setVehicles(mockVehicles)
    setLoading(false)
  }, [])

  const getVehicleStats = () => {
    const total = vehicles.length
    const active = vehicles.filter(v => v.status === 'moving').length
    const idle = vehicles.filter(v => v.status === 'idle').length
    const offline = vehicles.filter(v => v.status === 'offline').length
    
    return { total, active, idle, offline }
  }

  const updatePreferences = (newPreferences) => {
    setPreferences(prev => ({
      ...prev,
      ...newPreferences
    }))
  }

  return (
    <VehicleContext.Provider value={{
      vehicles,
      loading,
      getVehicleStats,
      preferences,
      updatePreferences
    }}>
      {children}
    </VehicleContext.Provider>
  )
}

export default VehicleContext