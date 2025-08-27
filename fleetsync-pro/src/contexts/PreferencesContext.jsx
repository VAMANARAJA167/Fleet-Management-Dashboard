// src/contexts/PreferencesContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react'

const PreferencesContext = createContext()

export const usePreferences = () => {
  const context = useContext(PreferencesContext)
  if (!context) {
    throw new Error('usePreferences must be used within a PreferencesProvider')
  }
  return context
}

export const PreferencesProvider = ({ children }) => {
  const [preferences, setPreferences] = useState({
    darkMode: false,
    tablePageSize: 10,
    defaultDashboardView: 'map',
    notificationsEnabled: true
  })

  // Load preferences from localStorage
  useEffect(() => {
    const savedPreferences = localStorage.getItem('fleetSyncUserPreferences')
    if (savedPreferences) {
      try {
        setPreferences(JSON.parse(savedPreferences))
      } catch (error) {
        console.error('Failed to parse preferences:', error)
      }
    }
  }, [])

  // Save preferences to localStorage
  useEffect(() => {
    localStorage.setItem('fleetSyncUserPreferences', JSON.stringify(preferences))
  }, [preferences])

  const updatePreferences = (newPreferences) => {
    setPreferences(prev => ({
      ...prev,
      ...newPreferences
    }))
  }

  return (
    <PreferencesContext.Provider value={{
      preferences,
      updatePreferences
    }}>
      {children}
    </PreferencesContext.Provider>
  )
}

export default PreferencesContext