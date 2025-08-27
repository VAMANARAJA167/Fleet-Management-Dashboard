import React, { useState, useMemo } from 'react'

const VehicleTable = ({ vehicles = [], loading = false }) => { // Added loading prop
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  // Filter vehicles based on search term and status filter
  const filteredVehicles = useMemo(() => {
    return vehicles.filter(vehicle => {
      const matchesSearch = vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           vehicle.driver.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === 'all' || vehicle.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [vehicles, searchTerm, statusFilter])

  // Clear filters
  const clearFilters = () => {
    setSearchTerm('')
    setStatusFilter('all')
  }

  // Function to export filtered data to CSV
  const exportToCSV = () => {
    // Use filteredVehicles instead of vehicles
    const csvContent = [
      ['Vehicle', 'Driver', 'Status', 'Location', 'Speed', 'Fuel'],
      // Map over filteredVehicles
      ...filteredVehicles.map((v) => [
        v.name,
        v.driver,
        v.status,
        `${v.latitude.toFixed(4)}, ${v.longitude.toFixed(4)}`,
        v.speed,
        v.fuel,
      ]),
    ]
      .map((row) => row.join(','))
      .join('\n') // Use \n for new lines

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'fleet-report.csv'
    a.click()
    window.URL.revokeObjectURL(url) // Good practice to revoke the object URL
  }

  // Function to trigger print
  const printReport = () => {
    window.print()
  }

  // Show loading state if data is being fetched
  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <span className="ml-3 text-gray-600 dark:text-gray-300">Loading vehicles...</span>
        </div>
      </div>
    );
  }


  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"> 
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Vehicle Status</h2> {/* Apply dark:text-white */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"> {/* Apply dark:text-gray-500 */}
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search vehicles or drivers..."
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-full sm:w-64 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {/* Status Filter */}
          <select
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white" 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all" className="bg-white dark:bg-gray-700 text-gray-900 dark:text-white">All Status</option> {/* Apply dark variants to options if needed */}
            <option value="moving" className="bg-white dark:bg-gray-700 text-gray-900 dark:text-white">Moving</option>
            <option value="idle" className="bg-white dark:bg-gray-700 text-gray-900 dark:text-white">Idle</option>
            <option value="offline" className="bg-white dark:bg-gray-700 text-gray-900 dark:text-white">Offline</option>
          </select>
          {/* Clear Filters Button */}
          {(searchTerm || statusFilter !== 'all') && (
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white text-sm font-medium bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600" 
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>
      {/* Results Info */}
      <div className="mb-4 text-sm text-gray-600 dark:text-gray-400"> {/* Apply dark:text-gray-400 */}
        Showing {filteredVehicles.length} of {vehicles.length} vehicles
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700"> {/* Apply dark:divide-gray-700 */}
          <thead className="bg-gray-50 dark:bg-gray-700"> {/* Apply dark:bg-gray-700 */}
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Vehicle</th> {/* Apply dark:text-gray-400 */}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Driver</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Speed</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Fuel</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Last Updated</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700"> {/* Apply dark:bg-gray-800 and dark:divide-gray-700 */}
            {filteredVehicles.length > 0 ? (
              filteredVehicles.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150"> {/* Apply dark:hover:bg-gray-700 */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{vehicle.name}</td> {/* Apply dark:text-white */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{vehicle.driver}</td> {/* Apply dark:text-gray-400 */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${vehicle.status === 'moving' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                        vehicle.status === 'idle' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 
                        'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'}`}> {/* Apply dark variants for status badges */}
                      {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{vehicle.latitude.toFixed(4)}, {vehicle.longitude.toFixed(4)}</td> {/* Apply dark:text-gray-400 */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{vehicle.speed} km/h</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400"> {/* Apply dark:text-gray-400 */}
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mr-2"> {/* Apply dark:bg-gray-600 */}
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            vehicle.fuel > 70 ? 'bg-green-500 dark:bg-green-600' : // Apply dark:bg-green-600
                            vehicle.fuel > 30 ? 'bg-yellow-500 dark:bg-yellow-600' : // Apply dark:bg-yellow-600
                            'bg-red-500 dark:bg-red-600' // Apply dark:bg-red-600
                          }`}
                          style={{ width: `${vehicle.fuel}%` }}
                        ></div>
                      </div>
                      {vehicle.fuel}%
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">Just now</td> {/* Apply dark:text-gray-400 */}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <svg className="h-12 w-12 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"> {/* Apply dark:text-gray-500 */}
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.467-.881-6.08-2.33" />
                    </svg>
                    <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No vehicles found</h3> {/* Apply dark:text-white */}
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400"> {/* Apply dark:text-gray-400 */}
                      {searchTerm || statusFilter !== 'all' 
                        ? 'Try adjusting your search or filter criteria' 
                        : 'No vehicles available'}
                    </p>
                    {(searchTerm || statusFilter !== 'all') && (
                      <div className="mt-6">
                        <button
                          onClick={clearFilters}
                          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-gray-800" // Added dark:focus:ring-offset-gray-800
                        >
                          Clear all filters
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {/* Export Options */}
      <div className="mt-6 flex justify-end space-x-3">
        {/* Attach the exportToCSV function to the onClick handler */}
        <button
          onClick={exportToCSV}
          className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 shadow-sm text-sm font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-gray-800" // Apply dark variants
        >
          <svg className="mr-2 h-5 w-5 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"> {/* Apply dark:text-gray-400 */}
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export CSV
        </button>
        {/* Attach the printReport function to the onClick handler */}
        <button
          onClick={printReport}
          className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 shadow-sm text-sm font-medium rounded-md text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-gray-800" // Apply dark variants
        >
          <svg className="mr-2 h-5 w-5 text-gray-500 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"> {/* Apply dark:text-gray-400 */}
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
          </svg>
          Print
        </button>
      </div>
    </div>
  )
}

export default VehicleTable