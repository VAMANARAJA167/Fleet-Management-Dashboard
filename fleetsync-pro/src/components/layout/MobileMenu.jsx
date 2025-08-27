import React from 'react'

const MobileMenu = ({ isOpen, onClose }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <div className="relative bg-white w-64 h-full overflow-y-auto">
        {/* Mobile menu content */}
        <nav className="mt-8">
          <a href="/admin" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Dashboard</a>
          <a href="/vehicles" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Vehicles</a>
          <a href="/drivers" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Drivers</a>
          <a href="/reports" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Reports</a>
        </nav>
      </div>
    </div>
  )
}